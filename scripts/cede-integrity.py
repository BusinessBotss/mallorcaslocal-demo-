"""Emit a local inventory. Compare outputs with diff. Never publish raw link values."""
import hashlib, json, pathlib, re, subprocess
files = subprocess.check_output(['git','ls-files','src','public','index.html','prototype-v2'], text=True).splitlines()
inventory = {}
def keys(d, prefix=''):
    for k,v in d.items():
        yield prefix+k
        if isinstance(v,dict): yield from keys(v,prefix+k+'.')
for path in files:
    if 'cede' in path.lower(): continue
    data = pathlib.Path(path).read_bytes()
    text = data.decode(errors='ignore')
    entry = {'sha256': hashlib.sha256(data).hexdigest()}
    if path.endswith('page.tsx'): entry['route']=path[7:-9]
    if '/dictionaries/' in path: entry['translations']=list(keys(json.loads(text)))
    for name, pattern in {
      'records':r'''\b(?:slug|id|category|key|image|gallery|publicId|activityId|venueId)\s*:\s*[^,\n]+''',
      'cloudinary':r'''(?:res\.cloudinary\.com/|v\d{9,}/|CLOUDINARY_BASE|cloudinaryUrl)[^\s"'\x60]*''',
      'commercial':r'''(?im)^.*(?:https?://|whatsapp|booking|payment|stripe|paypal|wa\.me).*''',
      'storage':r'''(?im)^.*(?:localStorage|STORAGE_KEY|mal-).*'''
    }.items():
        values=re.findall(pattern,text)
        if values: entry[name]=values if name!='commercial' else [hashlib.sha256(x.encode()).hexdigest() for x in values]
    inventory[path]=entry
print(json.dumps(inventory,indent=2,sort_keys=True))
