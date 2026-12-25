/* Elevate workshop data stories (Dec 2026). Each <div class="vz" data-viz="..."> is built here.
   All figures are from the public sources named on each slide; anything we computed says so. */
(function(){
const NS='http://www.w3.org/2000/svg';
function S(tag,a,parent){const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(parent)parent.appendChild(e);return e;}
function T(parent,x,y,txt,cls,anchor,size){const t=S('text',{x,y,'text-anchor':anchor||'start'},parent);if(cls)t.setAttribute('class',cls);if(size)t.style.fontSize=size+'px';t.textContent=txt;return t;}
function H(html){const d=document.createElement('div');d.innerHTML=html.trim();return d.firstElementChild;}
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Remote work: US work-from-home rate, Dec 2019 to Nov 2026 (FRED / SWAA) ---------- */
const WFH=[7.15,null,null,null,null,61.71,56.52,51.33,48.60,44.38,43.45,38.90,37.14,36.92,34.16,34.86,34.96,32.94,32.81,33.57,32.10,32.62,32.35,33.24,33.42,32.58,31.10,31.04,29.58,31.58,31.66,30.79,29.58,29.14,29.47,28.93,29.31,27.30,27.87,28.77,28.40,28.30,28.30,30.83,30.67,29.36,28.05,28.53,29.49,28.88,27.79,27.48,27.10,26.63,28.55,29.49,27.44,27.62,26.40,26.83,26.88,29.38,26.79,28.73,27.55,27.16,27.88,27.27,26.39,26.62,24.91,25.41,27.26,24.50,24.70,26.92,25.44,25.73,25.97,26.01,26.70,26.82,27.06,27.81];
function mLabel(i){const m=(11+i)%12, y=2019+Math.floor((11+i)/12);return MON[m]+' '+y;}
function buildWFH(root){
  root.innerHTML='';
  const panel=H('<div class="panel"><div class="ctl"><div class="seg" role="tablist"><button class="on" data-v="us">United States, month by month</button><button data-v="world">Around the world</button></div><span class="hint" id="wfhHint">Drag across the chart or press play.</span></div></div>');
  const read=H('<aside class="read" aria-live="polite"></aside>');
  root.append(panel,read);
  const W=900,Hh=360,L=46,R=18,Tp=34,B=36,n=WFH.length;
  const svg=S('svg',{viewBox:`0 0 ${W} ${Hh}`,role:'img','aria-label':'Line chart of the share of US paid workdays done from home, from 7 percent in 2019 to a 62 percent peak in May 2020, settling between 25 and 31 percent since 2023.'},panel);
  const scrub=H('<div class="scrub"><button class="play" aria-label="Play">▶</button><label for="wfhR">Month</label><input id="wfhR" type="range" min="0" max="'+(n-1)+'" value="'+(n-1)+'" aria-label="Choose a month"></div>');
  panel.appendChild(scrub);
  const x=i=>L+(W-L-R)*i/(n-1), y=v=>Tp+(Hh-Tp-B)*(1-v/65);
  let mode='us', idx=n-1, timer=null, sel=0;
  function drawUS(){
    svg.innerHTML='';svg.setAttribute('viewBox',`0 0 ${W} ${Hh}`);
    [0,20,40,60].forEach(v=>{S('line',{x1:L,x2:W-R,y1:y(v),y2:y(v),class:v?'grid':'axis'},svg);T(svg,L-8,y(v)+4,v+'%','', 'end');});
    for(let i=0;i<n;i++){const m=(11+i)%12;if(m===0){S('line',{x1:x(i),x2:x(i),y1:y(0),y2:y(0)+5,class:'axis'},svg);T(svg,x(i),y(0)+21,String(2019+Math.floor((11+i)/12)),'','middle');}}
    // plateau band since Jan 2023 (index 37)
    S('rect',{x:x(37),y:y(30.83),width:x(n-1)-x(37),height:y(24.5)-y(30.83),class:'band'},svg);
    T(svg,x(37)+6,y(30.83)-8,'Since 2023: 24–31% every month','lbl');
    // 2019 baseline
    S('line',{x1:L,x2:W-R,y1:y(7.15),y2:y(7.15),class:'ref'},svg);
    T(svg,W-R,y(7.15)-7,'2019 level · 7%','', 'end');
    // gap (no survey Jan–Apr 2020)
    S('path',{d:`M${x(0)} ${y(7.15)} L${x(5)} ${y(61.71)}`,class:'gap'},svg);
    T(svg,x(1.2),y(36),'no survey','', 'start',11.5);
    let d='';for(let i=5;i<n;i++){d+=(i===5?'M':'L')+x(i).toFixed(1)+' '+y(WFH[i]).toFixed(1);}
    const p=S('path',{d,class:'line'},svg);
    if(!reduce){const len=p.getTotalLength?p.getTotalLength():2000;p.style.strokeDasharray=len;p.style.strokeDashoffset=len;p.getBoundingClientRect();p.style.transition='stroke-dashoffset 1.6s cubic-bezier(.2,.7,.2,1)';requestAnimationFrame(()=>p.style.strokeDashoffset=0);}
    S('circle',{cx:x(0),cy:y(7.15),r:4.5,class:'dot'},svg);
    // peak annotation
    S('circle',{cx:x(5),cy:y(61.71),r:5,class:'dot'},svg);
    S('path',{d:`M${x(5)+6} ${y(61.71)} L${x(5)+40} ${y(61.71)}`,class:'leader'},svg);
    T(svg,x(5)+44,y(61.71)+4,'May 2020 peak · 61.7%','lbl');
    // cursor
    S('line',{id:'wfhC',x1:0,x2:0,y1:Tp-8,y2:y(0),class:'cursor'},svg);
    S('circle',{id:'wfhD',r:6.5,class:'dot'},svg);
    const hit=S('rect',{x:L,y:Tp-10,width:W-L-R,height:Hh-Tp-B+10,class:'hit'},svg);
    const pick=e=>{const r=svg.getBoundingClientRect();const px=(e.clientX-r.left)*W/r.width;let k=Math.round((px-L)/(W-L-R)*(n-1));k=Math.max(0,Math.min(n-1,k));if(WFH[k]==null)k=5;set(k);stop();};
    hit.addEventListener('pointerdown',e=>{hit.setPointerCapture(e.pointerId);pick(e);});
    hit.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='mouse')pick(e);});
    set(idx);
  }
  function set(k){idx=k;const v=WFH[k];const c=svg.querySelector('#wfhC'),dt=svg.querySelector('#wfhD');
    if(c){c.setAttribute('x1',x(k));c.setAttribute('x2',x(k));dt.setAttribute('cx',x(k));dt.setAttribute('cy',y(v));}
    scrub.querySelector('input').value=k;
    const mult=(v/7.15), days=(v/100*5);
    read.innerHTML='<span class="k">'+(k===0?'2019 (before the pandemic)':mLabel(k))+'</span><div class="v">'+v.toFixed(1)+'<small>%</small></div>'+
      '<p class="s">of full paid workdays in the US were worked from home.</p><hr>'+
      '<div class="rows"><div class="row"><span>Compared with 2019</span><b>'+(k===0?'baseline':mult.toFixed(1)+'×')+'</b></div>'+
      '<div class="row"><span>In a 5-day week, about</span><b>'+days.toFixed(1)+' days</b></div></div>'+
      '<p class="s">'+(k<13&&k>4?'<b>The emergency.</b> Offices closed; most of the drop back came within a year.':k>=37?'<b>The new normal.</b> The rate stopped falling in 2023 and has held near a quarter of all paid days.':k===0?'<b>The old normal.</b> About one paid day in fourteen.':'<b>The settling.</b> Offices reopened, but remote days did not go back to 2019.')+'</p>';
  }
  function drawWorld(){
    stop();svg.innerHTML='';const WW=900,HH=360;svg.setAttribute('viewBox',`0 0 ${WW} ${HH}`);
    const l=250,r=40,xs=v=>l+(WW-l-r)*v/2.5;
    const rows=[{n:'English-speaking countries',a:1.5,b:2,t:'Canada, UK, US, Australia, New Zealand, Ireland. Canada was highest of all 40 countries at 1.9 days.',mark:1.9,ml:'Canada 1.9'},
      {n:'Europe',a:1,b:1.5,t:'The UK ranked second overall; Finland and Germany were close behind.'},
      {n:'Latin America and Africa',a:1,b:1,t:'About one day a week from home.'},
      {n:'Asia',a:0.5,b:1,t:'Lowest: Japan, South Korea and China were near the bottom, with Greece.'}];
    [0,0.5,1,1.5,2,2.5].forEach(v=>{S('line',{x1:xs(v),x2:xs(v),y1:40,y2:268,class:v?'grid':'axis'},svg);T(svg,xs(v),290,v===0?'0':String(v),'','middle');});
    T(svg,xs(1.25),316,'days a week worked from home (college-educated full-time workers)','','middle',12.5);
    rows.forEach((o,k)=>{const yy=70+k*52;const g=S('g',{style:'cursor:pointer'},svg);
      T(g,l-14,yy+5,o.n,'lbl','end');
      S('line',{x1:xs(0),x2:xs(2.5),y1:yy,y2:yy,class:'grid'},g);
      if(o.b>o.a)S('rect',{x:xs(o.a),y:yy-9,width:xs(o.b)-xs(o.a),height:18,rx:9,class:'vbar hot',opacity:k===sel?1:.55},g);
      else S('circle',{cx:xs(o.a),cy:yy,r:9,class:'hot',opacity:k===sel?1:.55},g);
      T(g,xs(o.b)+14,yy+5,o.b>o.a?o.a+'–'+o.b:'about '+o.a,'red');
      if(o.mark){S('path',{d:`M${xs(o.mark)} ${yy-14} V${yy-24}`,class:'leader'},g);T(g,xs(o.mark),yy-28,o.ml,'','middle',12);}
      g.addEventListener('click',()=>{sel=k;drawWorld();});});
    // 22-country trend
    const yy=284-0;S('line',{x1:20,x2:WW-20,y1:332,y2:332,class:'axis',opacity:0});
    worldRead(rows[sel]);
  }
  function worldRead(o){read.innerHTML='<span class="k">Global Survey of Working Arrangements</span><div class="v">'+(o.b>o.a?o.a+'–'+o.b:'≈'+o.a)+'<small>days/wk</small></div><p class="s"><b>'+o.n+'.</b> '+o.t+'</p><hr>'+
    '<span class="k">Average of 22 countries tracked since 2022</span><div class="rows"><div class="row"><span>2022</span><b>1.60 days</b></div><div class="row"><span>2023</span><b>1.33 days</b></div><div class="row"><span>2024–25</span><b>1.27 days</b></div></div><p class="s">Falling slowly, not back to zero. Tap a region.</p>';}
  function stop(){clearInterval(timer);timer=null;scrub.querySelector('.play').textContent='▶';}
  scrub.querySelector('input').addEventListener('input',e=>{let k=+e.target.value;if(WFH[k]==null)k=5;set(k);stop();});
  scrub.querySelector('.play').addEventListener('click',()=>{if(timer){stop();return;}let k=idx>=n-1?5:idx;scrub.querySelector('.play').textContent='❚❚';timer=setInterval(()=>{k++;if(k>=n){stop();return;}set(k);},110);});
  panel.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{panel.querySelectorAll('.seg button').forEach(x=>x.classList.toggle('on',x===b));mode=b.dataset.v;scrub.hidden=mode!=='us';panel.querySelector('#wfhHint').textContent=mode==='us'?'Drag across the chart or press play.':'Tap a region for detail.';mode==='us'?drawUS():drawWorld();}));
  drawUS();
}

