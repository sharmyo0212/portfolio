/* ---------- navigation, menu, progress ---------- */
var nav=$('#nav'),menu=$('#menu'),menuBtn=$('.menu-btn'),lastFocus=null;
var sectionIds=['about','skills','work','journey','contact'];
var sections=sectionIds.map(function(id){return doc.getElementById(id)});
function openMenu(){lastFocus=doc.activeElement;menu.hidden=false;menuBtn.setAttribute('aria-expanded','true');requestAnimationFrame(function(){menu.classList.add('open')});$('main').setAttribute('inert','');body.style.overflow='hidden';var f=$('.menu-links a',menu);if(f)f.focus()}
function closeMenu(restore){if(menu.hidden)return;menu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');$('main').removeAttribute('inert');body.style.overflow='';setTimeout(function(){menu.hidden=true},300);if(restore!==false&&lastFocus&&lastFocus.focus)lastFocus.focus()}
menuBtn.setAttribute('aria-expanded','false');
menuBtn.addEventListener('click',openMenu);
$('.menu-close').addEventListener('click',function(){closeMenu()});
menu.addEventListener('keydown',function(e){
  if(e.key==='Escape'){e.preventDefault();closeMenu();return}
  if(e.key!=='Tab')return;
  var f=$$('a[href],button',menu).filter(function(n){return n.offsetParent!==null});if(!f.length)return;
  var a=f[0],z=f[f.length-1];
  if(e.shiftKey&&doc.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&doc.activeElement===z){e.preventDefault();a.focus()}
});
function jumpTo(id){
  var t=doc.getElementById(id);if(!t)return;
  closeMenu(false);
  if(body.classList.contains('intro-live'))endIntro(true);
  var y=topOf(t)-(id==='about'||id==='journey'||id==='contact'?0:56);
  if(id==='journey'&&isFlat())y-=8;
  var fin=function(){
    t.setAttribute('tabindex','-1');t.focus({preventScroll:true});
    if(history.replaceState)history.replaceState(null,'','#'+id);
  };
  // long hops cut through a short fade instead of racing past every section
  if(!state.rm&&Math.abs(y-window.pageYOffset)>window.innerHeight*3.2){
    if(scrollAnim){scrollAnim.cancel();scrollAnim=null}SS.stop();
    body.classList.add('curtain-on');
    setTimeout(function(){window.scrollTo(0,Math.max(0,Math.round(y)));J.relayout();fin();setTimeout(function(){body.classList.remove('curtain-on')},100)},430);
    return;
  }
  scrollToY(y,fin);
}
doc.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('[data-jump]');if(!a)return;
  e.preventDefault();jumpTo(a.getAttribute('data-jump'));
});
$$('.mode-toggle').forEach(function(b){b.addEventListener('click',function(){
  var anchor=currentSection();setClassic(!state.classic);
  requestAnimationFrame(function(){var s=sections[anchor];if(s&&anchor>0)window.scrollTo(0,topOf(s)-(anchor===3?8:anchor===4?0:56))});
})});
$$('.motion-toggle').forEach(function(b){b.addEventListener('click',function(){setRM(!state.rm)})});

function currentSection(){var mid=window.innerHeight*.4,idx=0;sections.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=mid)idx=i});return idx}
var navLinks=$$('.nav-links a'),progressEl=$('.progress');
function buildTicks(){var dh=Math.max(1,doc.documentElement.scrollHeight-window.innerHeight),box=$('.progress-ticks');box.innerHTML='';sections.forEach(function(s,i){if(!i)return;var x=clamp(topOf(s)/dh,0,1);var t=doc.createElement('i');t.style.left=(x*100).toFixed(2)+'%';box.appendChild(t)})}
var lastSec=-1;
function updateNav(){
  var y=window.pageYOffset,dh=Math.max(1,doc.documentElement.scrollHeight-window.innerHeight);
  progressEl.style.setProperty('--p',clamp(y/dh,0,1).toFixed(4));
  nav.classList.toggle('solid',y>window.innerHeight*.5);
  var ci=currentSection();
  if(ci!==lastSec){lastSec=ci;var id=sectionIds[ci];
    navLinks.forEach(function(a){if(a.getAttribute('data-jump')===id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
    if(ci===3&&!isFlat())sound.scene('ride');else if(ci===4)sound.scene(summit.getBoundingClientRect().top<window.innerHeight*.6?'summit':'calm');else sound.scene(ci===0?'home':'calm');
  }
}
