// Allow the exact inline hydration scripts generated for each static Next.js page.
import {createHash} from 'node:crypto';
import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';

const files = readdirSync('out',{recursive:true}).filter(f=>f.endsWith('.html'));
assert(files.includes('index.html'));
for (const file of files) {
  const path=join('out',file);
  const html=readFileSync(path,'utf8').replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/g,'');
  const hashes=new Set();
  for (const [,attributes,code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc=/.test(attributes)) {
      assert(/\bsrc="\/_next\/static\//.test(attributes),'Unexpected script URL');
      continue;
    }
    const hash=createHash('sha256').update(code.replace(/\r\n?/g,'\n')).digest('base64');
    hashes.add("'sha256-"+hash+"'");
  }
  const policy=[
    "default-src 'self'", "base-uri 'none'", "form-action 'none'", "object-src 'none'",
    "script-src 'self' "+[...hashes].join(' '), "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:", "frame-src 'none'"
  ].join('; ');
  assert(html.includes('<head>'));
  writeFileSync(path,html.replace('<head>', '<head><meta http-equiv="Content-Security-Policy" content="'+policy+'"/>'));
}
console.log('Protected '+files.length+' HTML documents.');
