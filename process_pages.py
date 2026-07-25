import re
import os

css_path = r'C:\Users\devv2\.gemini\antigravity\scratch\lmsdoors\src\styles\pages.css'
with open(css_path, 'r', encoding='utf-8') as f:
    content = f.read()

selectors = [
    '.exam-quick-card', '.resource-card', '.story-card', '.dash-stat', 
    '.exam-card', '.quick-tool', '.subject-card', '.flashcard-face', 
    '.flashcard-back', '.blog-card', '.college-card', '.cw-card', 
    '.sm-notes-body', '.chat-message', '.pricing-card', '.session-card'
]

lines = content.split('\n')
in_target_block = False

for i, line in enumerate(lines):
    if any(sel in line for sel in selectors) and '{' in line:
        in_target_block = True
        
    if in_target_block:
        if 'background: white;' in line:
            lines[i] = line.replace('background: white;', 'background: var(--bg-sidebar);')
        if 'background: #fff;' in line:
            lines[i] = line.replace('background: #fff;', 'background: var(--bg-sidebar);')
            
    if '}' in line and in_target_block:
        in_target_block = False
        
    if 'font-size: 9px' in line:
        lines[i] = line.replace('font-size: 9px', 'font-size: 11px')

new_content = '\n'.join(lines)

dark_mode = '''
/* Dark Mode Overrides */
[data-theme="dark"] .exam-quick-card,
[data-theme="dark"] .resource-card,
[data-theme="dark"] .story-card,
[data-theme="dark"] .dash-stat,
[data-theme="dark"] .exam-card,
[data-theme="dark"] .quick-tool,
[data-theme="dark"] .subject-card,
[data-theme="dark"] .college-card,
[data-theme="dark"] .blog-card,
[data-theme="dark"] .cw-card,
[data-theme="dark"] .sm-notes-body,
[data-theme="dark"] .session-card,
[data-theme="dark"] .discussion-item,
[data-theme="dark"] .schedule-item { background: var(--bg-secondary); border-color: var(--border); color: var(--text-primary); }

[data-theme="dark"] .flashcard-face,
[data-theme="dark"] .flashcard-back { background: var(--bg-tertiary); border-color: var(--border); }

[data-theme="dark"] .chat-message { background: var(--bg-secondary); }
[data-theme="dark"] .chat-message.user { background: var(--primary-200); }

[data-theme="dark"] .footer { background: var(--bg-tertiary); border-color: var(--border); }

/* Focus Visible */
.exam-quick-card:focus-visible, .resource-card:focus-visible, .exam-card:focus-visible, .college-card:focus-visible, .cw-card:focus-visible, .sm-q-option:focus-visible, .tree-topic:focus-visible, .blog-card:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; border-radius: var(--radius-md); }
'''

new_content += dark_mode

with open(css_path, 'w', encoding='utf-8') as f:
    f.write(new_content)

print('Done')