/* ---------- Informational interviews: 100 applications through each door (Ashby, 38M applications) ---------- */
const DOORS=[
 {k:'inbound',n:'Applied online',share:93.8,i:3,o:6},
 {k:'sourced',n:'A recruiter reached out',share:4.8,i:25,o:6},
 {k:'referral',n:'Someone referred you',share:1,i:40,o:16},
 {k:'agency',n:'Through an agency',share:0.4,i:42,o:8},
 {k:'internal',n:'Already at the company',share:0.05,i:42,o:32}];
function buildDoors(root){
  root.innerHTML='';
  const panel=H('<div class="panel"><div class="ctl" id="drBtns"></div></div>');
  const read=H('<aside class="read" aria-live="polite"></aside>');root.append(panel,read);
  const btns=panel.querySelector('#drBtns');
  DOORS.slice(1).forEach((d,k)=>{const b=H('<button class="chip">'+d.n+'</button>');b.onclick=()=>pick(k+1);btns.appendChild(b);});
  btns.insertAdjacentHTML('beforeend','<span class="hint">Compare any door with applying online.</span>');
  const W=900,Hh=405;
  const svg=S('svg',{viewBox:`0 0 ${W} ${Hh}`,role:'img','aria-label':'Two grids of 100 applications. Applied online: 3 of 100 reach an interview. Through a referral: 40 of 100.'},panel);
  let cur=2;
  function waffle(g,x0,y0,on,label){const s=19;for(let r=0;r<10;r++)for(let c=0;c<10;c++){const k=r*10+c;S('circle',{cx:x0+c*s,cy:y0+r*s,r:7,class:'w',fill:k<on?'var(--accent)':'var(--line)'},g);}
    T(g,x0-7,y0-20,label,'lbl');}
  function draw(){svg.innerHTML='';const a=DOORS[0],b=DOORS[cur];
    waffle(svg,30,70,a.i,a.n);waffle(svg,250,70,b.i,b.n);
    T(svg,30,282,a.i+' of 100','big','start',30);T(svg,30,302,'reach an interview','', 'start');
    T(svg,250,282,b.i+' of 100','big','start',30);T(svg,250,302,'reach an interview','', 'start');
    // offers per 1,000 (computed)
    const bx=520,bw=330,max=140;T(svg,bx,32,'Offers per 1,000 applications','lbl');T(svg,bx,50,'interview rate × interview-to-offer rate','', 'start',11.5);
    DOORS.forEach((d,k)=>{const yy=80+k*40,v=d.i*d.o/10;const w=bw*v/max;
      T(svg,bx,yy-6,d.n,'', 'start',12.5);
      S('rect',{x:bx,y:yy,width:Math.max(w,2),height:14,rx:7,class:'vbar grow'+(k===cur||k===0?' on':''),opacity:k===cur||k===0?1:.9},svg);
      T(svg,bx+Math.max(w,2)+8,yy+12,v<2?'≈2':String(Math.round(v)),k===cur||k===0?'red':'');});
    // where applications come from: 100% strip
    const sy=352,sx=30,sw=W-60;T(svg,sx,sy-8,'Where applications come from','lbl');
    let acc=0;DOORS.forEach((d,k)=>{const w=sw*d.share/100;S('rect',{x:sx+sw*acc/100,y:sy,width:Math.max(w,1.5),height:16,class:k===0?'vbar':'vbar on',opacity:k===0?1:(k===cur?1:.55)},svg);acc+=d.share;});
    T(svg,sx+8,sy+12,'93.8% applied online','', 'start',12);
    S('path',{d:`M${sx+sw-4} ${sy+18} V${sy+30} H${sx+sw-150}`,class:'leader'},svg);
    T(svg,sx+sw-154,sy+34,'referrals: 1% of applications','', 'end',12);
    btns.querySelectorAll('.chip').forEach((c,k)=>c.classList.toggle('on',k+1===cur));
    const va=a.i*a.o/10, vb=b.i*b.o/10;
    read.innerHTML='<span class="k">'+b.n+'</span><div class="v">'+Math.round(b.i/a.i)+'×<small>interviews</small></div>'+
      '<p class="s">'+b.i+' in 100 reach an interview, against '+a.i+' in 100 who apply online.</p><hr>'+
      '<div class="rows"><div class="row"><span>Interview → offer</span><b>'+b.o+'% vs '+a.o+'%</b></div><div class="row"><span>Offers per 1,000</span><b>'+Math.round(vb)+' vs ≈2</b></div></div>'+
      '<p class="s"><b>The side door is almost empty.</b> Only 1 application in 100 arrives by referral. An informational interview is how you find the door.</p>';}
  function pick(k){cur=k;draw();}
  draw();
}

