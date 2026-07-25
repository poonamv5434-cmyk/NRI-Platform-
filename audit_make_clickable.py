import glob, re

files = glob.glob('src/**/*.js', recursive=True)
print(f"Auditing makeClickable usage in {len(files)} files...\n")

for fpath in files:
    with open(fpath, 'r', encoding='utf-8') as f:
        code = f.read()
    
    matches = re.findall(r'makeClickable\(([^)]+)\)', code)
    if matches:
        print(f"File: {fpath}")
        for m in matches[:5]:
            print(f"  - makeClickable({m.strip()})")
