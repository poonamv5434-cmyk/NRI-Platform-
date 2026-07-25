import glob, os, re

files = glob.glob('src/**/*.js', recursive=True)
print(f"Checking {len(files)} files...")

for f in files:
    with open(f, 'r', encoding='utf-8') as fp:
        lines = fp.readlines()
    
    for i, line in enumerate(lines):
        # Check for smart quotes that might be outside string literals or breaking JS
        if '“' in line or '”' in line or '’' in line:
            print(f"Smart quote in {f}:{i+1} -> {line.strip()[:80]}")
        
        # Check for invalid characters
        for char in line:
            if ord(char) > 127 and char not in ['✓', '●', '○', '!', '💡', '✨', '🔥', '🎯', '⚖️', '✅', '🏛️', '🏫', '🎓', '💻', '⭐', '🏙️', '🔬', '🏗️', '🇺🇸', '🇨🇦', '🇬🇧', '🇦🇪', '🇸🇦', '🇶🇦', '🇴🇲', '🇰🇼', '🇧🇭', '🇸🇬', '🇦🇺', '🇳🇿', '🇲🇾', '🌍', '👪', '👨', '🏫', '🛠️', '👋', '👑', '›']:
                # print suspicious non-ascii
                pass

print("Check completed.")
