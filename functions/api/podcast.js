const feed='https://www.ximalaya.com/album/134020046.xml';
function clean(t=''){
 return t.trim().replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/,'$1').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').trim()
}
function tag(s,k){return clean(s.match(new RegExp('<'+k+'(?:\\s[^>]*)?>([\\s\\S]*?)</'+k+'>','i'))?.[1])}
function audio(u){
 try{const a=new URL(clean(u));if(a.protocol==='https:'&&!a.username&&!a.password)return a.href}catch{}
 return ''
}
function parse(xml){
 if(!tag(xml,'title').replace(/\s/g,'').includes('200件不该想当然的事'))throw Error('channel')
 const seen=new Set(),items=[]
 for(const item of xml.match(/<item\b[^>]*>[\s\S]*?<\/item>/gi)||[]){
  let title=tag(item,'title'),id=Number(title.match(/^(\d{1,3})\s*[/／]\s*200/)?.[1])
  let track=tag(item,'guid').match(/^xmly_track_(\d+)$/)?.[1]||tag(item,'link').match(/ximalaya\.com\/sound\/(\d+)/)?.[1]
  if(!id||id>200||!track||seen.has(id))continue
  const src=audio(item.match(/<enclosure\b[^>]*?\burl\s*=\s*["']([^"']+)["']/i)?.[1])
  seen.add(id);items.push({id,title,track,src,duration:tag(item,'itunes:duration'),date:tag(item,'pubDate')})
 }
 if(!items.length)throw Error('empty')
 return items.sort((a,b)=>a.id-b.id)
}
export async function onRequestGet({request,waitUntil}){
 const key=new Request(new URL('/api/podcast',request.url).href)
 const cache=caches.default,old=await cache.match(key)
 const ttl=new URL(request.url).searchParams.get('poster')==='1'?60000:600000
 if(old&&Date.now()-Number(old.headers.get('x-fetched'))<ttl)return old
 try{
  const r=await fetch(feed,{headers:{Accept:'application/rss+xml, application/xml, */*'},signal:AbortSignal.timeout(9000)})
  if(!r.ok)throw Error('rss')
  const items=parse(await r.text())
  const res=Response.json({items},{headers:{'X-Fetched':String(Date.now()),'Cache-Control':'public,max-age=120,s-maxage=86400','X-Content-Type-Options':'nosniff'}})
  waitUntil(cache.put(key,res.clone()));return res
 }catch{ return old||Response.json({items:[]},{status:503,headers:{'Cache-Control':'no-store'}}) }
}
