import subprocess
import glob

node = r'C:\Users\devv2\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe'

# JS script to test rendering all registered routes
test_js = """
import { registerRoute, handleRoute, getRouteParam } from './src/router.js';
import * as main from './src/main.js';

console.log("Testing all route renders...");
"""

# Test each page file directly
page_files = glob.glob('src/pages/*.js')
print(f"Checking {len(page_files)} page files for runtime render issues...")

for f in page_files:
    module_path = './' + f.replace('\\', '/')
    test_code = f"""
    import * as mod from '{module_path}';

    try {{
      // Test default render call
      let html = '';
      if (typeof mod.default === 'function') html = mod.default();
      for (const key of Object.keys(mod)) {{
        if (key.startsWith('render')) {{
          html = mod[key]('test', 'overview');
          if (typeof html !== 'string') {{
            console.error('ERROR in {f}: ' + key + ' returned non-string');
          }}
        }}
      }}
      console.log('OK: {f}');
    }} catch (err) {{
      console.error('CRASH IN {f}:', err.message);
      process.exit(1);
    }}
    """
    
    res = subprocess.run([node, '--input-type=module', '-e', test_code], capture_output=True, text=True)
    if res.returncode != 0:
        print(f"\n[FAIL] {f}:")
        print(res.stderr or res.stdout)
    else:
        print(f"[PASS] {f}")
