'use strict'
const data={"cuts":[{"seconds":76,"zh":"主片","en":"Short film","chapters":[[0,"3.1 光年怎么算的？","Where did 3.1 come from?"],[19,"拿掉一处引用","Remove a citation"],[31,"一起数接地点","Count the ground points"],[49,"18 个模型的成绩","Testing 18 models"]]},{"seconds":30,"zh":"竖屏预告","en":"Teaser","chapters":[[0,"星际航程","The flight"],[5,"两段距离","Two sources"],[11,"少一处引用","A missing citation"],[17,"证据给全了吗？","The evidence test"]]}],"models":[{"model":"Gemini 3.1 Pro","accuracy":79.6,"complete":16.9,"page":91.3,"region":44.8,"fact":69.0},{"model":"Gemini 3.1 Flash Lite","accuracy":68.6,"complete":21.5,"page":87.3,"region":44.8,"fact":71.1},{"model":"Claude Opus 4.7","accuracy":76.8,"complete":26.4,"page":89.9,"region":63.9,"fact":77.8},{"model":"Claude Sonnet 4.6","accuracy":71.2,"complete":27.5,"page":88.1,"region":67.6,"fact":72.2},{"model":"GPT-5.4","accuracy":63.1,"complete":38.3,"page":83.8,"region":77.4,"fact":60.1},{"model":"Qwen3.6 Plus","accuracy":66.9,"complete":15.1,"page":82.3,"region":54.5,"fact":67.1},{"model":"Intern-S1-Pro","accuracy":35.0,"complete":1.7,"page":14.9,"region":28.1,"fact":39.6},{"model":"Qwen3.5-397B-A17B","accuracy":64.3,"complete":10.2,"page":77.7,"region":47.5,"fact":59.2},{"model":"Qwen3.5-122B-A10B","accuracy":63.8,"complete":2.8,"page":55.0,"region":45.1,"fact":53.2},{"model":"Qwen3.5-27B","accuracy":66.8,"complete":10.9,"page":85.1,"region":49.8,"fact":61.8},{"model":"Qwen3-VL-235B-A22B","accuracy":52.0,"complete":11.0,"page":74.2,"region":45.1,"fact":59.2},{"model":"Qwen3-VL-32B","accuracy":52.5,"complete":6.2,"page":70.3,"region":39.2,"fact":49.1},{"model":"Qwen3-VL-30B-A3B","accuracy":33.9,"complete":6.6,"page":51.2,"region":41.2,"fact":28.6},{"model":"Qwen3-VL-8B","accuracy":34.3,"complete":0.5,"page":39.1,"region":35.5,"fact":52.5},{"model":"Gemma-4-31B","accuracy":59.8,"complete":10.6,"page":81.5,"region":39.0,"fact":73.9},{"model":"Gemma-4-26B-A4B","accuracy":34.2,"complete":0.0,"page":60.5,"region":2.9,"fact":53.7},{"model":"Ministral3-14B","accuracy":41.0,"complete":2.9,"page":65.3,"region":26.2,"fact":41.1},{"model":"Ministral3-8B","accuracy":36.1,"complete":2.4,"page":59.8,"region":26.0,"fact":45.0}],"captions":{"76":[[0.21,4.63,"How far is it from planet A to C,\nif we stop at B?"],[4.81,7.96,"An AI says, “3.1 light-years.”"],[8.05,9.13,"That’s right."],[9.19,11.63,"But where did that number come from?"],[11.92,15.99,"A table on page two gives us\nthe first light-year."],[16.42,19.5,"On page five, a chart adds another 2.1."],[19.61,22.1,"Now take away that second citation."],[22.24,24.58,"The answer is still right."],[24.65,28.3,"But you can only verify\nthe first leg of the trip."],[28.44,31.14,"That’s the gap DocScope measures."],[31.34,34.56,"Try a real question from a car manual."],[34.73,38.81,"How many ground points are at\nthe bottom of this wiring diagram?"],[39.04,40.6,"Find the page."],[40.72,42.61,"Zoom in on the symbols."],[42.94,45.42,"One. Two. Three."],[45.46,48.19,"Now you can check the answer yourself."],[48.69,52.51,"DocScope spans 1,123 questions"],[52.54,55.64,"across 273 documents."],[55.96,58.04,"For each of 18 models,"],[58.09,62.0,"we looked at the answerable\ntest questions it got right."],[62.16,65.17,"The highest share\nwith a complete evidence chain?"],[65.29,68.75,"Just 38.3 percent."],[68.95,71.42,"A correct answer is a start."],[71.53,73.95,"Ask for the evidence."]],"30":[[0.05,2.62,"An AI gives the right answer."],[2.69,5.46,"But what if one citation is missing?"],[5.69,8.03,"One light-year on page two."],[8.08,10.6,"Two point one on page five."],[10.75,14.16,"Without that chart,\ncan you check the total?"],[14.44,17.42,"DocScope tested eighteen models."],[17.51,21.24,"Even on answerable questions\nthey got right,"],[21.39,24.03,"the best rate for complete\nevidence chains"],[24.06,26.9,"was just 38.3 percent."],[27.01,29.06,"Ask for the evidence."]]}}
const el=id=>document.getElementById(id)
const ui=(id,text)=>{el(id).textContent=text}
const u=new URL(location.href)
let cn=u.searchParams.has('lang')?u.searchParams.get('lang')==='zh':navigator.language.startsWith('zh')
let cut=Number(u.searchParams.get('cut'))
if(!data.cuts.some(v=>v.seconds===cut))cut=76
const video=el('movie'), splash=el('splash'), menu=el('models')
const choices=Array.from(document.querySelectorAll('[data-choice]'))
const options=el('versions')
const t=(a,b)=>cn?a:b
const stamp=n=>String(Math.floor(n/60))+':'+String(n%60).padStart(2,'0')
let points=[], rows=[], nextTime=0, answer=null, copyTimeout=0, english=null
function updateUrl(){
 const url=new URL(location.href)
 url.searchParams.set('lang',t('zh','en'))
 if(cut===76)url.searchParams.delete('cut')
 else url.searchParams.set('cut',String(cut))
 try{history.replaceState(null,'',url)}catch(e){}
}
function active(){
 let n=0
 points.forEach((p,i)=>{if(video.currentTime>=p[0])n=i})
 rows.forEach((row,i)=>row.setAttribute('aria-current',i===n?'true':'false'))
}
function play(time){
 if(typeof time==='number'){
   if(video.readyState>0){video.currentTime=time;nextTime=0}
   else nextTime=time
 }
 splash.hidden=true
 video.controls=true
 video.play().catch(err=>{if(err.name!=='AbortError'){splash.hidden=false;video.controls=true}})
}
function model(){
 const item=data.models[Number(menu.value)]
 for(const [id,bar,v] of [['acc','aBar',item.accuracy],['comp','cBar',item.complete]]){
   const val=v.toFixed(1)+'%'
   ui(id,val)
   el(bar).style.width=val
 }
 Array.from(el('tbody').rows).forEach((r,i)=>r.classList.toggle('active',i===Number(menu.value)))
}
function buildTable(){
 el('thead').replaceChildren()
 for(const name of [t('模型','Model'),t('页面 F1','Page F1'),t('区域 F1','Region F1'),t('事实覆盖率','Fact coverage'),t('准确率','Accuracy'),'Complete@Correct']){
   const th=document.createElement('th')
   th.textContent=name;th.scope='col';el('thead').append(th)
 }
 if(!el('tbody').rows.length){
   const keys=['page','region','fact','accuracy','complete']
   const maxima=keys.map(k=>Math.max(...data.models.map(m=>m[k])))
   data.models.forEach((m,i)=>{
     const r=el('tbody').insertRow()
     const btn=document.createElement('button');btn.textContent=m.model
     btn.onclick=()=>{menu.value=String(i);model();menu.focus();el('results').scrollIntoView()}
     r.insertCell().append(btn)
     keys.forEach((k,j)=>{const cell=r.insertCell();cell.textContent=m[k].toFixed(1)+'%';if(m[k]===maxima[j])cell.className='best'})
   })
 }
 model()
}
function showAnswer(){
 choices.forEach((btn,i)=>btn.setAttribute('aria-pressed',i===answer?'true':'false'))
 document.querySelector('.sheets').classList.toggle('reveal',answer!==null)
 el('reset').hidden=answer===null
 const box=el('answer')
 box.replaceChildren()
 if(answer===null)return
 const strong=document.createElement('strong')
 strong.textContent=answer===1?t('答对了！','Exactly!'):t('再看一眼装配图。','Look at the diagram again.')
 box.append(strong,document.createTextNode(t('8 和 10 是零件表里 9 的上下两行。装配图中，9 号滚轮两侧的零件都标着 13。翻到下一页查到名称，都是轴承滚珠。','Parts 8 and 10 sit next to 9 in the list. In the diagram, both sides of roller 9 are marked 13. The next page gives their name, BEARING BALL.')))
}
function language(){
 document.documentElement.lang=t('zh-CN','en')
 document.title=t('DocScope · AI 答对了，证据呢？','DocScope · AI got it right. Can you verify it?')
 ui('language',t('English','中文'))
 ui('tryLink',t('试答一题','Try a question'));ui('resultLink',t('实验结果','Results'));ui('citeLink',t('引用','Cite'))
 ui('venue',t('NeurIPS 2026   /   评测与数据集','NeurIPS 2026   /   Evaluations & Datasets'))
 ui('title',t('长文档理解中的可验证推理评测','Benchmarking Verifiable Reasoning for Trustworthy Long-Document Understanding'))
 ui('paper',t('预印本 ↗','Preprint ↗'));ui('code',t('代码 ↗','Code ↗'));ui('dataset',t('数据集 ↗','Dataset ↗'))
 ui('tryLabel',t('试答一题   /   改编自终稿图 24','Try it   /   Adapted from Figure 24'))
 ui('question',t('9 号滚轮的两侧，分别是什么零件？','What sits on either side of part 9?'))
 ui('task',t('在装配图里找到滚轮，再到零件表里查找它两侧的零件。你会选哪两个编号？','Find the roller in the diagram, then look up its neighbours in the parts list. Which two numbers would you pick?'))
 ui('drawingLabel',t('第 39 页  ·  装配图','p. 39  ·  Exploded diagram'));ui('partsLabel',t('第 40 页  ·  零件表','p. 40  ·  Parts list'))
 el('drawing').alt=t('9 号滚轮在装配图中部，沿轴线看两侧的零件标号。','Part 9 is the roller near the centre. Follow its axis to the part labels on either side.')
 el('parts').alt=t('零件表中的 8 至 13 号零件及名称。','Rows 8 through 13 of the parts list, with names.')
 ui('reset',t('重新作答','Try again'));showAnswer()
 ui('table',t('终稿表 3   /   18 个通用模型','Table 3   /   18 general models'))
 el('heading').innerHTML=t('答对的题里，<br>有多少证据齐全？','How many correct answers had complete evidence?')
 ui('explain',t('DocScope 收录了 273 份文档中的 1,123 道题。要让人能核实答案，模型得给出每条关键事实，并在同一条引用里指对页码、圈准区域。18 个通用模型中，Gemini 3.1 Pro 答题准确率最高，GPT-5.4 在答对时给出完整证据的比例最高。','DocScope covers 1,123 questions from 273 documents. Each required fact needs a citation that gets both the page and the region right. Gemini 3.1 Pro led on answer accuracy. GPT-5.4 most often supplied complete evidence when it was right.'))
 ui('compare',t('切换模型','Choose a model'));ui('accName',t('答题准确率','Answer accuracy'))
 ui('compName',t('答对时的证据链完整率','Complete evidence given a correct answer'))
 ui('note',t('上方统计全部 729 道测试题。下方只统计该模型答对的可回答测试题。','The top bar uses all 729 test questions. The bottom bar uses only answerable test questions the selected model got right.'))
 ui('showTable',t('查看全部 18 个模型的成绩','Explore scores for all 18 models'))
 ui('denominators',t('点选模型名称可更新上方对比图。每列最高分已加粗。页面、区域和事实指标用于可回答题。区域精确率统计有效页面上的预测框，区域召回率和事实覆盖率只统计至少有一页支持证据被引用的事实。各模型的有效样本量见终稿表 19。','Choose a model name to update the bars. Bold marks the highest value in each column. Page, region and fact metrics cover answerable questions. Region precision counts boxes on correctly cited pages. Region recall and fact coverage consider facts with at least one valid supporting page cited. See Table 19 of the final paper for the counts.'))
 ui('citeTitle',t('引用论文','Cite the paper'))
 clearTimeout(copyTimeout);ui('copy',t('复制 BibTeX','Copy BibTeX'))
 ui('credit',t('实验数字和图号以 NeurIPS 2026 终稿为准，arXiv 预印本可能有差异。中英文旁白均为合成语音。星际航程为虚构示例，汽车手册题取自图 8。','Results and figure numbers follow the NeurIPS 2026 final paper and may differ from the arXiv preprint. Both narrations are synthetic. The space journey is fictional. The car manual example comes from Figure 8.'))
 ui('creditsLink',t('素材说明','Credits'))
 buildTable()
}
function loadFilm(resume=false){
 const previous=resume && !video.paused && !video.ended
 nextTime=resume&&!video.ended?(video.currentTime||nextTime):0
 video.pause()
 const info=data.cuts.find(v=>v.seconds===cut)
 const base='media/DocScope-'+cut+'s-'+t('CN','EN')
 const screen=el('screen')
 screen.classList.toggle('vertical',cut===30)
 screen.style.setProperty('--poster','url("'+base+'.jpg")')
 video.poster=base+'.jpg'
 video.controls=false
 video.src=base+'.mp4'
 video.setAttribute('aria-label','DocScope · '+t(info.zh,info.en))
 if(english)english.mode='disabled'
 video.load()
 splash.hidden=false
 if(previous)play()
 el('download').href=base+'.mp4';el('sub').href=base+'.vtt'
 ui('action',t('播放','Play'));splash.setAttribute('aria-label',t('播放影片','Play film'))
 options.replaceChildren()
 data.cuts.forEach(v=>{
   const btn=document.createElement('button')
   btn.dataset.cut=String(v.seconds)
   btn.setAttribute('aria-pressed',v.seconds===cut?'true':'false')
   btn.textContent=t(v.zh,v.en)
   const length=document.createElement('span')
   length.className='length';length.textContent=stamp(v.seconds);btn.append(length)
   btn.onclick=()=>{if(v.seconds!==cut){cut=v.seconds;loadFilm();updateUrl()}}
   options.append(btn)
 })
 el('download').innerHTML='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 1v12m-5-5 5 5 5-5M2 13v5h16v-5"/></svg>'+t('视频','MP4')
 ui('sub',t('字幕','VTT'))
 points=info.chapters
 const nav=el('chapters');nav.setAttribute('aria-label',t('跳到章节','Chapters'));nav.replaceChildren()
 rows=points.map(([a,b,c])=>{const btn=document.createElement('button');btn.className='cue'
   const tm=document.createElement('time');tm.textContent=stamp(a)
   btn.append(tm,t(b,c))
   btn.onclick=()=>{play(a);if(screen.getBoundingClientRect().top<0)screen.scrollIntoView()}
   nav.append(btn);return btn})
 active()
}
video.addEventListener('loadedmetadata',()=>{
 if(nextTime>0){video.currentTime=Math.min(video.duration-.05,nextTime);nextTime=0}
 if(english)english.mode='disabled'
 if(!cn && 'VTTCue' in window){
    if(!english || !Array.from(video.textTracks).includes(english))english=video.addTextTrack('subtitles','English','en')
    english.mode='hidden'
    Array.from(english.cues||[]).forEach(q=>english.removeCue(q))
    for(const [start,end,text] of data.captions[String(cut)])english.addCue(new VTTCue(start,end,text))
    english.mode='showing'
 }
})
video.addEventListener('timeupdate',active)
video.addEventListener('ended',()=>{video.controls=false;splash.hidden=false})
video.addEventListener('play',()=>{video.controls=true;splash.hidden=true})
splash.onclick=()=>play(video.ended?0:undefined)
el('language').onclick=()=>{cn=!cn;language();loadFilm(true);updateUrl()}
choices.forEach((btn,i)=>{btn.onclick=()=>{answer=i;showAnswer()}})
el('reset').onclick=()=>{answer=null;showAnswer();choices[0].focus()}
el('copy').onclick=async()=>{
 const value=el('bib').innerText
 let ok=false
 try{await navigator.clipboard.writeText(value);ok=true}
 catch(e){
   const range=document.createRange(),selection=getSelection()
   range.selectNodeContents(el('bib'));selection.removeAllRanges();selection.addRange(range)
   try{ok=document.execCommand('copy')}catch(e){}
 }
 clearTimeout(copyTimeout)
 ui('copy',ok?t('已复制','Copied'):t('已选中','Selected'))
 copyTimeout=setTimeout(()=>ui('copy',t('复制 BibTeX','Copy BibTeX')),2600)
}
data.models.forEach((m,i)=>{menu.add(new Option(m.model,String(i)));if(m.model==='GPT-5.4')menu.value=String(i)})
menu.onchange=model
language();loadFilm()
