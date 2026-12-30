// Create a portable preview from the static export, including local fonts.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read = path => readFileSync('out'+path.split('?')[0]);
const uri = (path,mime) => 'data:'+mime+';base64,'+read(path).toString('base64');
const html = read('/index.html').toString()
 // The standalone file uses embedded data URLs instead of the hosted assets.
 .replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/g,'')
 .replaceAll('src="/resume-preview.png"', () => 'src="'+uri('/resume-preview.png','image/png')+'"')
 .replaceAll('href="/Maneesh-Anchan-B.pdf"', () => 'href="'+uri('/Maneesh-Anchan-B.pdf','application/pdf')+'"')
 .replace(/<link rel="preload"[^>]*>/g,'')
 .replace(/<link rel="stylesheet" href="([^"]+)"[^>]*>/g, (_,path) => {
   const css = read(path).toString().replace(/url\((\/[^)]+\.woff2?)\)/g,
      (_,file) => 'url('+uri(file,'font/'+file.split('.').pop())+')');
   return '<style>'+css+'</style>';
 })
 .replace(/href="(\/icon.svg[^"]*)"/g,(_,file) => 'href="'+uri(file,'image/svg+xml')+'"')
 .replace(/<script src="([^"]+)"([^>]*)>/g,(_,file,attrs) => '<script src="'+uri(file,'text/javascript')+'"'+attrs+'>');
assert.equal(html.match(/data-slide=/g)?.length,4);
assert.equal(html.match(/class="node n/g)?.length,5);
assert.equal(html.match(/class="wire"/g)?.length,5);
assert.ok(html.includes('Explore project architecture'));
assert.ok(html.includes('class="network"'));
assert.equal(html.match(/href="data:application\/pdf/g)?.length,2);
for (const id of ['ensemble','novatech','gitpulse','email-agent','skills']) assert(html.includes('id="'+id+'"'));
for(const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert(html.includes('id="'+id+'"'));
assert(!/\+91[ -]?\d{5}[ -]?\d{5}\b/.test(html),'Unexpected phone number in preview');
writeFileSync('Maneesh-Portfolio.html',html);
