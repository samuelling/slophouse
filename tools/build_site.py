#!/usr/bin/env python3
"""Regenerates data.js and transcripts/*.md from data/*.json and process/*.md. Run from the repo root."""
import json, re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
stages = [json.loads((root / 'data' / f'stage{i}.json').read_text()) for i in range(6)]
notes = json.loads((root / 'data' / 'notes.json').read_text())
protocol = (root / 'process' / 'protocol.md').read_text().split('---', 1)[1].strip()
bn = {str(i): (root / 'process' / f'build-notes-{i}.md').read_text().strip() for i in range(5)}
for k, b in notes['builds'].items():
    b['words'] = sum(len(s.split()) for s in b['strings'])
for s in stages:
    s['removed'] = sum(1 for x in s['locked'] if re.match(r'(REMOVE|GENERALIZE):', x))
    s['added'] = sum(1 for x in s['locked'] if x.startswith('ADD:'))
data = {'stages': stages, 'notes': notes, 'protocol': protocol, 'buildNotes': bn}
(root / 'data.js').write_text('window.SLOP = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')

tdir = root / 'transcripts'; tdir.mkdir(exist_ok=True)
for s in stages:
    n = s['n']; out = [f"# Stage {n}: {s['name']}", '', f"*{s['agenda']}*", '']
    if s['lead']: out += [f"Lead: **{s['lead']}**", '']
    if s['critiques']:
        out += [f"## {'Ship reviews' if n == 5 else 'Critiques'} of Build {n - 1}, filed blind", '']
        for c in s['critiques']: out += [f"**{c['who']}**: {c['text']}", '']
    if s['chat']:
        out += ['## The chat', '']
        for c in s['chat']: out += [f"**{c['who']}**: {c['text']}", '']
    if s['locked']:
        out += [f"## LOCKED (posted by {s['lead']})", '']
        out += [f"{i}. {x}" for i, x in enumerate(s['locked'], 1)] + ['']
    if n < 5:
        out += [f"## Build {n}", '', f"Playable: [`builds/{n}/`](../builds/{n}/index.html). Build notes sent to the agents afterwards: [`process/build-notes-{n}.md`](../process/build-notes-{n}.md).", '']
    out += ['## Field note', '', notes['fieldNotes'][str(n)], '']
    (tdir / f'stage-{n}.md').write_text('\n'.join(out))
print('ok', {k: b['words'] for k, b in notes['builds'].items()}, [(s['removed'], s['added']) for s in stages])
