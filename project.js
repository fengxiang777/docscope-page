'use strict'
const data={"cuts":[{"seconds":76,"zh":"主片","en":"Film","chapters":[[0,"3.1 光年怎么算的？","Where did 3.1 come from?"],[19,"拿掉一处引用","Remove a citation"],[31,"一起数接地点","Count the ground points"],[49,"18 个模型的成绩","Testing 18 models"]]},{"seconds":152,"zh":"研究","en":"Study","chapters":[[0,"数据集概览","Inside the dataset"],[15,"用两张票看懂指标","How scoring works"],[44,"主表里的三个第一名","Reading the main table"],[68,"换个题型，排名反转","When rankings flip"],[87,"证据分散，题更难吗？","Scattered evidence"],[107,"哪一步提示最有用？","Which hint helps most?"],[129,"证据齐全，为什么还错？","Why answers go wrong"],[146,"代码与数据集","Code and data"]]}],"models":[{"model":"Gemini 3.1 Pro","accuracy":79.6,"complete":16.9,"page":91.3,"region":44.8,"fact":69.0},{"model":"Gemini 3.1 Flash Lite","accuracy":68.6,"complete":21.5,"page":87.3,"region":44.8,"fact":71.1},{"model":"Claude Opus 4.7","accuracy":76.8,"complete":26.4,"page":89.9,"region":63.9,"fact":77.8},{"model":"Claude Sonnet 4.6","accuracy":71.2,"complete":27.5,"page":88.1,"region":67.6,"fact":72.2},{"model":"GPT-5.4","accuracy":63.1,"complete":38.3,"page":83.8,"region":77.4,"fact":60.1},{"model":"Qwen3.6 Plus","accuracy":66.9,"complete":15.1,"page":82.3,"region":54.5,"fact":67.1},{"model":"Intern-S1-Pro","accuracy":35.0,"complete":1.7,"page":14.9,"region":28.1,"fact":39.6},{"model":"Qwen3.5-397B-A17B","accuracy":64.3,"complete":10.2,"page":77.7,"region":47.5,"fact":59.2},{"model":"Qwen3.5-122B-A10B","accuracy":63.8,"complete":2.8,"page":55.0,"region":45.1,"fact":53.2},{"model":"Qwen3.5-27B","accuracy":66.8,"complete":10.9,"page":85.1,"region":49.8,"fact":61.8},{"model":"Qwen3-VL-235B-A22B","accuracy":52.0,"complete":11.0,"page":74.2,"region":45.1,"fact":59.2},{"model":"Qwen3-VL-32B","accuracy":52.5,"complete":6.2,"page":70.3,"region":39.2,"fact":49.1},{"model":"Qwen3-VL-30B-A3B","accuracy":33.9,"complete":6.6,"page":51.2,"region":41.2,"fact":28.6},{"model":"Qwen3-VL-8B","accuracy":34.3,"complete":0.5,"page":39.1,"region":35.5,"fact":52.5},{"model":"Gemma-4-31B","accuracy":59.8,"complete":10.6,"page":81.5,"region":39.0,"fact":73.9},{"model":"Gemma-4-26B-A4B","accuracy":34.2,"complete":0.0,"page":60.5,"region":2.9,"fact":53.7},{"model":"Ministral3-14B","accuracy":41.0,"complete":2.9,"page":65.3,"region":26.2,"fact":41.1},{"model":"Ministral3-8B","accuracy":36.1,"complete":2.4,"page":59.8,"region":26.0,"fact":45.0}],"experiment":{"gains":[["Claude Sonnet 4.6",4.4,3.1,14.0],["GPT-5.4",2.5,0.6,20.1],["Qwen3-VL-235B-A22B",11.5,2.8,22.9],["Ministral3-8B",9.6,0.6,32.0]],"includesZero":[[1,1],[1,2],[3,2]],"answers":["63.0%","63.80","63.80%","63.92%"]},"captions":{"76":[[0.21,4.63,"How far is it from planet A to C,\nif we stop at B?"],[4.81,7.96,"An AI says, “3.1 light-years.”"],[8.05,9.13,"That’s right."],[9.19,11.63,"But where did that number come from?"],[11.92,15.99,"A table on page two gives us\nthe first light-year."],[16.42,19.5,"On page five, a chart adds another 2.1."],[19.61,22.1,"Now take away that second citation."],[22.24,24.58,"The answer is still right."],[24.65,28.3,"But you can only verify\nthe first leg of the trip."],[28.44,31.14,"That’s the gap DocScope measures."],[31.34,34.56,"Try a real question from a car manual."],[34.73,38.81,"How many ground points are at\nthe bottom of this wiring diagram?"],[39.04,40.6,"Find the page."],[40.72,42.61,"Zoom in on the symbols."],[42.94,45.42,"One. Two. Three."],[45.46,48.19,"Now you can check the answer yourself."],[48.69,52.51,"DocScope spans 1,123 questions"],[52.54,55.64,"across 273 documents."],[55.96,58.04,"For each of 18 models,"],[58.09,62.0,"we looked at the answerable\ntest questions it got right."],[62.16,65.17,"The highest share\nwith a complete evidence chain?"],[65.29,68.75,"Just 38.3 percent."],[68.95,71.42,"A correct answer is a start."],[71.53,73.95,"Ask for the evidence."]],"152":[[0.14,4.16,"The average document in this\nstudy runs just over 50 pages."],[4.54,8.78,"For over half the questions,\nyou need evidence from several pages."],[9.09,13.19,"And for 78, the answer isn’t\nin the document at all."],[15.1,19.15,"Imagine buying tickets\nfor one adult and one child."],[19.49,23.13,"The two prices are on the same page."],[23.41,27.42,"Cite just that page,\nand you get a perfect page score."],[27.71,31.8,"Now suppose you draw a box\naround the adult price alone."],[32.15,36.69,"The box is accurate,\nbut it misses the other price."],[37.12,40.61,"And if you only mention the adult price,"],[40.76,43.13,"you’ve covered half the facts."],[44.54,46.36,"Which model would you pick?"],[47.45,50.76,"For the most correct\nanswers, this one wins."],[51.08,54.32,"It gets nearly four out of five right."],[54.71,58.14,"It also leads at finding the right pages."],[58.4,62.28,"Ask it to mark the exact spot,\nand the lead changes hands."],[62.61,64.98,"And a third model finds the largest share"],[65.02,67.67,"of the facts you need."],[68.15,71.12,"Now change the question."],[71.22,76.13,"On numerical questions, look at\nthe gap between these two models."],[76.38,81.17,"But what if the document\ndoesn’t contain the answer?"],[87.12,90.64,"Does it matter where the clues are?"],[90.89,95.21,"We accounted for differences\nin document length."],[95.42,99.95,"Accuracy stayed fairly steady\nfor the first few pages of evidence."],[100.21,102.52,"But when the evidence spanned many pages,"],[102.55,104.47,"or was spread far apart,"],[104.5,106.86,"accuracy tended to drop."],[107.45,110.17,"We tried three levels\nof help on four models."],[111.01,114.17,"First, show only the pages with evidence."],[115.16,117.77,"Then, mark the exact regions."],[119.02,121.85,"Finally, provide the facts in words."],[122.71,125.37,"Every model gained\nthe most in that last step."],[126.01,128.19,"The largest gain was 32 points."],[129.08,131.98,"What if all the evidence is there,"],[132.05,134.44,"but the answer is wrong?"],[135.02,137.96,"We reviewed 100 cases like that."],[138.86,142.01,"In 56, the mistake came in reasoning"],[142.05,145.24,"or in putting the pieces together."]]},"study":152,"anchors":{"metrics":15,"table":44,"experiment":107,"audit":129,"end":146},"revisions":{"DocScope-76s-CN":"3118acb862de","DocScope-76s-EN":"49c52f542cd6","DocScope-152s-CN":"2e412218cc3b","DocScope-152s-EN":"46fbc0679291"}}
const el=id=>document.getElementById(id)
const ui=(id,text)=>{el(id).textContent=text}
const u=new URL(location.href)
let cn=u.searchParams.has('lang')?u.searchParams.get('lang')==='zh':navigator.language.startsWith('zh')
// Keep previously shared chapter links useful without loading retired movies.
function resolveEdition(raw,time){
 const at=Number.isFinite(time)&&time>0 ? time : 0
 const study=data.study, pos=data.anchors
 if(raw===25)return [76,0,'example']
 if(raw===30)return [76,0,'']
 if(raw===120){
   if(at>=113)return [76,69,'']
   if(at>=97)return [study,pos.experiment,'']
   if(at>=79)return [76,0,'experiment']
   if(at>=60)return [study,pos.table,'']
   if(at>=41)return [76,0,'example']
   return [76,31,'']
 }
 if(raw===180){
   if(at>=166)return [study,pos.end,'']
   if(at>=127)return [study,pos.experiment+(at-127),'']
   if(at>=108)return [76,0,'example']
   if(at>=70)return [study,pos.table,'']
   if(at>=35)return [study,pos.metrics,'']
   return [study,0,'']
 }
 const film=data.cuts.find(v=>v.seconds===raw)
 const length=film?film.seconds:76
 return [length,at<length?at:0,'']
}
const rawEdition=Number(u.searchParams.get('cut'))
let [cut,startAt,section]=resolveEdition(rawEdition,Number(u.searchParams.get('t')))
const video=el('movie'), splash=el('splash'), menu=el('models')
const choices=Array.from(document.querySelectorAll('[data-choice]'))
const options=el('versions')
const t=(a,b)=>cn?a:b
const stamp=n=>String(Math.floor(n/60))+':'+String(n%60).padStart(2,'0')
let points=[], rows=[], nextTime=0, answer=null, copyTimeout=0, activeTrack=null
let wantCC=true,systemFullscreen=false,previousCue=''
const band=el('captionBar'),cc=el('cc')
const tracks=new Map()
const supportsCaptions=()=>!cn&&'VTTCue' in window
function renderCaption(){
 const line=activeTrack?.activeCues?.length ? activeTrack.activeCues[0].text.replace(/\s+/g,' '):''
 if(previousCue!==line){band.firstElementChild.textContent=line;previousCue=line}
}
function syncCaptions(){
 const usable=supportsCaptions()
 const external=systemFullscreen||document.fullscreenElement===video||document.webkitFullscreenElement===video||document.pictureInPictureElement===video
 cc.hidden=!usable
 cc.setAttribute('aria-pressed',String(wantCC))
 cc.setAttribute('aria-label',t('中文字幕','English captions'))
 cc.title=wantCC?t('隐藏中文字幕','Hide English captions'):t('显示中文字幕','Show English captions')
 band.hidden=!(splash.hidden&&usable&&wantCC&&!external)
 if(activeTrack){
  const mode=!usable||!wantCC?'disabled':external?'showing':'hidden'
  if(activeTrack.mode!==mode)activeTrack.mode=mode
 }
 renderCaption()
}
cc.onclick=()=>{wantCC=!wantCC;syncCaptions()}
for(const ev of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(ev,syncCaptions)
for(const ev of ['enterpictureinpicture','leavepictureinpicture'])video.addEventListener(ev,syncCaptions)
video.addEventListener('webkitbeginfullscreen',()=>{systemFullscreen=true;syncCaptions()})
video.addEventListener('webkitendfullscreen',()=>{systemFullscreen=false;syncCaptions()})
function updateUrl(at=0,focusFilm=false){
 const url=new URL(location.href)
 url.searchParams.set('lang',t('zh','en'))
 if(at>0&&at<cut)url.searchParams.set('t',String(at))
 else url.searchParams.delete('t')
 if(focusFilm)url.hash='film'
 if(cut===76)url.searchParams.delete('cut')
 else url.searchParams.set('cut',String(cut))
 try{history.replaceState(null,'',url)}catch(e){}
}
function active(){
 let n=0
 points.forEach((p,i)=>{if((nextTime||video.currentTime)>=p[0])n=i})
 rows.forEach((row,i)=>row.setAttribute('aria-current',i===n?'true':'false'))
}
function play(time){
 if(typeof time==='number'){
   if(video.readyState>0){video.currentTime=time;nextTime=0}
   else nextTime=time
 }
 splash.hidden=true
 video.controls=true
 video.play().catch(err=>{if(err.name!=='AbortError'){splash.hidden=false;video.controls=true;syncCaptions()}})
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
 const clue=answer===0
   ?t('8 号和 10 号是零件表里 9 号的上下两行。','The rows above and below 9 list parts 8 and 10. ')
   :answer===2?t('11 号和 12 号与滚轮之间还各隔着一组滚珠。','Look between the roller and parts 11 and 12. '):''
 box.append(strong,document.createTextNode(clue+t('零件表里，滚轮是 9 号。装配图上，滚轮两侧都标着 13。再查零件表，13 号是轴承滚珠（BEARING BALL）。','The parts list identifies the roller as part 9. In the diagram, the parts directly beside it are both marked 13. The list calls part 13 BEARING BALL.')))
}
let level=2
const stageButtons=Array.from(document.querySelectorAll('[data-stage]'))
function experiment(){
 const {gains,includesZero,answers}=data.experiment
 ui('expTag',t('逐步给提示   /   终稿图 6、图 23','Evidence study   /   Figs. 6 & 23'))
 ui('expTitle',t('圈出正确位置，AI 就能读对吗？','Does pointing to the right spot help?'))
 ui('expText',t('2016 年调整后的效率比率是多少？读完整份财报，GPT-5.4 答了 '+answers[0]+'，这一页上却没有这个数。切换提示，看看论文记录的三次回答。','What was the adjusted efficiency ratio for 2016? Given the full report, GPT-5.4 answered '+answers[0]+', a value missing from this page. Try each hint to see how its answer changed in the study.'))
 ui('ledgerSource',t('2016 年列 · PDF 第 40 页 · 简表，底色标出模型的选择','2016 column · PDF p. 40 · Simplified, with the model’s pick shaded'))
 ui('regularName',t('效率比率','Efficiency ratio'))
 ui('adjustedName',t('调整后效率比率（非 GAAP）','Adjusted ratio (non-GAAP)'))
 el('regular').classList.toggle('picked',level!==3)
 el('adjusted').classList.toggle('picked',level===3)
 el('conditions').setAttribute('aria-label',t('提供给模型的线索','Evidence given to the models'))
 const labels=t(['只给证据页','再圈出区域','再写出事实'],['Pages','+ Regions','+ Facts'])
 stageButtons.forEach((b,i)=>{
   b.textContent=labels[i]
   b.setAttribute('aria-pressed',String(i+1===level))
   b.onclick=()=>{level=i+1;experiment()}
 })
 el('trial').classList.toggle('correct',level===3)
 ui('trialValue',answers[level])
 ui('trialExplanation',t([
   '只给相关页面后，模型选了上一行未经调整的数字。',
   '即使标出区域，它还是选了上一行的 63.80%。',
   '用文字给出框里的信息后，它选对了调整后的比率。'
 ],[
   'With the evidence pages alone, it picked the unadjusted figure from the row above.',
   'Even with the region marked, it still read 63.80% from the row above.',
   'With the facts stated in words, it gave the correct adjusted ratio.'
 ])[level-1])
 ui('gainTitle',t('多道题汇总 · 四个模型的准确率增幅','Accuracy gains across questions'))
 ui('comparison',t([
   '只给证据页，相对于完整文档，单位为百分点',
   '再圈出区域，相对于只给证据页，单位为百分点',
   '再给出文字事实，相对于已有页面和区域，单位为百分点'
 ],[
   'Evidence pages versus full documents, in percentage points',
   'Marked regions versus pages alone, in percentage points',
   'Adding facts to pages and marked regions, in percentage points'
 ])[level-1])
 const gainList=el('gainList')
 if(!gainList.children.length){
  gains.forEach(row=>{
   const line=document.createElement('div')
   line.className='deltas'
   const name=document.createElement('span')
   name.textContent=row[0]
   const value=document.createElement('strong')
   const rail=document.createElement('div')
   const bar=document.createElement('i')
   rail.append(bar);line.append(name,value,rail)
   gainList.append(line)
  })
 }
 Array.from(gainList.children).forEach((line,i)=>{
   const v=gains[i][level]
   line.querySelector('strong').textContent='+'+v.toFixed(1)+(includesZero.some(([r,k])=>r===i&&k===level)?'†':'')
   line.querySelector('i').style.width=v/32*100+'%'
 })
 ui('gainLegend',level===3?t('四个模型在这一步的准确率增幅都最大。','All four models gained the most at this step.'):t('† 按文档进行配对自助法重采样，95% 置信区间包含 0。','† The paired 95% confidence interval includes zero, using a document-level bootstrap.'))
 ui('watchStudy',t('看研究片里的提示实验','Watch the experiment')+'   '+stamp(data.anchors.experiment)+'  ↗')
}
el('watchStudy').onclick=()=>{
 const start=data.anchors.experiment
 if(cut!==data.study){cut=data.study;loadFilm()}
 updateUrl(start,true)
 play(start)
 el('screen').scrollIntoView({block:'center'})
 video.focus({preventScroll:true})
}
function language(){
 document.documentElement.lang=t('zh-CN','en')
 document.title=t('DocScope · AI 答对了，证据呢？','DocScope · AI got it right. Can you verify it?')
 ui('language',t('English','中文'))
 ui('tryLink',t('试答一题','Try a question'));ui('resultLink',t('实验结果','Results'));ui('citeLink',t('引用','Cite'))
 ui('venue',t('NeurIPS 2026   /   评测与数据集','NeurIPS 2026   /   Evaluations & Datasets'))
 ui('title',t('长文档理解中的可验证推理评测','Benchmarking Verifiable Reasoning for Trustworthy Long-Document Understanding'))
 ui('paper',t('NeurIPS 论文 ↗','NeurIPS 2026 ↗'));ui('code',t('代码 ↗','Code ↗'));ui('dataset',t('数据集 ↗','Dataset ↗'))
 ui('tryLabel',t('试答一题   /   改编自终稿图 24','Try it   /   Adapted from Figure 24'))
 ui('question',t('滚轮旁边是什么？','What’s next to the roller?'))
 ui('task',t('先在零件表里查出滚轮（ROLLER）的编号，再到装配图里找到它。滚轮两侧紧挨着的零件各是几号？','Find the roller’s number in the parts list. Then locate it in the diagram. Which numbers label the parts on either side?'))
 ui('partsLabel',t('零件表  ·  PDF 第 40 页','Parts list  ·  PDF p. 40'));ui('drawingLabel',t('装配图  ·  PDF 第 39 页','Diagram  ·  PDF p. 39'))
 choices.forEach((btn,i)=>btn.textContent=[[8,10],[13,13],[12,11]][i].join(t(' 和 ',' and ')))
 el('parts').alt=t('零件表中，滚轮（ROLLER）的编号是 9。','The parts list gives ROLLER the number 9.')
 el('drawing').alt=t('装配图中，沿轴线看 9 号滚轮两侧，两组滚珠的引线都指向 13 号。','In the exploded diagram, the groups of balls immediately beside roller 9 are both labelled 13.')
 ui('reset',t('重新作答','Try again'));showAnswer()
 ui('table',t('终稿表 3   /   18 个通用模型','Table 3   /   18 general models'))
 el('heading').innerHTML=t('答对的题里，<br>有多少证据齐全？','How many correct answers had complete evidence?')
 ui('explain',t('DocScope 收录了 273 份文档中的 1,123 道题。要让人能核实答案，每条关键事实都要有对应的引用，同时指对页码、圈准区域。经核实的替代出处也算。18 个通用模型中，Gemini 3.1 Pro 答题准确率最高，GPT-5.4 在答对时给出完整证据的比例最高。','DocScope covers 1,123 questions from 273 documents. Each required fact needs a citation that gets both the page and the region right. Verified alternative sources count too. Among 18 general models, Gemini 3.1 Pro led on answer accuracy. GPT-5.4 most often supplied complete evidence when it was right.'))
 ui('compare',t('切换模型','Choose a model'));ui('accName',t('答题准确率','Answer accuracy'))
 ui('compName',t('答对时的证据链完整率','Complete evidence given a correct answer'))
 ui('note',t('上方统计全部测试题，包含文档中没有答案的题。下方只统计该模型答对的可回答测试题。','The top bar includes all test questions, even those with no answer in the document. The bottom bar uses only answerable test questions the selected model got right.'))
 ui('showTable',t('查看全部 18 个模型的成绩','Explore scores for all 18 models'))
 ui('denominators',t('点选模型名称可更新上方对比图。每列最高分已加粗。表 3 另列 5 个专用系统，只报告其答题准确率。页面、区域和事实指标用于可回答题。区域精确率统计有效页面上的预测框，区域召回率和事实覆盖率只统计至少有一页支持证据被引用的事实。各模型的有效样本量见终稿表 19。','Choose a model name to update the bars. Bold marks the highest value in each column. Table 3 also lists five specialised systems with accuracy only. Page, region and fact metrics cover answerable questions. Region precision counts boxes on correctly cited pages. Region recall and fact coverage consider facts with at least one valid supporting page cited. See Table 19 of the final paper for the counts.'))
 ui('citeTitle',t('引用论文','Cite the paper'))
 clearTimeout(copyTimeout);ui('copy',t('复制 BibTeX','Copy BibTeX'))
 ui('credit',t('实验数字和图号均取自 NeurIPS 2026 终稿。中英文旁白均为合成语音。星际航程为虚构示例，汽车手册题取自图 8。','Results and figure numbers follow the NeurIPS 2026 final paper. Both narrations are synthetic. The space journey is fictional. The car manual example comes from Figure 8.'))
 ui('creditsLink',t('素材说明','Credits'))
 buildTable()
 experiment()
}
function loadFilm(resume=false){
 const previous=resume && !video.paused && !video.ended
 nextTime=resume&&!video.ended?(video.currentTime||nextTime):0
 video.pause()
 const info=data.cuts.find(v=>v.seconds===cut)
 const base='media/DocScope-'+cut+'s-'+t('CN','EN')
 const screen=el('screen')
 screen.classList.toggle('study',cut===data.study)
 splash.classList.toggle('preview',nextTime>0&&!previous)
 screen.style.setProperty('--poster','url("'+base+'.jpg")')
 video.poster=base+'.jpg'
 video.controls=false
 const revision=data.revisions[base.split('/').pop()]
 const movieUrl=base+'.mp4'+(location.protocol==='file:'||!revision?'':'?v='+revision)
 video.src=movieUrl
 video.setAttribute('aria-label','DocScope · '+t(info.zh,info.en))
 if(activeTrack){activeTrack.oncuechange=null;activeTrack.mode='disabled'}
 activeTrack=null
 previousCue=band.firstElementChild.textContent=''
 video.load()
 splash.hidden=false
 syncCaptions()
 if(previous)play()
 el('download').href=movieUrl;el('sub').href=base+'.vtt'
 options.setAttribute('aria-label',t('选择影片','Choose a film'));options.setAttribute('role','group')
 video.preload=nextTime>0?'metadata':'none'
 const startText=nextTime>0?' '+stamp(Math.floor(nextTime)):''
 ui('action',t('播放','Play')+startText);splash.setAttribute('aria-label',t('播放影片','Play film')+startText)
 options.replaceChildren()
 data.cuts.forEach(v=>{
   const btn=document.createElement('button')
   btn.dataset.cut=String(v.seconds)
   btn.setAttribute('aria-pressed',v.seconds===cut?'true':'false')
   btn.textContent=t(v.zh,v.en)
   const length=document.createElement('span')
   length.className='length';length.textContent=stamp(v.seconds);btn.append(length)
   btn.onclick=()=>{if(v.seconds!==cut){cut=v.seconds;loadFilm();updateUrl();options.querySelector('[aria-pressed=true]').focus({preventScroll:true})}}
   options.append(btn)
 })
 el('download').innerHTML='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 1v12m-5-5 5 5 5-5M2 13v5h16v-5"/></svg>'+t('视频','MP4')
 ui('sub',t('字幕','VTT'))
 points=info.chapters
 const nav=el('chapters');nav.classList.toggle('study',cut===data.study);nav.setAttribute('aria-label',t('跳到章节','Chapters'));nav.replaceChildren()
 rows=points.map(([a,b,c])=>{const btn=document.createElement('button');btn.className='cue'
   const tm=document.createElement('time');tm.textContent=stamp(a)
   btn.append(tm,t(b,c))
   btn.onclick=()=>{updateUrl(a,true);play(a);if(screen.getBoundingClientRect().top<0)screen.scrollIntoView({block:'center'})}
   nav.append(btn);return btn})
 active()
}
video.addEventListener('loadedmetadata',()=>{
 if(nextTime>0){video.currentTime=Math.min(video.duration-.05,nextTime);nextTime=0}
 for(const track of Array.from(video.textTracks))track.mode='disabled'
 if(supportsCaptions()){
    const locale=t('zh-Hans','en')
    activeTrack=tracks.get(locale)
    if(!activeTrack||!Array.from(video.textTracks).includes(activeTrack)){
      activeTrack=video.addTextTrack('subtitles',t('简体中文','English'),locale)
      tracks.set(locale,activeTrack)
    }
    activeTrack.mode='hidden'
    Array.from(activeTrack.cues||[]).forEach(q=>activeTrack.removeCue(q))
    const cues=data.captions[String(cut)]
    for(const [start,end,text] of cues)activeTrack.addCue(new VTTCue(start,end,text))
    activeTrack.oncuechange=renderCaption
 }
 active()
 syncCaptions()
})
video.addEventListener('timeupdate',()=>{active();renderCaption()})
video.addEventListener('ended',()=>{
 video.controls=false;splash.hidden=false;syncCaptions()
 ui('action',t('重播','Replay'));splash.setAttribute('aria-label',t('重新播放影片','Replay film'))
 updateUrl()
})
video.addEventListener('play',()=>{splash.classList.remove('preview');video.controls=true;splash.hidden=true;syncCaptions()})
splash.onclick=()=>play(video.ended?0:undefined)
el('language').onclick=()=>{
 const at=video.ended?0:Math.floor(nextTime||video.currentTime||0)
 cn=!cn;language();loadFilm(true);updateUrl(at)
}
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
nextTime=startAt
language();loadFilm(nextTime>0)
if(u.searchParams.has('cut')&&rawEdition!==cut){
 updateUrl(startAt)
 if(section){
   const dest=new URL(location.href)
   dest.hash=section
   try{history.replaceState(null,'',dest)}catch(e){}
   requestAnimationFrame(()=>el(section)?.scrollIntoView({block:'start',behavior:'instant'}))
 }
}
