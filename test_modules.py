import glob
import subprocess

files = glob.glob('src/**/*.js', recursive=True)
node = r'C:\Users\devv2\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe'

print(f"Testing {len(files)} ES modules with Node V8 engine...")

for f in files:
    filepath = f.replace('\\', '/')
    cmd = [node, '--input-type=module', '-e', f'import "./{filepath}";']
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0 and 'SyntaxError' in res.stderr:
        print(f"\n[SYNTAX ERROR] IN {f}:")
        print(res.stderr.strip())

print("\nES module scan complete.")
