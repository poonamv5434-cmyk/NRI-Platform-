import glob, os, re

files = glob.glob('src/**/*.js', recursive=True)
print(f"Checking {len(files)} files for invalid tokens...")

for filepath in files:
    with open(filepath, 'rb') as fp:
        raw = fp.read()
    
    # Check for BOM
    if raw.startswith(b'\xef\xbb\xbf'):
        print(f"BOM found in {filepath}")
    
    content = raw.decode('utf-8', errors='replace')
    lines = content.split('\n')

    for line_idx, line in enumerate(lines):
        line_num = line_idx + 1

        # Check for non-breaking space \u00a0 or zero-width space \u200b or BOM
        if '\u00a0' in line:
            print(f"Non-breaking space (\\u00A0) in {filepath}:{line_num}")
        if '\ufeff' in line:
            print(f"BOM (\\uFEFF) in {filepath}:{line_num}")
        if '\u200b' in line:
            print(f"Zero-width space (\\u200B) in {filepath}:{line_num}")
        if '“' in line or '”' in line or '’' in line:
            print(f"Smart quote in {filepath}:{line_num}: {line.strip()[:60]}")

        # Check single quoted strings for unescaped single quotes:
        # Simple regex for '... don't ...'
        # e.g. 'something's wrong'
        matches = re.findall(r"'([^'\\]*'[^'\\]*)'", line)
        for m in matches:
            # check if it looks like an unescaped single quote
            if re.search(r"\b[a-zA-Z]'[a-zA-Z]\b", m):
                print(f"Unescaped single quote in {filepath}:{line_num} -> {line.strip()[:80]}")

print("Scan complete.")
