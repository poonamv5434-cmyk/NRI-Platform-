import glob, re

# Extract all registered routes from src/main.js
with open('src/main.js', 'r', encoding='utf-8') as f:
    main_code = f.read()

registered_routes = set(re.findall(r"registerRoute\(['\"](#/[^'\"]*)['\"]", main_code))
print(f"Found {len(registered_routes)} registered routes in main.js:\n")
for r in sorted(registered_routes):
    print(f"  - {r}")

print("\nScanning all JS files for hash route links...")
files = glob.glob('src/**/*.js', recursive=True)
all_links = set()

for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Find href="#/..." and location.hash = "#/..."
    links = re.findall(r"['\"](#/[^'\"]*)['\"]", content)
    for l in links:
        if l != '#/' and not l.startswith('#/http'):
            all_links.add(l)

print(f"\nFound {len(all_links)} unique hash links across files.\n")

missing_routes = []
for link in sorted(all_links):
    # Check match against registered routes
    parts = link.replace('#/', '').split('/')
    page = parts[0]
    param = parts[1] if len(parts) > 1 else ''
    sub = parts[2] if len(parts) > 2 else ''
    
    matched = False
    if link in registered_routes:
        matched = True
    elif f"#/{page}/:id/:sub" in registered_routes:
        matched = True
    elif f"#/{page}/:id" in registered_routes:
        matched = True
    elif f"#/{page}" in registered_routes:
        matched = True
    elif f"#/" in registered_routes and page == '':
        matched = True
        
    if not matched:
        missing_routes.append(link)

if missing_routes:
    print("MISSING / UNREGISTERED ROUTES FOUND:")
    for m in missing_routes:
        print(f"  [MISSING] {m}")
else:
    print("[PASS] 100% PERFECT! ALL hash route links in the app match registered routes!")
