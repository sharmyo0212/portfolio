/* ---------- hero: intro, cruising road & ignition ---------- */
var heroBike=$('.hero-bike'),rideStatus=$('#ride-status'),introTimers=[],introTween=null,riding=false,wheelDeg=0,bobT=0;
function setLamp(v){heroBike.style.setProperty('--lamp',v.toFixed(3))}
function setWheel(deg){heroBike.style.setProperty('--wheel',deg.toFixed(1)+'deg')}
/* called by the landscape loop: spin the wheels to match the road and let the suspension breathe */
function heroTick(dt){}
function startIntro(){
  if(state.rm||window.pageYOffset>40){heroLand.dawn=.3;heroLand.draw();return}
  body.classList.add('intro','intro-live');
  void body.offsetWidth;
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    body.classList.remove('intro');body.classList.add('intro-run');
    introTween=tween(2600,function(t){heroLand.dawn=lerp(.02,.3,easeOut(t));setLamp(t>.6?(t-.6)*.75:0);kickLand()});
    introTimers.push(setTimeout(endIntro,2900));
  })});
}
function endIntro(skipped){
  introTimers.forEach(clearTimeout);introTimers=[];
  if(introTween){introTween.cancel();introTween=null}
  if(skipped){body.classList.add('intro-skip');heroLand.dawn=.3;setLamp(.3);kickLand()}
  body.classList.remove('intro','intro-live','intro-run');
  if(skipped)setTimeout(function(){body.classList.remove('intro-skip')},50);
}
$('.skip-intro').addEventListener('click',function(){endIntro(true);$('#start-ride').focus()});
window.addEventListener('wheel',function(){if(body.classList.contains('intro-live'))endIntro(true)},{passive:true});
window.addEventListener('keydown',function(e){if(body.classList.contains('intro-live')&&e.key==='Escape')endIntro(true)});

/* cut to the journey behind a short fade, so the ride doesn't scroll past the other sections */
function goJourney(){
  var j=$('#journey'),y=topOf(j)+(isFlat()?-8:0);
  if(state.rm){window.scrollTo(0,y);return}
  body.classList.add('curtain-on');
  setTimeout(function(){SS.stop();window.scrollTo(0,y);J.relayout();setTimeout(function(){body.classList.remove('curtain-on')},120)},460);
}
function startRide(){
  if(riding)return;
  endIntro(true);
  if(state.classic)setClassic(false);
  if(!sound.on&&store.get('bti-sound')!=='0')sound.set(true);
  if(state.rm){rideStatus.textContent='Starting the journey.';goJourney();return}
  riding=true;rideStatus.textContent='Ignition. The ride begins.';
  sound.ignite();
  body.classList.add('igniting');
  var ticks=$$('.cl-arc i'),tells=$$('.cl-tells span'),num=$('.cl-num');
  ticks.forEach(function(t,i){t.style.transform='rotate('+(-66+i*12)+'deg)';t.classList.remove('on');introTimers.push(setTimeout(function(){t.classList.add('on')},250+i*55))});
  tells.forEach(function(t,i){t.classList.remove('on');introTimers.push(setTimeout(function(){t.classList.add('on')},300+i*180))});
  tween(650,function(t){setLamp(.3+.7*easeOut(t))});
  var s0=heroLand.speed;
  // engine catches: a shiver through the chassis
  introTimers.push(setTimeout(function(){tween(480,function(t){heroBike.style.transform='translate('+(Math.sin(t*60)*1.3*(1-t)).toFixed(2)+'px,'+(Math.sin(t*90)*.9*(1-t)).toFixed(2)+'px)'})},620));
  introTimers.push(setTimeout(function(){
    body.classList.add('riding-out');sound.scene('ride');sound.rev();
    var d0=heroLand.dawn;
    tween(1700,function(t){var e=easeInOut(t),a=t*t;heroLand.speed=s0+a*3.2;heroBike.style.transform='translateX('+(a*a*46).toFixed(2)+'vw) rotate('+(-Math.sin(Math.min(1,t*2)*Math.PI)*1.6).toFixed(2)+'deg)';heroLand.dawn=d0+e*.16;num.textContent=Math.round(e*62);sound.speed(e*.7);kickLand()});
  },1150));
  introTimers.push(setTimeout(goJourney,2500));
  introTimers.push(setTimeout(resetHero,3300));
}
function resetHero(){
  riding=false;
  body.classList.remove('igniting','riding-out');
  heroBike.style.transform='';setLamp(.3);heroLand.speed=heroLand.o.cruise;heroLand.push=0;heroLand.dawn=.3;$('.cl-num').textContent='0';
  $$('.cl-arc i,.cl-tells span').forEach(function(t){t.classList.remove('on')});
  kickLand();
}
$('#start-ride').addEventListener('click',startRide);
$('#explore-btn').addEventListener('click',function(){endIntro(true);jumpTo('skills')});
