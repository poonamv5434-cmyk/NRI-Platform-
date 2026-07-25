import glob, sys

files = glob.glob('src/**/*.js', recursive=True)

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        code = f.read()

    # Track parens, braces, brackets, and template string interpolation
    stack = []
    line_no = 1
    col_no = 1
    i = 0
    length = len(code)
    
    in_string = False
    string_char = ''
    in_comment_single = False
    in_comment_multi = False
    in_template = False
    template_stack = [] # tracks nested template interpolations ${}

    errors = []

    while i < length:
        ch = code[i]
        
        if ch == '\n':
            line_no += 1
            col_no = 1
            in_comment_single = False
            i += 1
            continue

        if in_comment_single:
            i += 1
            col_no += 1
            continue

        if in_comment_multi:
            if ch == '*' and i + 1 < length and code[i+1] == '/':
                in_comment_multi = False
                i += 2
                col_no += 2
                continue
            i += 1
            col_no += 1
            continue

        if not in_string and not in_template:
            if ch == '/' and i + 1 < length:
                if code[i+1] == '/':
                    in_comment_single = True
                    i += 2
                    col_no += 2
                    continue
                elif code[i+1] == '*':
                    in_comment_multi = True
                    i += 2
                    col_no += 2
                    continue

        if in_string:
            if ch == '\\':
                i += 2
                col_no += 2
                continue
            if ch == string_char:
                in_string = False
            i += 1
            col_no += 1
            continue

        if in_template:
            if ch == '\\':
                i += 2
                col_no += 2
                continue
            if ch == '`':
                in_template = False
                i += 1
                col_no += 1
                continue
            if ch == '$' and i + 1 < length and code[i+1] == '{':
                template_stack.append(('${', line_no, col_no))
                in_template = False
                i += 2
                col_no += 2
                continue
            i += 1
            col_no += 1
            continue

        # Normal JS code mode
        if ch in ["'", '"']:
            in_string = True
            string_char = ch
            i += 1
            col_no += 1
            continue

        if ch == '`':
            in_template = True
            i += 1
            col_no += 1
            continue

        if ch in ['(', '{', '[']:
            stack.append((ch, line_no, col_no))
        elif ch in [')', '}', ']']:
            if not stack:
                errors.append(f"Unmatched closing '{ch}' at line {line_no}:{col_no}")
            else:
                top, tline, tcol = stack.pop()
                expected = {'(': ')', '{': '}', '[': ']'}[top]
                if ch != expected:
                    errors.append(f"Mismatched '{ch}' at line {line_no}:{col_no}, expected '{expected}' (opened at line {tline}:{tcol})")
                if top == '{' and template_stack:
                    # Check if this closes a template interpolation
                    # Actually template interpolation uses normal brace matching
                    pass
        
        i += 1
        col_no += 1

    if stack:
        for top, tline, tcol in stack:
            errors.append(f"Unclosed '{top}' opened at line {tline}:{tcol}")

    if errors:
        print(f"=== ERRORS IN {filepath} ===")
        for err in errors[:5]:
            print("  ", err)
