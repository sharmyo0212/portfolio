/* ---------- core helpers ---------- */
var doc=document,body=doc.body,root=doc.documentElement;
function $(s,c){return (c||doc).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||doc).querySelectorAll(s))}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function lerp(a,b,t){return a+(b-a)*t}
function smooth(a,b,x){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
function easeInOut(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function easeOut(t){return 1-Math.pow(1-t,3)}
function seeded(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646}}
function hex(h){h=h.replace('#','');return [parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}
function mix(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
function rgb(a,al){return al==null?'rgb('+(a[0]|0)+','+(a[1]|0)+','+(a[2]|0)+')':'rgba('+(a[0]|0)+','+(a[1]|0)+','+(a[2]|0)+','+al.toFixed(3)+')'}
var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
function tween(ms,fn,done){var t0=performance.now(),stop=false;function step(now){if(stop)return;var t=clamp((now-t0)/ms,0,1);fn(t);if(t<1)requestAnimationFrame(step);else if(done)done()}requestAnimationFrame(step);return {cancel:function(){stop=true}}}
var isSmall=function(){return window.innerWidth<=720};

/* ---------- motion & mode state ---------- */
var mqRM=window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
var state={rm:store.get('bti-rm')==='1'||(store.get('bti-rm')!=='0'&&mqRM.matches),classic:store.get('bti-classic')==='1'};
var listeners=[];
function onModeChange(fn){listeners.push(fn)}
function applyModes(){
  body.classList.toggle('rm',state.rm);
  body.classList.toggle('flat',state.rm||state.classic);
  $$('.mode-toggle').forEach(function(b){b.setAttribute('aria-pressed',String(state.classic))});
  $$('.motion-toggle').forEach(function(b){b.setAttribute('aria-pressed',String(state.rm))});
  listeners.forEach(function(fn){fn()});
}
function setClassic(v){state.classic=v;store.set('bti-classic',v?'1':'0');applyModes()}
function setRM(v){state.rm=v;store.set('bti-rm',v?'1':'0');applyModes()}
function isFlat(){return state.rm||state.classic}

/* ---------- smooth scrolling that respects reduced motion ---------- */
var scrollAnim=null;
/* inertial wheel scrolling: native scroll position, eased toward the wheel target (mouse & trackpad on desktop only) */
var SS={y:0,ty:0,raf:null,lt:0,
  stop:function(){if(SS.raf){cancelAnimationFrame(SS.raf);SS.raf=null}},
  step:function(now){var dt=SS.lt?Math.min(.05,(now-SS.lt)/1000):.016;SS.lt=now;SS.y+=(SS.ty-SS.y)*(1-Math.exp(-dt*9.5));
    if(Math.abs(SS.ty-SS.y)<.5){SS.y=SS.ty;window.scrollTo(0,SS.y);SS.raf=null;SS.lt=0;return}
    window.scrollTo(0,SS.y);SS.raf=requestAnimationFrame(SS.step)}
};
function maxScroll(){return Math.max(0,root.scrollHeight-window.innerHeight)}
function canScrollInside(el,dy){
  for(var n=el;n&&n!==body&&n!==root;n=n.parentElement){
    if(n.scrollHeight>n.clientHeight+1){var oy=getComputedStyle(n).overflowY;if((oy==='auto'||oy==='scroll')&&((dy<0&&n.scrollTop>0)||(dy>0&&n.scrollTop+n.clientHeight<n.scrollHeight-1)))return true}
  }return false;
}
window.addEventListener('wheel',function(e){
  if(e.ctrlKey||e.defaultPrevented||state.rm)return;
  if(!(window.matchMedia&&matchMedia('(pointer:fine)').matches))return;
  var m=doc.getElementById('menu');if(m&&!m.hidden)return;
  if(Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
  var dy=e.deltaY*(e.deltaMode===1?36:e.deltaMode===2?window.innerHeight:1);
  if(canScrollInside(e.target,dy))return;
  e.preventDefault();
  if(scrollAnim){scrollAnim.cancel();scrollAnim=null}
  if(!SS.raf){SS.y=window.pageYOffset;SS.ty=SS.y}
  SS.ty=clamp(SS.ty+dy,0,maxScroll());
  if(!SS.raf){SS.lt=0;SS.raf=requestAnimationFrame(SS.step)}
},{passive:false});
['keydown','pointerdown','touchstart'].forEach(function(ev){window.addEventListener(ev,function(e){if(ev==='pointerdown'&&e.target.closest&&e.target.closest('a,button,input'))return;SS.stop()},{passive:true})});
function scrollToY(y,done,dur){
  if(scrollAnim)scrollAnim.cancel();
  SS.stop();
  y=Math.max(0,Math.round(y));
  if(state.rm){window.scrollTo(0,y);if(done)done();return}
  var y0=window.pageYOffset,d=y-y0;
  if(Math.abs(d)<2){if(done)done();return}
  var ms=dur||clamp(500+Math.abs(d)*0.18,600,1500);
  root.style.scrollBehavior='auto';
  scrollAnim=tween(ms,function(t){window.scrollTo(0,y0+d*easeInOut(t))},function(){scrollAnim=null;if(done)done()});
}
['wheel','touchstart','keydown'].forEach(function(ev){window.addEventListener(ev,function(e){if(scrollAnim&&!(ev==='keydown'&&e.key==='Tab')){scrollAnim.cancel();scrollAnim=null}},{passive:true})});
function topOf(el){var y=0;while(el){y+=el.offsetTop;el=el.offsetParent}return y}
