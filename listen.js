(()=>{
const feed='https://www.ximalaya.com/album/134020046.xml',album=feed.slice(0,-4),show='https://www.xiaoyuzhoufm.com/podcast/6b17b7421ab9c5c1e690e50e'
const rows=new Map([{"id": 195, "title": "195/200｜邻居中了彩票，为什么我却破产了？", "track": "1043794021", "src": "https://jt.ximalaya.com//GKwRIUEPAjXkAOElMQUSOz1_.m4a?channel=rss&album_id=134020046&track_id=1043794021&uid=44790727&jt=https://podcast.xmcdn.com/storages/2c2c-audiofreehighqps/AC/91/GKwRIUEPAjXkAOElMQUSOz1_.m4a", "duration": "30:22", "date": "Thu, 24 Dec 2026 01:17:15 GMT", "xyz": "https://www.xiaoyuzhoufm.com/episode/6b2c7a943138cd2ccab1304e"}, {"id": 196, "title": "196/200｜星座、教育局和一场提前到来的流感", "track": "1041669464", "src": "https://jt.ximalaya.com//GKwRIJEO-ElmANYDBAUOYVdA.m4a?channel=rss&album_id=134020046&track_id=1041669464&uid=44790727&jt=https://podcast.xmcdn.com/storages/87a3-audiofreehighqps/C4/60/GKwRIJEO-ElmANYDBAUOYVdA.m4a", "duration": "28:52", "date": "Wed, 16 Dec 2026 12:37:57 GMT", "xyz": "https://www.xiaoyuzhoufm.com/episode/6b2296a13138cd2cca54b8c8"}, {"id": 197, "title": "197/200｜为什么更早发现癌症，不一定能让人活得更久？", "track": "1040585992", "src": "https://jt.ximalaya.com//GKwRIaIO8vqZALS_ggUMJhre.m4a?channel=rss&album_id=134020046&track_id=1040585992&uid=44790727&jt=https://podcast.xmcdn.com/storages/950e-audiofreehighqps/D4/20/GKwRIaIO8vqZALS_ggUMJhre.m4a", "duration": "24:23", "date": "Sat, 12 Dec 2026 12:00:25 GMT", "xyz": "https://www.xiaoyuzhoufm.com/episode/6b1d3de1c791fae855b54dfd"}, {"id": 198, "title": "198/200｜为什么路越修越宽，城市还是堵车？", "track": "1039908439", "src": "https://jt.ximalaya.com//GKwRIaIO79gzAJaDZAUKjt04.m4a?channel=rss&album_id=134020046&track_id=1039908439&uid=44790727&jt=https://podcast.xmcdn.com/storages/90cd-audiofreehighqps/4A/1A/GKwRIaIO79gzAJaDZAUKjt04.m4a", "duration": "20:18", "date": "Thu, 10 Dec 2026 02:56:57 GMT", "xyz": "https://www.xiaoyuzhoufm.com/episode/6b1a1bdbc791fae8559178dd"}, {"id": 199, "title": "199/200｜为什么实力相当，结局却天差地别？", "track": "1039405633", "src": "https://jt.ximalaya.com//GKwRIMAO7Z_RANeUJQUJNaip.m4a?channel=rss&album_id=134020046&track_id=1039405633&uid=44790727&jt=https://podcast.xmcdn.com/storages/9bd3-audiofreehighqps/1B/0B/GKwRIMAO7Z_RANeUJQUJNaip.m4a", "duration": "29:05", "date": "Wed, 09 Dec 2026 02:12:00 GMT", "xyz": "https://www.xiaoyuzhoufm.com/episode/6b18bf92c791fae85595a740"}, {"id": 200, "title": "200/200｜钱为什么有时会起反作用？", "track": "1039308666", "src": "https://jt.ximalaya.com//GKwRIJEO7SnYAJ1DvgUI6o9g.m4a?channel=rss&album_id=134020046&track_id=1039308666&uid=44790727&jt=https://podcast.xmcdn.com/storages/0aec-audiofreehighqps/2E/F7/GKwRIJEO7SnYAJ1DvgUI6o9g.m4a", "duration": "21:12", "date": "Tue, 08 Dec 2026 04:09:00 GMT", "xyz": "https://www.xiaoyuzhoufm.com/episode/6b17b7421ab9c5c1e690e512"}].map(x=>[x.id,x])), root=document.querySelector('#listen')
if(!root||location.protocol==='file:')return
const home=root.dataset.kind==='home',map=root.dataset.kind==='map'
let current=Number(root.dataset.kind)||0,queue=[],active=false
const make=(p,t,label,cls)=>{const e=document.createElement(t);if(label)e.textContent=label;if(cls)e.className=cls;p.append(e);return e}
function link(p,label,url){const a=make(p,'a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function button(p,label,fn){const b=make(p,'button',label);b.type='button';b.onclick=fn;return b}
function platforms(p,x){
 link(p,x?'喜马拉雅':'喜马拉雅专辑',x?'https://www.ximalaya.com/sound/'+x.track:album)
 link(p,x?.xyz?'小宇宙':'小宇宙主页',x?.xyz||show)
}
const heading=make(root,'div','','listen-row')
if(home||map)platforms(heading)
link(heading,'RSS 订阅',feed)
button(heading,'复制 RSS',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(feed);b.textContent='已复制';setTimeout(()=>b.textContent='复制 RSS',2000)}catch{prompt('复制订阅地址',feed)}})
const box=make(root,'div','','listen-box'),label=make(box,'div','','listen-title'),audio=make(box,'audio'),meta=make(box,'div','','listen-row'),note=make(box,'div')
audio.controls=true;audio.preload='none';box.hidden=true;note.setAttribute('role','status')
function setTrack(id,play=false){
 const x=rows.get(id);if(!x)return
 current=id;active=true;box.hidden=false;label.textContent=x.title;note.textContent=''
 audio.src=x.src;audio.setAttribute('aria-label',x.title);meta.replaceChildren()
 make(meta,'span',x.duration);platforms(meta,x)
 if(queue.length)button(meta,'下一期 · '+queue[0],()=>setTrack(queue.shift(),true))
 if(play)audio.play().catch(()=>{if(current===id&&!audio.error)note.textContent='请点播放器继续收听。'})
}
audio.onerror=()=>{note.textContent='当前网络无法加载音频，请点上方平台链接收听。'}
audio.onended=()=>{if(queue.length)setTrack(queue.shift(),true)}
function play(ids){
 queue=ids.filter(id=>rows.has(id));if(!queue.length)return
 setTrack(queue.shift(),true);root.scrollIntoView({block:'nearest',behavior:'smooth'})
}
function actions(p,id){
 let x=rows.get(id);if(!x)return
 let row=make(p,'div','','listen-row listen-actions')
 button(row,'▶ '+x.id+'  ·  '+x.duration,()=>play([x.id]));platforms(row,x)
}
function directory(){
 document.querySelectorAll('.episode').forEach(a=>{
 const id=Number(a.pathname.split('/')[1])
 let p=a.nextElementSibling
 if(!p?.classList.contains('listen-links')){p=document.createElement('div');p.className='listen-links';a.after(p)}
 p.replaceChildren();actions(p,id)
 })
}
function mapLinks(){
 const p=document.querySelector('#panel');if(!p)return
 p.querySelectorAll('.listen-actions').forEach(x=>x.remove())
 let ids=[...new Set([...p.querySelectorAll('button')].map(b=>Number(b.textContent.match(/^(\d{1,3})\s*·/)?.[1])).filter(id=>rows.has(id)))]
 const one=p.querySelector('small')?.textContent.match(/^(\d+)\s*\/\s*200/)
 if(one)ids=[Number(one[1])]
 if(!ids.length)return
 const group=document.createElement('div');group.className='listen-actions'
 if(ids.length>1)button(group,'▶ 连续收听 '+ids.length+' 期',()=>play(ids))
 for(const id of ids)actions(group,id)
 const title=p.querySelector('h2');if(title)title.after(group);else p.prepend(group)
}
function render(){
 if(home){
 directory()
 const list=[...rows.values()].sort((a,b)=>a.id-b.id)
 if(!active||(!audio.currentTime&&audio.paused&&current>list[0].id))setTrack(list[0].id)
 let more=root.querySelector('details')||make(root,'details');more.replaceChildren()
 make(more,'summary','全部音频 · '+list.length+' 期')
 for(const x of list)button(more,x.title+'　'+x.duration,()=>play([x.id]))
 }else if(map)mapLinks()
 else if(!active&&rows.has(current))setTrack(current)
 else if(!active&&!root.querySelector('.listen-fallback'))platforms(make(root,'div','','listen-row listen-fallback'))
}
if(map){
 const p=document.querySelector('#panel')
 new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(e=>!e.classList?.contains('listen-actions'))))mapLinks()}).observe(p,{childList:true})
}
render()
fetch('/api/podcast').then(r=>r.json()).then(({items})=>{
 for(const x of items)if(Number.isInteger(x.id)&&/^https:\/\//.test(x.src)&&/^\d+$/.test(x.track))rows.set(x.id,{...rows.get(x.id),...x})
 render()
}).catch(()=>{})
})()
