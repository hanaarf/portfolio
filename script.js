const $=s=>document.querySelector(s),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Scroll Reveal */
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.1});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

/* Ink Canvas (Animasi Pen) */
const cv=$('#ink'),cx=cv.getContext('2d');
let dpr=Math.min(devicePixelRatio||1,2),lines=[];
function fit(){
  const r=cv.parentElement.getBoundingClientRect();
  cv.width=r.width*dpr;cv.height=r.height*dpr;
  cx.setTransform(dpr,0,0,dpr,0,0);redraw();
}
function redraw(){
  cx.clearRect(0,0,cv.width,cv.height);
  cx.lineCap=cx.lineJoin='round';cx.lineWidth=4;
  lines.forEach(l=>{
    cx.strokeStyle=l.c;cx.globalAlpha=l.a;
    cx.beginPath();
    l.p.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));
    cx.stroke();
  });
  cx.globalAlpha=1;
}
addEventListener('resize',fit);fit();

let cur=null,hue=320;
cv.addEventListener('pointerdown',e=>{
  const r=cv.getBoundingClientRect();
  hue=(hue+47)%360;
  cur={c:`hsl(${hue} 85% 52%)`,a:1,p:[[e.clientX-r.left,e.clientY-r.top]]};
  lines.push(cur);
  cv.setPointerCapture(e.pointerId);
});
cv.addEventListener('pointermove',e=>{
  if(!cur)return;
  const r=cv.getBoundingClientRect();
  cur.p.push([e.clientX-r.left,e.clientY-r.top]);
  redraw();
});
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>cur=null));

/* Tinta memudar perlahan */
setInterval(()=>{
  if(cur)return;
  lines.forEach(l=>l.a-=.02);
  lines=lines.filter(l=>l.a>0);
  redraw();
},120);

/* Cursors & Eyes Animation */
const me=$('#me'),bot=$('#bot');
let mx=innerWidth/2,my=300,px=mx,py=my,t=0;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});

let botLine=null;
function botDraw(x,y){
  if(!botLine){botLine={c:'#3a7cf0',a:.85,p:[]};lines.push(botLine)}
  botLine.p.push([x,y]);
  if(botLine.p.length>65)botLine.p.shift();
  redraw();
}

function loop(){
  t+=.012;
  px+=(mx-px)*.22;py+=(my-py)*.22;
  me.style.transform=`translate(${px}px,${py-24}px)`;

  const w=innerWidth,h=innerHeight;
  const bx=w*.5+Math.cos(t*1.3)*w*.34,by=h*.45+Math.sin(t*1.9)*h*.26;
  bot.style.transform=`translate(${bx}px,${by}px)`;

  const hr=$('.hero').getBoundingClientRect();
  if(!rm&&cur===null&&hr.bottom>0&&by>hr.top&&by<hr.bottom&&Math.floor(t*10)%90<40){
    botDraw(bx,by-hr.top);
  }else{
    botLine=null;
  }

  document.querySelectorAll('#eyes b').forEach(b=>{
    const r=b.getBoundingClientRect(),dx=mx-(r.left+19),dy=my-(r.top+19);
    const d=Math.hypot(dx,dy)||1,m=Math.min(8,d/20);
    b.style.setProperty('--x',dx/d*m+'px');
    b.style.setProperty('--y',dy/d*m+'px');
  });
  requestAnimationFrame(loop);
}
if(!rm)loop();else{me.style.display='none';bot.style.display='none'}

/* Draggable Sticky Notes */
document.querySelectorAll('[data-d]').forEach(n=>{
  let sx,sy,ox,oy,on=0;
  n.addEventListener('pointerdown',e=>{
    on=1;sx=e.clientX;sy=e.clientY;ox=n.offsetLeft;oy=n.offsetTop;
    n.setPointerCapture(e.pointerId);n.style.zIndex=20;
  });
  n.addEventListener('pointermove',e=>{
    if(!on)return;
    n.style.left=ox+e.clientX-sx+'px';
    n.style.top=oy+e.clientY-sy+'px';
    n.style.right='auto';n.style.bottom='auto';
  });
  n.addEventListener('pointerup',()=>on=0);
});

/* Keyboard Keys Press Effect */
document.querySelectorAll('.key').forEach(k=>{
  k.onpointerdown=()=>k.classList.add('on');
  k.onpointerup=k.onpointerleave=()=>k.classList.remove('on');
});

// see more cert
const toggleCertsBtn = document.getElementById("toggleCerts");
const certGrid = document.getElementById("certGrid");

if (toggleCertsBtn && certGrid) {
   toggleCertsBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const expanded = certGrid.classList.toggle("show-all");
    toggleCertsBtn.setAttribute("aria-expanded", String(expanded));
    toggleCertsBtn.textContent = expanded ? "Show Less" : "See More (3)";
});
}


// see more project
const projGrid = document.getElementById("projGrid");
const toggleProjectsBtn = document.getElementById("toggleProjects");

if (projGrid && toggleProjectsBtn) {
    const step = parseInt(projGrid.dataset.step || "3", 10);
    const allProj = [...projGrid.querySelectorAll(".pj")];
    let visibleCount = Math.min(step, allProj.length);

    function renderProjects() {
        allProj.forEach((item, idx) => {
            item.classList.toggle("pj-hidden", idx >= visibleCount);
        });

        const allShown = visibleCount >= allProj.length;
        toggleProjectsBtn.textContent = allShown ? "Show Less" : "Show More";
        toggleProjectsBtn.setAttribute("aria-expanded", String(allShown));
    }

    renderProjects();

    toggleProjectsBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (visibleCount >= allProj.length) {
            visibleCount = Math.min(step, allProj.length);
            document.getElementById("projek")?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
            visibleCount = Math.min(visibleCount + step, allProj.length);
        }
        renderProjects();
    });
}