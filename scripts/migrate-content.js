// One-time, deterministic import. Originals are never modified.
const fs = require('fs'), path = require('path'), matter = require('gray-matter');
const names = ['authors','books','passages','timePeriods','genres','blogPosts','bites'];
const dirs = {timePeriods:'time-periods',blogPosts:'blog'};
const data = Object.fromEntries(names.map(n => [n,JSON.parse(fs.readFileSync(`data-recovered/collections/${n}.json`))]));
const ids = {}, used = {};
const slugify = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
for(const n of names) {used[n]=new Set(); for(const r of data[n]) {
 const base=slugify(r.title || r.name || `${r.firstName} ${r.lastName}`); let slug=base,i=2;
 while(used[n].has(slug)) slug=`${base}-${i++}`;
 used[n].add(slug); ids[r._id]=slug;
}}
for(const b of data.books) for(const a of b.authors || []) {
 const r=data.authors.find(r=>r._id===a._id); if(r && a.detailedInfo && !r.detailedInfo) r.detailedInfo=a.detailedInfo;
}
const escape = s => s.replace(/([\\`*_\[\]<>])/g,'\\$1');
let imageCount=0;
function imageUrl(url) {
 if(!url.startsWith('data:')) return url;
 const m=url.match(/^data:image\/(jpeg|png|gif);base64,(.+)$/s); if(!m) throw Error('Unsupported embedded image');
 const name=`recovered-${++imageCount}.${m[1]==='jpeg'?'jpg':m[1]}`;
 fs.mkdirSync('public/content-images',{recursive:true});fs.writeFileSync(`public/content-images/${name}`,Buffer.from(m[2],'base64'));
 return `/content-images/${name}`;
}
function markdown(value) {
 if(!value) return '';
 let raw;try {raw=JSON.parse(value);}catch{return value;}
 if(!raw.blocks) return value;
 return raw.blocks.map(b=>{
  if(b.type==='atomic') return (b.entityRanges||[]).map(r=>raw.entityMap[r.key]).filter(Boolean).map(e=>{
   if(e.type!=='IMAGE') throw Error('Unsupported atomic entity');
   return `![${escape(e.data.alt || '')}](${imageUrl(e.data.url)})`;
  }).join('\n');
  if(b.type==='code-block') return '```\n'+b.text+'\n```';
  const bounds=new Set([0,b.text.length]);for(const r of [...b.inlineStyleRanges,...b.entityRanges]) {bounds.add(r.offset);bounds.add(r.offset+r.length);}
  const points=[...bounds].sort((a,b)=>a-b);let out='';
  for(let i=0;i<points.length-1;i++) {
   const start=points[i],end=points[i+1];let t=escape(b.text.slice(start,end));
   const styles=b.inlineStyleRanges.filter(r=>r.offset<=start && r.offset+r.length>=end).map(r=>r.style);
   // Markdown has no underline; retain emphasis as italics.
   const marker=(styles.includes('BOLD')?'**':'')+(styles.includes('ITALIC')||styles.includes('UNDERLINE')?'*':'');
   if(marker && t.trim()) t=t.replace(/^(\s*)(.*?)(\s*)$/s,(_,a,v,z)=>a+marker+v+marker.split('').reverse().join('')+z);
   for(const r of b.entityRanges.filter(r=>r.offset<=start&&r.offset+r.length>=end)) {const e=raw.entityMap[r.key];if(e.type==='LINK')t=`[${t}](${e.data.url || e.data.href})`;}
   out+=t;
  }
  if(b.type.startsWith('header-')) out='#'.repeat(['one','two','three','four','five','six'].indexOf(b.type.slice(7))+1)+' '+out;
  if(b.type==='unordered-list-item')out='  '.repeat(b.depth)+'- '+out;
  if(b.type==='ordered-list-item')out='  '.repeat(b.depth)+'1. '+out;
  if(b.type==='blockquote')out='> '+out;
  return out;
 }).join('  \n').trim();
}
const ref=v=>{ const id=typeof v==='string'?v:v?._id||v?.id; if(!id)return ''; if(!ids[id])throw Error(`Missing reference ${id}`); return ids[id]; };
for(const n of names) {
 const dir=`content/${dirs[n]||n}`;fs.mkdirSync(dir,{recursive:true});
 for(const original of data[n]) {
  const r=JSON.parse(JSON.stringify(original)),slug=ids[r._id];delete r._id;delete r._recoveredFrom;
  if('timePeriod'in r)r.timePeriod=ref(r.timePeriod);
  if(n==='books'||n==='passages')r.authors=(r.authors||[]).map(ref);
  if(n==='books')r.genres=r.genres.map(ref);
  if(n==='passages')r.book=ref(r.book);
  for(const key of ['spainEvents','worldEvents'])if(r[key])r[key]=r[key].map(e=>({...e,desc:markdown(e.desc)}));
  const fields={authors:['detailedInfo'],books:['desc','detailedInfo'],passages:['spanishText','englishText','commentary'],timePeriods:['intro'],blogPosts:['content'],bites:['text'],genres:[]}[n];
  const body=fields.map(f=>{const text=markdown(r[f]);delete r[f];return fields.length===1?text:`<!-- field: ${f} -->\n\n${text}`;}).join('\n\n');
  fs.writeFileSync(`${dir}/${slug}.md`,matter.stringify(body + '\n', r));
 }
 console.log(n,data[n].length);
}
