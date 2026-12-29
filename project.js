'use strict'
const data={"cuts":[{"seconds":76,"zh":"主片","en":"Film","chapters":[[0,"3.1 光年怎么算的？","Where did 3.1 come from?"],[19,"拿掉一处引用","Remove a citation"],[31,"一起数接地点","Count the ground points"],[49,"18 个模型的成绩","Testing 18 models"]]},{"seconds":30,"zh":"竖屏","en":"Teaser","chapters":[[0,"星际航程","The flight"],[5,"两段距离","Two sources"],[11,"少一处引用","A missing citation"],[17,"证据给全了吗？","The evidence test"]]},{"seconds":120,"zh":"案例","en":"Cases","chapters":[[0,"数一数接地点","Count ground points"],[41,"9 号滚轮的两侧","Beside roller 9"],[60,"排名为什么变了？","Why rankings change"],[79,"财报里相邻的两行","One row apart"]]},{"seconds":180,"zh":"研究","en":"Study","chapters":[[0,"相差一行的数字","The wrong row"],[35,"怎么标注证据？","Marking evidence"],[70,"18 个模型的成绩","18 models compared"],[127,"逐步给提示","Three levels of help"]]},{"seconds":25,"zh":"挑战","en":"Quiz","chapters":[[0,"9 号的两边","Find part 9"],[3,"你选哪一组？","Take a guess"],[8,"模型的选择","The model’s pick"],[15,"三维拆解","See it in 3D"]]}],"models":[{"model":"Gemini 3.1 Pro","accuracy":79.6,"complete":16.9,"page":91.3,"region":44.8,"fact":69.0},{"model":"Gemini 3.1 Flash Lite","accuracy":68.6,"complete":21.5,"page":87.3,"region":44.8,"fact":71.1},{"model":"Claude Opus 4.7","accuracy":76.8,"complete":26.4,"page":89.9,"region":63.9,"fact":77.8},{"model":"Claude Sonnet 4.6","accuracy":71.2,"complete":27.5,"page":88.1,"region":67.6,"fact":72.2},{"model":"GPT-5.4","accuracy":63.1,"complete":38.3,"page":83.8,"region":77.4,"fact":60.1},{"model":"Qwen3.6 Plus","accuracy":66.9,"complete":15.1,"page":82.3,"region":54.5,"fact":67.1},{"model":"Intern-S1-Pro","accuracy":35.0,"complete":1.7,"page":14.9,"region":28.1,"fact":39.6},{"model":"Qwen3.5-397B-A17B","accuracy":64.3,"complete":10.2,"page":77.7,"region":47.5,"fact":59.2},{"model":"Qwen3.5-122B-A10B","accuracy":63.8,"complete":2.8,"page":55.0,"region":45.1,"fact":53.2},{"model":"Qwen3.5-27B","accuracy":66.8,"complete":10.9,"page":85.1,"region":49.8,"fact":61.8},{"model":"Qwen3-VL-235B-A22B","accuracy":52.0,"complete":11.0,"page":74.2,"region":45.1,"fact":59.2},{"model":"Qwen3-VL-32B","accuracy":52.5,"complete":6.2,"page":70.3,"region":39.2,"fact":49.1},{"model":"Qwen3-VL-30B-A3B","accuracy":33.9,"complete":6.6,"page":51.2,"region":41.2,"fact":28.6},{"model":"Qwen3-VL-8B","accuracy":34.3,"complete":0.5,"page":39.1,"region":35.5,"fact":52.5},{"model":"Gemma-4-31B","accuracy":59.8,"complete":10.6,"page":81.5,"region":39.0,"fact":73.9},{"model":"Gemma-4-26B-A4B","accuracy":34.2,"complete":0.0,"page":60.5,"region":2.9,"fact":53.7},{"model":"Ministral3-14B","accuracy":41.0,"complete":2.9,"page":65.3,"region":26.2,"fact":41.1},{"model":"Ministral3-8B","accuracy":36.1,"complete":2.4,"page":59.8,"region":26.0,"fact":45.0}],"experiment":{"gains":[["Claude Sonnet 4.6",4.4,3.1,14.0],["GPT-5.4",2.5,0.6,20.1],["Qwen3-VL-235B-A22B",11.5,2.8,22.9],["Ministral3-8B",9.6,0.6,32.0]],"includesZero":[[1,1],[1,2],[3,2]],"answers":["63.0%","63.80","63.80%","63.92%"]},"captions":{"76":[[0.21,4.63,"How far is it from planet A to C,\nif we stop at B?"],[4.81,7.96,"An AI says, “3.1 light-years.”"],[8.05,9.13,"That’s right."],[9.19,11.63,"But where did that number come from?"],[11.92,15.99,"A table on page two gives us\nthe first light-year."],[16.42,19.5,"On page five, a chart adds another 2.1."],[19.61,22.1,"Now take away that second citation."],[22.24,24.58,"The answer is still right."],[24.65,28.3,"But you can only verify\nthe first leg of the trip."],[28.44,31.14,"That’s the gap DocScope measures."],[31.34,34.56,"Try a real question from a car manual."],[34.73,38.81,"How many ground points are at\nthe bottom of this wiring diagram?"],[39.04,40.6,"Find the page."],[40.72,42.61,"Zoom in on the symbols."],[42.94,45.42,"One. Two. Three."],[45.46,48.19,"Now you can check the answer yourself."],[48.69,52.51,"DocScope spans 1,123 questions"],[52.54,55.64,"across 273 documents."],[55.96,58.04,"For each of 18 models,"],[58.09,62.0,"we looked at the answerable\ntest questions it got right."],[62.16,65.17,"The highest share\nwith a complete evidence chain?"],[65.29,68.75,"Just 38.3 percent."],[68.95,71.42,"A correct answer is a start."],[71.53,73.95,"Ask for the evidence."]],"30":[[0.05,2.62,"An AI gives the right answer."],[2.69,5.46,"But what if one citation is missing?"],[5.69,8.03,"One light-year on page two."],[8.08,10.6,"Two point one on page five."],[10.75,14.16,"Without that chart,\ncan you check the total?"],[14.44,17.42,"DocScope tested eighteen models."],[17.51,21.24,"Even on answerable questions\nthey got right,"],[21.39,24.03,"the best rate for complete\nevidence chains"],[24.06,26.9,"was just 38.3 percent."],[27.01,29.06,"Ask for the evidence."]],"120":[[0.095,3.315,"Try a real question from a car manual."],[3.485,7.565,"How many ground points are at\nthe bottom of this wiring diagram?"],[7.795,9.355,"Find the page."],[9.475,11.365,"Zoom in on the symbols."],[11.695,14.175,"One. Two. Three."],[14.215,16.945,"Now you can check the answer yourself."],[17.445,21.265,"DocScope spans 1,123 questions"],[21.295,24.395,"across 273 documents."],[24.92,27.92,"Now imagine I just wrote down “three”"],[27.97,29.28,"and closed the book."],[30.16,31.68,"How would you check my work?"],[32.05,34.61,"You’d need the page, the diagram,"],[34.76,37.4,"and each symbol I counted."],[37.71,40.61,"We check all three, and the answer."],[41.32,44.62,"Here’s a trickier one. Find roller 9."],[44.78,47.14,"What’s on either side of it?"],[47.72,51.77,"Check the list and you might say 8 and 10."],[52.25,54.42,"Now look at the drawing."],[54.68,56.96,"Both sides say 13."],[57.2,59.5,"Those are bearing balls."],[60.12,62.55,"We tested 18 models."],[62.78,65.86,"One got nearly 80% right."],[66.1,68.84,"Now take the answerable questions"],[68.87,70.95,"each model got right."],[71.22,74.06,"Who gave complete evidence most often?"],[74.32,75.91,"A different model,"],[75.94,78.86,"at just 38.3%."],[79.48,81.55,"Two numbers, one row apart."],[82.59,85.1,"We asked for the adjusted ratio."],[85.91,88.73,"We even pointed the model\nto the right region."],[89.79,91.66,"It still read the row above."],[93.06,96.29,"One line down, there’s\nthe number we wanted."],[97.51,100.69,"So we went one step\nfurther with four models."],[101.66,105.44,"We gave them the facts\ninside the boxes, in words."],[106.47,108.54,"Accuracy jumped"],[108.84,112.13,"by 14 to 32 percentage points."],[113.12,115.67,"A correct answer is a start."],[115.72,118.58,"Ask for the evidence."]],"180":[[0.42,2.73,"Two numbers, one row apart."],[3.22,6.03,"Which one would you take\nfrom this annual report?"],[7.81,10.19,"We asked for the adjusted figure."],[11.9,14.14,"Even with the right area marked,"],[15.23,17.95,"the model still gave\nus the number above it."],[19.2,21.88,"That’s one question in DocScope."],[21.92,24.13,"We collected over a thousand,"],[24.16,26.65,"across 273 documents."],[27.03,30.59,"More than half need\nevidence from several pages."],[30.91,34.43,"For 78, the document has no answer."],[35.51,38.71,"People marked the facts\nneeded for each answer"],[38.82,42.22,"and the exact places on\nthe page that support them."],[43.22,46.99,"If another part of the document\nsupports the same fact,"],[47.04,48.78,"we can count that too,"],[48.84,52.0,"once that alternative has been verified."],[54.26,57.61,"To count as complete, every required fact"],[57.65,60.91,"needs a citation with\nthe right page and region."],[61.63,65.3,"Leave out just one link\nand the answer can still be right."],[65.36,69.43,"But a reader can no\nlonger verify every step."],[70.12,72.55,"We tested 18 models."],[72.78,75.86,"One got nearly 80% right."],[76.1,78.84,"Now take the answerable questions"],[78.87,80.95,"each model got right."],[81.22,84.06,"Who gave complete evidence most often?"],[84.32,85.91,"A different model,"],[85.94,88.86,"at just 38.3%."],[89.23,92.36,"We scored regions and facts\non correctly cited pages."],[93.35,96.78,"One model led at finding the right pages."],[97.69,101.31,"Another was best at\nmarking the right regions."],[102.14,104.83,"A third covered the most facts."],[104.98,106.95,"Three different leaders."],[108.27,111.25,"Look at the two parts beside roller 9."],[111.85,115.55,"The model chose 8 and 10,\nits neighbours in the list."],[116.11,118.6,"But the question was about the drawing."],[119.1,122.05,"On the drawing, both sides are 13."],[122.67,125.78,"Even the right boxes\ndidn’t fix this mistake."],[127.45,130.17,"We tried three levels\nof help on four models."],[131.01,134.17,"First, show only the pages with evidence."],[135.16,137.77,"Then, mark the exact regions."],[139.02,141.85,"Finally, provide the facts in words."],[142.71,145.37,"Every model gained\nthe most in that last step."],[146.01,148.19,"The largest gain was 32 points."],[149.08,151.98,"What if all the evidence is there,"],[152.05,154.44,"but the answer is wrong?"],[155.02,157.96,"We reviewed 100 cases like that."],[158.86,162.01,"In 56, the mistake came in reasoning"],[162.05,165.24,"or in putting the pieces together."]],"25":[[0.11,3.03,"Look at the two parts beside roller 9."],[7.96,9.72,"The model chose 8 and 10,"],[9.78,11.68,"its neighbours in the list."],[12.03,14.38,"But the question was about the drawing."],[14.74,17.54,"On the drawing, both sides are 13."],[17.68,19.93,"Those are bearing balls."],[21.27,23.91,"Ask for the evidence."]]},"quizZh":[[0.37,2.63,"9 号零件的两边是什么？"],[7.98,9.64,"模型看了零件表"],[9.68,11.67,"选了前后的 8 号和 10 号"],[12.05,14.37,"可题目问的是图里的位置"],[14.78,17.56,"在图上，两边都是 13 号"],[20.78,23.8,"再问一句，证据在哪儿？"]],"revisions":{"DocScope-76s-CN":"883f7a095ce6","DocScope-76s-EN":"49c52f542cd6","DocScope-30s-CN":"b6574b88b941","DocScope-30s-EN":"d1939f247d09","DocScope-120s-CN":"eb1bc0dbcf96","DocScope-120s-EN":"3ebee16b0cc7","DocScope-180s-CN":"d17e47ae6d15","DocScope-180s-EN":"b1676c8e0038","DocScope-25s-CN":"0f932d7fa8bb","DocScope-25s-EN":"55583674d3a1"}}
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
let points=[], rows=[], nextTime=0, answer=null, copyTimeout=0, activeTrack=null
let wantCC=true,systemFullscreen=false,previousCue=''
const band=el('captionBar'),cc=el('cc')
const tracks=new Map()
const supportsCaptions=()=>(!cn||cut===25)&&'VTTCue' in window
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
 el('reset').hidden=el('seeQuiz').hidden=answer===null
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
 ui('watchStudy',t('跳到研究片的实验段落   2:07  ↗','Watch the experiment   2:07  ↗'))
}
el('watchStudy').onclick=()=>{
 if(cut!==180){cut=180;loadFilm()}
 updateUrl(127,true)
 play(127)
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
 ui('reset',t('重新作答','Try again'));ui('seeQuiz',t('看 25 秒拆解 ↗','Watch the 25s reveal ↗'));showAnswer()
 ui('table',t('终稿表 3   /   18 个通用模型','Table 3   /   18 general models'))
 el('heading').innerHTML=t('答对的题里，<br>有多少证据齐全？','How many correct answers had complete evidence?')
 ui('explain',t('DocScope 收录了 273 份文档中的 1,123 道题。要让人能核实答案，每条关键事实都要有对应的引用，同时指对页码、圈准区域。经核实的替代出处也算。18 个通用模型中，Gemini 3.1 Pro 答题准确率最高，GPT-5.4 在答对时给出完整证据的比例最高。','DocScope covers 1,123 questions from 273 documents. Each required fact needs a citation that gets both the page and the region right. Verified alternative sources count too. Among 18 general models, Gemini 3.1 Pro led on answer accuracy. GPT-5.4 most often supplied complete evidence when it was right.'))
 ui('compare',t('切换模型','Choose a model'));ui('accName',t('答题准确率','Answer accuracy'))
 ui('compName',t('答对时的证据链完整率','Complete evidence given a correct answer'))
 ui('note',t('上方统计全部 729 道测试题。下方只统计该模型答对的可回答测试题。','The top bar uses all 729 test questions. The bottom bar uses only answerable test questions the selected model got right.'))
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
 screen.classList.toggle('vertical',cut===30||cut===25)
 screen.classList.toggle('challenge',cut===25)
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
 const nav=el('chapters');nav.setAttribute('aria-label',t('跳到章节','Chapters'));nav.replaceChildren()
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
    const cues=cn?data.quizZh:data.captions[String(cut)]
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
video.addEventListener('play',()=>{video.controls=true;splash.hidden=true;syncCaptions()})
splash.onclick=()=>play(video.ended?0:undefined)
el('language').onclick=()=>{
 const at=Number(new URL(location.href).searchParams.get('t'))
 cn=!cn;language();loadFilm(true);updateUrl(at)
}
choices.forEach((btn,i)=>{btn.onclick=()=>{answer=i;showAnswer()}})
el('reset').onclick=()=>{answer=null;showAnswer();choices[0].focus()}
el('seeQuiz').onclick=()=>{
 if(cut!==25){cut=25;loadFilm()}
 updateUrl(0,true)
 play(0)
 el('screen').scrollIntoView({block:'center'})
 video.focus({preventScroll:true})
}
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
const startAt=Number(u.searchParams.get('t'))
if(startAt>0 && startAt<cut)nextTime=startAt
language();loadFilm(nextTime>0)