/* ---------- Side projects: fix the time, flex the scope (Shape Up) + the online gig economy (World Bank) ---------- */
function buildScope(root){
  root.innerHTML='';
  const panel=H('<div class="panel"><div class="ctl"><div class="seg"><button class="on" data-v="scope">Scope my project</button><button data-v="gig">The gig economy</button></div><span class="hint" id="scHint">Set your hours and your cycle. The ring is a 16-week semester.</span></div></div>');
  const read=H('<aside class="read" aria-live="polite"></aside>');root.append(panel,read);
  const svg=S('svg',{viewBox:'0 0 900 360',role:'img','aria-label':'A ring of 16 semester weeks showing build weeks and two-week cool-downs.'},panel);
  const ctl=H('<div><div class="scrub"><label for="scH">Hours a week</label><input id="scH" type="range" min="1" max="20" value="5"><b id="scHv" style="min-width:2.5ch;text-align:right">5</b></div><div class="scrub"><label for="scW">Weeks per cycle</label><input id="scW" type="range" min="1" max="12" value="6"><b id="scWv" style="min-width:2.5ch;text-align:right">6</b></div></div>');
  panel.appendChild(ctl);
  let mode='scope';
  function drawScope(){svg.innerHTML='';const hrs=+ctl.querySelector('#scH').value, wk=+ctl.querySelector('#scW').value;
    ctl.querySelector('#scHv').textContent=hrs;ctl.querySelector('#scWv').textContent=wk;
    const cx=230,cy=180,ro=150,ri=96,N=16;const pat=[];while(pat.length<N){for(let i=0;i<wk&&pat.length<N;i++)pat.push(i===wk-1?'ship':'build');for(let i=0;i<2&&pat.length<N;i++)pat.push('cool');}
    let ships=0;for(let i=0;i<N;i++){if(pat[i]==='ship')ships++;const a0=-Math.PI/2+i*2*Math.PI/N+.02,a1=-Math.PI/2+(i+1)*2*Math.PI/N-.02;
      const p=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];const[a,b]=[p(ro,a0),p(ro,a1)],[c,d]=[p(ri,a1),p(ri,a0)];
      const seg=S('path',{d:`M${a} A${ro} ${ro} 0 0 1 ${b} L${c} A${ri} ${ri} 0 0 0 ${d}Z`,fill:pat[i]==='cool'?'var(--surface-2)':'var(--accent)',opacity:pat[i]==='cool'?1:(pat[i]==='ship'?1:.62),stroke:'var(--surface)','stroke-width':2},svg);
      const m=p(ro+16,(a0+a1)/2);if(i%4===0)T(svg,m[0],m[1]+4,'wk '+(i+1),'', 'middle',11);}
    T(svg,cx,cy-8,String(hrs*wk),'big','middle',54);T(svg,cx,cy+18,'hours per cycle','', 'middle');T(svg,cx,cy+38,ships+' ship date'+(ships===1?'':'s')+' this semester','red','middle',13);
    // legend
    const lx=440;[['var(--accent)',.62,'Build week'],['var(--accent)',1,'Ship week: publish by this date'],['var(--surface-2)',1,'Cool-down: two weeks to fix, rest, pick the next bet']].forEach((o,k)=>{S('rect',{x:lx,y:60+k*30,width:18,height:18,rx:4,fill:o[0],opacity:o[1],stroke:'var(--line)'},svg);T(svg,lx+28,74+k*30,o[2],'', 'start',13);});
    // batch scale
    const bx=440,bw=420,by=200,xs=w=>bx+bw*(w-1)/11;S('line',{x1:bx,x2:bx+bw,y1:by,y2:by,class:'axis'},svg);
    S('rect',{x:xs(1),y:by-8,width:xs(2)-xs(1),height:16,rx:8,class:'band'},svg);T(svg,(xs(1)+xs(2))/2,by+30,'small batch','', 'middle',12);T(svg,(xs(1)+xs(2))/2,by+45,'1–2 weeks','', 'middle',11.5);
    S('line',{x1:xs(6),x2:xs(6),y1:by-14,y2:by+14,class:'ref'},svg);T(svg,xs(6),by+30,'big batch','', 'middle',12);T(svg,xs(6),by+45,'6 weeks','', 'middle',11.5);
    S('circle',{cx:xs(wk),cy:by,r:8,class:'dot'},svg);T(svg,xs(wk),by-16,'you: '+wk+' wk','red','middle',12.5);
    [1,4,8,12].forEach(w=>T(svg,xs(w),by+64,String(w),'', 'middle',11));T(svg,bx+bw/2,by+82,'weeks per cycle (Shape Up, Basecamp)','', 'middle',11.5);
    const verdict=wk<=2?'<b>Small batch.</b> Shape Up runs one- and two-week projects too. Good for a first ship.':wk<=6?'<b>A real bet.</b> Six weeks is Basecamp’s standard cycle. Fix the date and cut the scope to fit.':'<b>Longer than any Shape Up cycle.</b> Cut the scope, not the date: split it into two ships.';
    read.innerHTML='<span class="k">Your commitment</span><div class="v">'+hrs*wk+'<small>hours</small></div><p class="s">'+hrs+' hours a week × '+wk+' week'+(wk>1?'s':'')+'. That is the whole budget; the scope bends to fit it.</p><hr><p class="s">'+verdict+'</p><p class="s">'+ships+' ship'+(ships===1?'':'s')+' fit in a 16-week semester with two-week cool-downs.</p>';}
  function drawGig(){svg.innerHTML='';const l=40,w=820,xs=v=>l+w*v/15;
    T(svg,l,40,'Online gig workers as a share of the global labor force','lbl');
    [0,5,10,15].forEach(v=>{S('line',{x1:xs(v),x2:xs(v),y1:62,y2:150,class:v?'grid':'axis'},svg);T(svg,xs(v),170,v+'%','', 'middle');});
    S('rect',{x:xs(4.4),y:92,width:xs(12.5)-xs(4.4),height:28,rx:14,class:'band'},svg);
    S('rect',{x:xs(4.4),y:92,width:4,height:28,class:'hot'},svg);S('rect',{x:xs(12.5)-4,y:92,width:4,height:28,class:'hot'},svg);
    T(svg,xs(4.4),84,'4.4% · 154M registered on platforms','red','start',12.5);T(svg,xs(12.5),140,'12.5% · up to 435M incl. part-time','red','end',12.5);
    T(svg,xs(8.45),110,'the estimate is a range','', 'middle',12);
    T(svg,l,214,'Growth in job postings on one large platform, 2016–2020','lbl');
    const gx=l,gw=640,gs=v=>gw*v/140;[['Sub-Saharan Africa',130],['North America',14]].forEach((o,k)=>{const yy=236+k*44;T(svg,gx,yy,o[0],'', 'start',13);S('rect',{x:gx,y:yy+8,width:gs(o[1]),height:16,rx:8,class:'vbar'+(k===0?' on':'')},svg);T(svg,gx+gs(o[1])+10,yy+21,'+'+o[1]+'%',k===0?'red':'lbl');});
    read.innerHTML='<span class="k">World Bank, 2023</span><div class="v">154–435<small>million</small></div><p class="s">people do online gig work: freelance tasks found and paid through a platform. Many do it on the side.</p><hr><p class="s"><b>Demand is growing fastest outside North America.</b> Your first client may be in another time zone, so scope and date your work in writing.</p>';}
  ctl.querySelectorAll('input').forEach(i=>i.addEventListener('input',drawScope));
  panel.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{panel.querySelectorAll('.seg button').forEach(x=>x.classList.toggle('on',x===b));mode=b.dataset.v;ctl.hidden=mode!=='scope';panel.querySelector('#scHint').textContent=mode==='scope'?'Set your hours and your cycle. The ring is a 16-week semester.':'Reference marks show the low and high estimates.';mode==='scope'?drawScope():drawGig();}));
  drawScope();
}

