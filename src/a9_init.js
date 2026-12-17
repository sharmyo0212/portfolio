/* ---------- reveal, contact, scroll loop, init ---------- */
var reveals=$$('.reveal');
if('IntersectionObserver' in window){
  var rio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  reveals.forEach(function(r){rio.observe(r)});
  new IntersectionObserver(function(es){if(es[0].isIntersecting)summit.classList.add('in')},{threshold:.3}).observe(summit);
}else{reveals.forEach(function(r){r.classList.add('in')});summit.classList.add('in')}

/* resume: download the embedded PDF */
$$('.resume-link').forEach(function(rl){rl.addEventListener('click',function(e){
  var href=$('#resume-link').getAttribute('href');if(href.indexOf('data:')!==0||!window.fetch||!window.URL)return;
  if(this.closest('#menu'))closeMenu(false);
  e.preventDefault();
  fetch(href).then(function(r){return r.blob()}).then(function(b){var u=URL.createObjectURL(b),t=doc.createElement('a');t.href=u;t.download='Yogesh-Sharma-Resume.pdf';body.appendChild(t);t.click();t.remove();setTimeout(function(){URL.revokeObjectURL(u)},60000)}).catch(function(){window.location.href=href});
})});
$('#explore-again').addEventListener('click',function(){
  var done=function(){if(history.replaceState)history.replaceState(null,'','#about');resetHero();if(!state.rm){heroLand.dawn=.02;startIntro()}$('#start-ride').focus({preventScroll:true})};
  if(state.rm){window.scrollTo(0,0);done();return}
  SS.stop();body.classList.add('curtain-on');
  setTimeout(function(){window.scrollTo(0,0);J.relayout();done();setTimeout(function(){body.classList.remove('curtain-on')},120)},450);
});

/* testimonials: tabs + gentle auto-advance (paused on hover, focus or reduced motion) */
(function(){
  var tabs=$$('.vq-tabs [role="tab"]'),panels=$$('.vq-panel'),bar=$('.vq-bar'),box=$('.vq'),cur=0,DUR=9000,t0=0,el=0,raf=null,paused=false,inView=false;
  function sel(i,focus){cur=(i+tabs.length)%tabs.length;tabs.forEach(function(t,j){var on=j===cur;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;panels[j].hidden=!on});if(focus)tabs[cur].focus();el=0;t0=performance.now();bar.style.setProperty('--vp','0')}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(i)})});
  $('.vq-tabs').addEventListener('keydown',function(e){var k=e.key,n=null;if(k==='ArrowDown'||k==='ArrowRight')n=cur+1;else if(k==='ArrowUp'||k==='ArrowLeft')n=cur-1;else if(k==='Home')n=0;else if(k==='End')n=tabs.length-1;if(n!==null){e.preventDefault();sel(n,true)}});
  $('.vq-prev').addEventListener('click',function(){sel(cur-1)});$('.vq-next').addEventListener('click',function(){sel(cur+1)});
  function loop(){if(raf)return;raf=requestAnimationFrame(function step(now){raf=null;if(state.rm||!inView)return;if(paused){t0=now-el;raf=requestAnimationFrame(step);return}el=now-t0;if(el>=DUR)sel(cur+1);bar.style.setProperty('--vp',(el/DUR).toFixed(3));raf=requestAnimationFrame(step)})}
  [box,$('.vq-tabs')].forEach(function(n){n.addEventListener('pointerenter',function(){paused=true});n.addEventListener('pointerleave',function(){paused=false});n.addEventListener('focusin',function(){paused=true});n.addEventListener('focusout',function(){paused=false})});
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){inView=es[0].isIntersecting;if(inView){t0=performance.now()-el;loop()}},{threshold:.3}).observe(box)}
  sel(0);
})();

var ticking=false;
function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(function(){ticking=false;updateNav();J.onScroll();updateSummit()})}
window.addEventListener('scroll',onScroll,{passive:true});
var rt=null;
function relayoutAll(){heroLand.resize();summitLand.resize();J.relayout();buildTicks();updateNav();updateSummit();heroLand.draw();summitLand.draw();kickLand()}
window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(relayoutAll,120)});
onModeChange(function(){requestAnimationFrame(relayoutAll)});
if(mqRM.addEventListener)mqRM.addEventListener('change',function(e){if(store.get('bti-rm')==null){state.rm=e.matches;applyModes()}});

applyModes();
relayoutAll();
startIntro();
if(location.hash&&location.hash.length>1){var hid=location.hash.slice(1);if(doc.getElementById(hid)){endIntro(true);setTimeout(function(){jumpTo(hid)},60)}}
window.addEventListener('load',function(){buildTicks();J.relayout()});
