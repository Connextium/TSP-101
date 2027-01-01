const chapters=[
['tokenization','Tokenization Mechanisms & Representation','Which record establishes a holder’s claim when a token changes hands?',5],
['rwa','Real-World Assets & Securities','Who holds the underlying asset, and who receives its income?',3],
['money','Funding & Settlement Instruments','When can a seller redeem the payment and use the proceeds?',2],
['capital','Token & Capital Flow Architecture','Follow investor funds from the first commitment to the final distribution.',3],
['liquidity','Liquidity & FX Market Structures','How do spreads, exchange rates and market hours affect the cost of a trade?',2],
['settlement','Settlement, Finality & Synchronization','What evidence shows that both parties have fulfilled their obligations?',2],
['dlt','DLT & Ledger Coordination','How can separate ledgers agree on the same transfer of value?',2],
['controls','Institutional Controls & Resilience','Who can move an asset, and how can an auditor verify the full position?',2],
['governance','Governance & Autonomous Financial Operations','How far can a financial agent act under a signed mandate?',3]]
const domains=['Instruments & Assets','Capital & Markets','Infrastructure & Assurance'],num=n=>String(n).padStart(2,'0'),base='/reports/tokenization/',brief=base+'eu-token-framework-brief/',cases=base+'rights-lifecycle-eu-framework/'
const pages=[['/reports/tokenization/eu-token-framework-brief/',`<h1>TSP 101</h1><div class="lead">Tokenization Structure<br>Programme 101%</div><p style="margin-top:18px">Independent research on tokenization and financial structures.</p><p class="push">Trace a token from the right it represents to the asset that backs it, the markets it moves through and the records that prove settlement.</p><div class="meta">TSP 101 &nbsp; / &nbsp; Research Edition 02 <b>↗</b></div>`],...chapters.map(([slug,title,q,n],i)=>['/research/'+slug+'/',`<canvas class="art" width="704" height="692"></canvas><h2>${title}</h2><p>${q}</p><div class="push"></div><div class="meta">Chapter ${num(i+1)} &nbsp; / &nbsp; ${n} reports <b>↗</b></div>`]),['/reports/',`<h2>Reports</h2>${domains.map((d,i)=>'<div class="entry"><small>0'+(i*3+1)+' – 0'+(i*3+3)+'</small>'+d+'</div>').join('')}<div class="push"></div><div class="meta">All 24 reports & references <b>↗</b></div>`]]
const sheets=pages.map(([url,html],i)=>{const el=document.createElement('a');el.href=url;el.className='sheet';el.innerHTML=html;el.onclick=e=>{if(dragged||i!==target||Math.abs(position-stop(i))>.55&&i!==0){e.preventDefault();if(!dragged)go(i)}};el.onfocus=()=>{if(el.matches(':focus-visible'))go(i)};book.append(el);return el})
sheets[10].classList.toggle('dark',true)
sheets[0].querySelector('h1').style.fontSize='70px'
const shadows=sheets.map(()=>{let s=document.createElement('div');s.className='shadow';book.prepend(s);return s})
const captions=['Rights mapping','Asset backing','Funding paths','Capital circulation','FX liquidity surface','Paired settlement','Ledger alignment','Control boundaries','Delegated authority']
const drawings=Array.from(document.querySelectorAll('canvas'),(c,i)=>{
 const g=c.getContext('2d'),{sin,cos,PI}=Math
 c.setAttribute('aria-label',captions[i]);c.setAttribute('role','img')
 const dark=[2,5,7].includes(i),blue=[0,3,4,6].includes(i)
 c.parentElement.classList.toggle('dark',dark)
 const paper=dark?'#101010':'#F7F7F7',ink=dark?'#FFFFFF':'#171717',accent=blue?'#1763B2':ink
 function draw(progress){
 const p=progress*progress*(3-2*progress),wave=sin(PI*p),delay=(n)=>Math.max(0,Math.min(1,(p-n)/(1-n)))
 g.setTransform(2,0,0,2,0,0)
 g.globalAlpha=1
 g.fillStyle=paper;g.fillRect(0,0,352,346)
 g.translate(176,173);g.lineJoin='round'
 function line(points,alpha=.65,width=1,dash=[]){
  g.beginPath();g.setLineDash(dash);g.strokeStyle=ink;g.globalAlpha=alpha;g.lineWidth=width
  points.forEach(([x,y])=>g.lineTo(x,y));g.stroke();g.globalAlpha=1
 }
 function curve(f,a,w){line(Array.from({length:101},(_,k)=>f(k/100)),a,w)}
 function dot([x,y],r=3,open=false,color=ink){
  g.setLineDash([]);g.beginPath();g.arc(x,y,r,0,2*PI);g.fillStyle=open?paper:color;g.fill()
  g.strokeStyle=color;g.lineWidth=1;g.stroke()
 }
 function plane(x,y,r,a=.7){
  line([[x-r,y],[x,y-r*.48],[x+r,y],[x,y+r*.48],[x-r,y]],a)
 }
 function guide(a,b){line([a,b],.38,.85,[3,4])}
 function cross(x,y){line([[x-4,y],[x+4,y]],.6);line([[x,y-4],[x,y+4]],.6)}
 switch(i){
 case 0: // One registered claim mapped to distinct fractional interests
  for(let j=0;j<12;j++){
   let k=j-5.5,p=[-115,k*7+40],q=[113,k*(10+7*delay(j*.03))-23]
   curve(t=>[p[0]+228*t,p[1]+(q[1]-p[1])*(3*t*t-2*t*t*t)],.32+j*.046,1.1)
   dot(q,2.5,j%3!==0,j===3?accent:ink)
  }
  line([[-115,-58],[-115,97]],.8);dot([-115,40],5)
  guide([-115,-58],[113,-117]);cross(-115,-58);break
 case 1: // Three layers of custody and ownership
  const gap=40+24*p;for(const y of [gap,0,-gap]){
   plane(0,y,110)
   for(let j=-4;j<=4;j++){let x=j*11;line([[x-55,y-26.4-x*.48],[x+55,y+26.4-x*.48]],.25,.8)}
  }
  for(const [x,y] of [[-110,0],[0,52.8],[110,0],[0,-52.8]]){guide([x,y-gap],[x,y+gap]);dot([x,y-gap],2.6,true)}
  dot([0,gap]);dot([0,-gap]);guide([0,-gap],[0,gap]);break
 case 2: // Sources of funding converge on a single settlement rail
  for(let j=0;j<9;j++){
   let y=(j-4)*23
   line([[-120,y],[-88+Math.abs(y)*.45,y],[26,y*.15],[66,y*.15],[120,-52+y*.15]],.35+j*.055,1.1)
   dot([-120,y],2.6,j%4!==0)
   if(j%4===0&&wave>.001){
    const x=-120+240*p,b=-88+Math.abs(y)*.45
    dot([x,x<b?y:x<26?y*(1-.85*(x-b)/(26-b)):y*.15-Math.max(0,x-66)*52/54],2.7*wave)
   }
  }
  guide([66,-103],[66,94]);cross(66,-103);dot([66,0],4);break
 case 3: // Outbound capital and returning proceeds
  for(let j=0;j<13;j++){
   let a=PI*(j/12-.5)
   curve(t=>[115*cos(2*PI*t),67*sin(4*PI*t)+29*sin(a+2*PI*t)],.35+.4*j/12,.95)
  }
  dot([115*cos(2*PI*p),67*sin(4*PI*p)+29*sin(2*PI*p)],3+wave,false,accent);for(let x of [-115,0,115]){guide([x,-105],[x,105]);dot([x,0],3.5,x!==0)}break
 case 4: // Liquidity by price and time
  function surface(u,v){return [88*u+43*v,38*v-37*u-57*sin(2.7*u+1.65*v+.43*wave)*cos(1.2*v)]}
  for(let k=-9;k<=9;k++)curve(t=>surface(2*t-1,k/9),.65,1)
  for(let k=-7;k<=7;k++)curve(t=>surface(k/7,2*t-1),.26,.8)
  dot(surface(2*p-1,0),3.4,false,accent);for(let u of [-1,1])for(let v of [-1,1])dot(surface(u,v),2.5,true)
  break
 case 5: // Two legs of a delivery-versus-payment transaction
  for(let d of [-1,1])for(let j=0;j<7;j++){
   let y=d*(46+8*j)
   line([[-119,y],[-Math.abs(y),y],[0,0],[Math.abs(y),-y],[119,-y]],.38+.07*j,1)
  }
  guide([0,-110],[0,110]);dot([0,0],5+2*wave,true);dot([0,0],1.6)
  const dx=119*(1-p)
  if(dx>3)for(const d of [-1,1])dot([dx*d,Math.min(dx,70)*d],3)
  for(let d of [-1,1]){dot([-119,d*46]);dot([119,d*46],3,true)}break
 case 6: // Matching records across asynchronous ledgers
  for(let j=0;j<4;j++){
   let x=j*60-90
   line([[x,-97],[x,97]],.52)
   for(let k=-3;k<=3;k++){
    let record=[x,k*26+11*sin(j*3+k)*(k===0?1-p:1)]
    if(j<3)line([record,[x+60,k*26+11*sin(j*3+3+k)*(k===0?1-p:1)]],k===0?.95:.32,k===0?1.5:1)
    dot(record,3.2,k!==0,k===0?accent:ink)
   }
  }break
 case 7: // Nested limits and an authorization checkpoint
  for(let j=0;j<10;j++){
   let r=115-j*9+6*(1-delay(.055*j)),x=2*j
   line([[x+r,0],[x,-r],[x-r,0],[x,r],[x+r,0]],.3+j*.055,1)
  }
  guide([-130,62],[130,-62]);dot([-130+62*p,62-30*p],3,true);dot([18,-8.6],4);dot([78,-37],3,true);break
 case 8: // Branching mandates and reporting lines
  function branch(x,y,span,level){
   if(level<4)for(let s of [-1,1]){
    let b=x+s*span*(.72+.28*delay(level*.17))
    line([[x,y],[b,y+49]],.85-level*.13,1.1)
    branch(b,y+49,span/2,level+1)
   }
   dot([x,y],4.6-level*.65,level%2===1)
  }
  for(let j=0;j<5;j++)guide([-125,j*49-98],[125,j*49-98])
  branch(0,-98,63,0);break
 }
 g.fillStyle=dark?'#DEDEDE':'#525252';g.font='11px monospace'
 g.fillText('FIG. '+num(i+1),-160,-146)
 g.textAlign='right';g.fillText(captions[i],160,154)
 }
 draw(1)
 return draw
})
let target=0,dragged=false,position=0
const narrow=()=>document.documentElement.clientWidth<760&&innerHeight>innerWidth,reduce=matchMedia("(prefers-reduced-motion: reduce)")
let active=0,animation=0
function animateChapter(index){
 if(index===active)return
 cancelAnimationFrame(animation)
 drawings[active-1]?.(1)
 active=index
 const draw=drawings[index-1]
 if(!draw||reduce.matches)return
 let start
 function update(now){
  if(reduce.matches){draw(1);return}
  start??=now
  const t=clamp((now-start)/1450)
  draw(t)
  if(t<1)animation=requestAnimationFrame(update)
 }
 animation=requestAnimationFrame(update)
}
// The first interval opens the compact fan. Further intervals move the spread.
const main=document.querySelector('main'),nav=document.querySelector('nav'),hint=document.querySelector('.hint')
const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n))
const smooth=t=>clamp(t)**2*(3-2*clamp(t))
const mix=(a,b,t)=>a+(b-a)*t
const stop=i=>i===0?0:i+1
const chapter=x=>clamp(Math.round(x-1),0,10)
let mobile,w,h,step,frame=0,last=0,goal=0,gesture=null,program=null,saveTimer
const fromHash=()=>clamp(Number(location.hash.match(/^#fold-(\d+)$/)?.[1])||0,0,10)
if('scrollRestoration' in history)history.scrollRestoration='manual'
function resize(){
 mobile=narrow();w=document.documentElement.clientWidth;h=innerHeight
 step=Math.max(270,Math.round(h*(mobile ? .83 : .65)))
 document.body.style.height=(h+step*11)+'px'
 w=document.documentElement.clientWidth
 window.scrollTo(0,Math.round(goal*step))
 render();updateLabels()
}
function updateLabels(){
 count.innerHTML='<strong>'+num(target+1)+'</strong> / 11'
 prev.disabled=target===0&&goal<.02;next.disabled=target===10&&goal>10.98
 label.textContent=target===0?'Research edition':target===10?'Reports':mobile?'Ch. '+num(target):domains[Math.floor((target-1)/3)]
 label.href=pages[target][0]
 hint.textContent=target===10?'Back to cover':mobile?'Swipe to unfold':'Scroll to unfold'
}
function render(){
 const open=smooth(position),focus=Math.max(0,position-1),close=smooth((position-10.2)/.8)
 const axes=[0],edges=[],points=[],depth=[]
 const scale=mobile?Math.min(w*.954/400,h*.648/554):Math.min(h*.68/640,w*.81/1120)
 for(let i=0;i<=11;i++){
  let dist=Math.abs(i-focus-.5),peak=i%2?-1:1
  let bend=smooth((dist-.48)/(mobile?1.48:2.12))
  let edge=mobile?mix(368+32*peak,400-(peak<0?64:0)*bend,open):mix(610+peak*(i<2?16:50),610+peak*58*bend,open)
  edges.push(scale*edge)
  if(i===11)break
  let d=Math.abs(i-focus)
  let unfold=1-smooth((d-.27)/(mobile?1.32:2.17))
  let compact=mobile?[424,26,32,72,42,56,40,47,37,38,36][i]:i===0?365:i===10?146:i%2?54:84
  let expanded=mobile?mix(58,554,unfold):mix(i%2?82:117,444,unfold)
  axes.push(axes[i]+scale*mix(compact,expanded,open))
  depth.push(1-mix(i===0?.75:0,unfold,open))
 }
 // Interpolate between adjacent hinge midpoints with no discontinuity at whole pages.
 let k=Math.floor(focus),fraction=focus-k
 let center=mix((axes[k]+axes[k+1])/2,(axes[k+1]+(axes[k+2]??axes[k+1]))/2,fraction)
 const origin=mobile?mix(h*.078-h/2,-center,open):mix(-axes[11]/2,-center,open)
 for(let i=0;i<=11;i++)points.push((1+110*axes[i]/axes[11])+','+(15+(i%2?-1:1)*(1+9*smooth((Math.abs(i-focus-.5)-.48)/1.7)*open+8*(1-open))))
 zig.setAttribute('points',points.join(' '))
 sheets.forEach((el,i)=>{
  const offset=origin+axes[i]+(i<10?close*(axes[10]-axes[i]):0),size=axes[i+1]-axes[i],a=edges[i],b=edges[i+1],g=a/b,limit=(mobile?h:w)/2+35
  const shadow=shadows[i],visible=(i===10||close<1)&&offset<limit&&offset+size>-limit
  if(!visible){el.style.visibility=shadow.style.visibility='hidden';return}
  el.style.visibility='visible'
  el.style.opacity=i<10&&close>0?String(1-smooth(close)):'1'
  const m=mobile?[a/400,0,0,0,0,(size+.45)*g/640,0,(g-1)/640,0,0,1,0,-a/2,0,0,1]:[(size+.45)*g/400,0,0,(g-1)/400,0,a/640,0,0,0,0,1,0,0,-a/2,0,1]
  el.style.transform=(mobile?'translateY(':'translateX(')+offset+'px) matrix3d('+m+')'
  el.style.setProperty('--shade',depth[i].toFixed(3))
  shadow.style.visibility=mobile?'hidden':'visible'
  shadow.style.opacity=i===10?'1':String(1-close)
  if(!mobile)shadow.style.transform='translate('+offset+'px,'+(a/2-8)+'px) skewY('+Math.atan2((b-a)/2,size)+'rad) scaleX('+size/300+')'
 })
}
function refresh(){
 clearTimeout(saveTimer)
 saveTimer=setTimeout(()=>{
  if(frame||gesture){refresh();return}
  const hash=target?'#fold-'+target:''
  if(hash!==location.hash)history.replaceState(null,'',location.pathname+location.search+hash)
 },180)
}
function tick(now){
 frame=0
 const dt=last?clamp(now-last,1,64):16
 last=now
 // Time-based easing keeps the same duration on 60 Hz and 120 Hz screens.
 const delta=goal-position
 const tau=program!==null?105:gesture?26:64
 position+=delta*(1-Math.exp(-dt/tau))
 if(Math.abs(goal-position)<.0015||reduce.matches)position=goal
 const current=chapter(position)
 if(target!==current){target=current;updateLabels()}
 if(Math.abs(goal-position)<.55&&chapter(goal)===target)animateChapter(target)
 else if(Math.abs(active-target)>1)animateChapter(0)
 render()
 if(position!==goal)frame=requestAnimationFrame(tick)
 else{last=0;program=null;updateLabels()}
}
function seek(x){
 goal=clamp(x,0,11)
 if(!frame)frame=requestAnimationFrame(tick)
 refresh()
}
function go(n){
 const i=clamp(n,0,10)
 program=i
 window.scrollTo(0,Math.round(stop(i)*step))
 seek(stop(i))
}
function advance(d){
 let to=program??chapter(goal)

 go(to+d)
}
prev.onclick=()=>advance(-1);next.onclick=()=>advance(1)
hint.onclick=()=>target===10?go(0):advance(1)
document.querySelector('.meter').onclick=hint.onclick
addEventListener('scroll',()=>{
 const x=clamp(scrollY/step,0,11)
 if(Math.abs(x-goal)<.001)return
 program=null;seek(x)
},{passive:true})
addEventListener('wheel',e=>{
 if(e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return
 e.preventDefault();window.scrollBy(0,e.deltaX*(e.deltaMode===1?16:e.deltaMode===2?h:1))
},{passive:false})
addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(nav.classList.contains('open'))closeMenu()
  else if(goal>10.45)go(9)
  return
 }
 if(e.metaKey||e.ctrlKey||e.altKey)return
 if(['ArrowRight','ArrowDown','PageDown','ArrowLeft','ArrowUp','PageUp','Home','End'].includes(e.key)){
  e.preventDefault()
  if(e.key==='Home'||e.key==='End')go(e.key==='Home'?0:10)
  else advance(/Right|Down/.test(e.key)?1:-1)
 }
})
main.ondragstart=e=>e.preventDefault()
main.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 gesture={x:e.clientX,y:e.clientY,id:e.pointerId,touch:e.pointerType==='touch',start:goal}
 dragged=false;closeMenu()
}
main.onpointermove=e=>{
 const t=gesture
 if(!t||t.id!==e.pointerId)return
 const dx=t.x-e.clientX,dy=t.y-e.clientY
 if(!t.axis){
  if(Math.max(Math.abs(dx),Math.abs(dy))<7)return
  if(t.touch&&Math.abs(dy)>Math.abs(dx))return
  t.axis=Math.abs(dx)>Math.abs(dy)?'x':'y'
  main.setPointerCapture(t.id);dragged=true
 }
 const d=t.axis==='x'?dx:dy
 const stride=t.axis==='x'?Math.min(440,w*.72):h*.62
 const x=clamp(t.start+d/stride*(t.start<.1?2:1),0,11)
 program=null;window.scrollTo(0,Math.round(x*step));seek(x)
}
function finishGesture(e){
 const t=gesture
 if(!t||t.id!==e.pointerId)return
 gesture=null
 if(!t.axis)return
 if(e.type==='pointercancel'){dragged=false;return}
 const moved=goal-t.start,startPage=chapter(t.start)
 if(Math.abs(moved)>.18&&chapter(goal)===startPage)go(startPage+Math.sign(moved))
 else go(chapter(goal))
 setTimeout(()=>dragged=false,180)
}
main.onpointerup=main.onpointercancel=finishGesture
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
reduce.addEventListener('change',()=>{
 if(reduce.matches){cancelAnimationFrame(animation);drawings[active-1]?.(1);seek(goal)}
})
addEventListener('resize',resize)
addEventListener('hashchange',()=>go(fromHash()))
target=fromHash();position=goal=stop(target)
resize();animateChapter(target)