/* ---------- Portfolio: jobs and skills to 2030 (WEF Future of Jobs Report 2025) ---------- */
const SKILLS=[
 ['AI and big data','A case study with the dataset, what you built, and the number it changed. Link the notebook or the dashboard.'],
 ['Networks and cybersecurity','A lab write-up: the network you configured or the vulnerability you found and fixed, with a diagram and a before/after.'],
 ['Technological literacy','Show a tool you taught yourself: a short demo video or screenshots of something you shipped with it.'],
 ['Creative thinking','Three sketches or prototypes and the reason you picked one. Show the options, not only the winner.'],
 ['Resilience, flexibility and agility','The project that went wrong: what broke, what you changed, how it ended. Recruiters remember recovery stories.'],
 ['Curiosity and lifelong learning','A certification or course project with what you made from it, not just the badge. AWS, Forage and Elevate badges count.'],
 ['Leadership and social influence','A team result with your role named: how many people, what you decided, what moved.'],
 ['Talent management','Something you organized for others: a club event, a mentoring program, a hiring or training process.'],
 ['Analytical thinking','A problem broken into steps with the data behind each one. Every CAR Result ends in a number.'],
 ['Environmental stewardship','A design, research or operations change that cut waste, energy or cost, with the measurement.']];
function buildSkills(root){
  root.innerHTML='';
  const panel=H('<div class="panel"><div class="ctl"><div class="seg"><button class="on" data-v="skills">Skills on the rise</button><button data-v="jobs">Jobs to 2030</button></div><span class="hint" id="skHint">Tap a skill to see what proves it in a portfolio.</span></div></div>');
  const read=H('<aside class="read" aria-live="polite"></aside>');root.append(panel,read);
  const body=H('<div></div>');panel.appendChild(body);let sel=0;
  function drawSkills(){body.innerHTML='';const ul=H('<ol class="ladder"></ol>');
    SKILLS.forEach((s,k)=>{const li=H('<li tabindex="0" role="button"><b>'+(k+1)+'</b><span>'+s[0]+'</span></li>');li.classList.toggle('on',k===sel);li.onclick=()=>{sel=k;drawSkills();};li.onkeydown=e=>{if(e.key==='Enter'){sel=k;drawSkills();}};ul.appendChild(li);});
    body.appendChild(ul);
    const svg=S('svg',{viewBox:'0 0 900 150',role:'img','aria-label':'Share of core skills employers expect to change: 35 percent in the 2016 report, 44 percent in 2023, 39 percent in 2025.'},body);
    const xs=yr=>120+680*(+yr-2016)/9, ys=v=>130-(v-25)*4.2;
    T(svg,20,22,'Share of core skills employers expect to change, by report edition','lbl');
    const pts=[['2016',35],['2023',44],['2025',39]];S('path',{d:'M'+pts.map(p=>xs(p[0])+' '+ys(p[1])).join(' L'),class:'line'},svg);
    pts.forEach(p=>{S('circle',{cx:xs(p[0]),cy:ys(p[1]),r:6,class:'dot'},svg);T(svg,xs(p[0]),ys(p[1])-14,p[1]+'%','red','middle',14);T(svg,xs(p[0]),146,p[0],'', 'middle',12);});
    const s=SKILLS[sel];
    read.innerHTML='<span class="k">Rising skill '+(sel+1)+' of 10</span><p class="s" style="font-family:var(--serif);font-size:clamp(22px,2vw,30px);line-height:1.1;color:var(--ink);font-weight:600">'+s[0]+'</p><hr><span class="k">Proof for your portfolio</span><p class="s">'+s[1]+'</p><hr><p class="s"><b>39%</b> of the skills you use today are expected to change by 2030. A portfolio shows you keep up.</p>';}
  function drawJobs(){body.innerHTML='';const svg=S('svg',{viewBox:'0 0 900 300',role:'img','aria-label':'170 million jobs created and 92 million displaced by 2030, a net gain of 78 million.'},body);
    const z=450,k=2.2;T(svg,z,26,'Jobs by 2030, worldwide (millions)','lbl','middle');S('line',{x1:z,x2:z,y1:44,y2:220,class:'axis'},svg);
    const rows=[['Created',170,1],['Displaced',-92,0],['Net change',78,1]];
    rows.forEach((r,i)=>{const yy=64+i*56,w=Math.abs(r[1])*k;S('rect',{x:r[1]>0?z:z-w,y:yy,width:w,height:30,rx:6,class:'grow vbar'+(r[2]?' on':''),opacity:i===2?.55:1},svg);
      T(svg,r[1]>0?z-12:z+12,yy+20,r[0],'lbl',r[1]>0?'end':'start');T(svg,r[1]>0?z+w+10:z-w-10,yy+21,(r[1]>0?'+':'−')+Math.abs(r[1])+'M',r[2]?'red':'lbl',r[1]>0?'start':'end');});
    S('path',{d:`M${z+78*k} 240 V250 H${z} V240`,class:'leader'},svg);T(svg,z+39*k,270,'net +78M','', 'middle',12.5);
    T(svg,z,292,'Fastest growing in percentage terms: big data specialists, fintech engineers, AI and machine learning specialists','', 'middle',12);
    read.innerHTML='<span class="k">WEF Future of Jobs 2025</span><div class="v">+78<small>M net</small></div><p class="s">170 million new jobs, 14% of today\'s employment, against 92 million displaced.</p><hr><div class="rows"><div class="row"><span>Workers trained, 2023</span><b>41%</b></div><div class="row"><span>Workers trained, 2025</span><b>50%</b></div></div><p class="s">The new jobs go to people who can show the new skills.</p>';}
  panel.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{panel.querySelectorAll('.seg button').forEach(x=>x.classList.toggle('on',x===b));panel.querySelector('#skHint').textContent=b.dataset.v==='skills'?'Tap a skill to see what proves it in a portfolio.':'Bars to the right are jobs created; to the left, displaced.';b.dataset.v==='skills'?drawSkills():drawJobs();}));
  drawSkills();
}

const B={wfh:buildWFH,doors:buildDoors,scope:buildScope,skills:buildSkills};
function init(){document.querySelectorAll('.vz[data-viz]').forEach(el=>{const f=B[el.dataset.viz];if(f)f(el);});
  // replay the line draw when the slide comes back into view
  const deck=document.getElementById('deck');if(!deck||!window.MutationObserver)return;
  new MutationObserver(ms=>ms.forEach(m=>{const s=m.target;if(s.classList&&s.classList.contains('on')&&s.querySelector('.vz[data-viz]')&&!s.dataset.vzOn){s.dataset.vzOn=1;s.querySelectorAll('.vz[data-viz]').forEach(el=>B[el.dataset.viz]&&B[el.dataset.viz](el));}else if(s.classList&&!s.classList.contains('on'))delete s.dataset.vzOn;})).observe(deck,{subtree:true,attributes:true,attributeFilter:['class']});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
