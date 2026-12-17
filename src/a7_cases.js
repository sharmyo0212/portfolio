/* ---------- case studies ---------- */
/* FROM → TO rail: one place to walk each case from before to after */
var railTouched={};
function railSet(n,prog){var r=$('.ftw[data-case="'+n+'"]');if(!r)return;r.style.setProperty('--prog',clamp(prog,0,1).toFixed(3));var side=prog>=.5?'to':'from';$$('.ftw-step',r).forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-side')===side))})}
function railBind(n,fn){
  var r=$('.ftw[data-case="'+n+'"]');if(!r)return;
  $$('.ftw-step',r).forEach(function(b){b.addEventListener('click',function(){railTouched[n]=true;fn(b.getAttribute('data-side'),false)})});
  // first time the case comes into view, ride from FROM to TO once
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;io.disconnect();if(state.rm)return;setTimeout(function(){if(!railTouched[n]){fn('to',true)}},1500)},{threshold:.5});io.observe(r.parentNode)}
}
/* spotlight follows the pointer on each card */
$$('.cs').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');c.style.setProperty('--my',((e.clientY-r.top)/r.height*100).toFixed(1)+'%')})});

/* 01 · prompt to insight (fictional) */
(function(){
  var ai=$('.ai'),log=$('.chat-log',ai),btns=$$('.chat-prompts button',ai),busy=false;
  var answers=[
    '<p>In this demo data, <b>video</b> engaged people most last month.</p><div class="bars"><div><span>Video</span><b data-w="84%"></b><span>42%</span></div><div><span>Email</span><b data-w="62%"></b><span>31%</span></div><div><span>Web</span><b data-w="54%"></b><span>27%</span></div></div><span class="next">Suggested next step: compare video formats by watch time →</span><span class="src">From 3 fictional demo reports</span>',
    '<p>Three things stood out in the demo quarter:</p><ul><li>Returning visitors grew faster than new ones</li><li>Short videos outperformed long ones</li><li>Email engagement held steady</li></ul><span class="src">Fictional summary</span>',
    '<p>Try the <b>audience view</b> next. In this sample, the widest gap is between new and returning visitors.</p><span class="next">Open the audience comparison →</span><span class="src">Fictional recommendation</span>'
  ];
  function add(cls,html){var m=doc.createElement('div');m.className='msg '+cls;m.innerHTML=html;log.appendChild(m);log.scrollTop=log.scrollHeight;return m}
  function ask(b){
    if(busy)return;busy=true;railSet(1,1);
    ai.setAttribute('data-state','calm');
    btns.forEach(function(x){x.disabled=true});
    add('user','<p></p>').firstChild.textContent=b.textContent;
    ai.classList.add('thinking');
    var t=add('bot','<span class="typing" aria-label="Assistant is typing"><i></i><i></i><i></i></span>');
    setTimeout(function(){
      ai.classList.remove('thinking');t.innerHTML=answers[+b.getAttribute('data-prompt')];
      requestAnimationFrame(function(){$$('.bars b',t).forEach(function(x){x.style.width=x.getAttribute('data-w')})});
      log.scrollTop=log.scrollHeight;
      btns.forEach(function(x){x.disabled=false});busy=false;
    },state.rm?50:1100);
  }
  btns.forEach(function(b){b.addEventListener('click',function(){railTouched[1]=true;ask(b)})});
  function reset(){ai.setAttribute('data-state','frag');log.innerHTML='<div class="msg bot"><p>Hi! Ask me something about this demo campaign data.</p></div>';railSet(1,0)}
  $('.ai-reset').addEventListener('click',function(){railTouched[1]=true;reset()});
  railBind(1,function(side){if(side==='to'){if($$('.msg',log).length<2)ask(btns[0]);else{ai.setAttribute('data-state','calm');railSet(1,1)}}else if(!busy)reset()});
})();

/* 02 · overloaded → clear (synthetic data) */
(function(){
  var cmp=$('.cmp'),range=$('.cmp-range',cmp),cl=$('.clutter',cmp),r=seeded(42),i;
  var pal=['#c27b63','#6f8fb0','#b3a55a','#8f72b3','#5aa18f','#b3647f','#7aa35a','#c79a4a'];
  var f='<div class="cf">';['Region ▾','Brand ▾','Channel ▾','Week ▾','Metric ▾','Audience ▾','Device ▾','Source ▾','Campaign ▾','Compare ▾','Reset','Export'].forEach(function(t){f+='<span>'+t+'</span>'});cl.innerHTML=f+'</div>';
  function mini(type){var c=pal[(r()*pal.length)|0],s='<svg viewBox="0 0 60 30" preserveAspectRatio="none">';
    if(type===0){var d='M0 '+(10+r()*15);for(var k=1;k<=8;k++)d+=' L'+(k*7.5)+' '+(4+r()*22);s+='<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="1.2"/>';d='M0 '+(10+r()*15);for(k=1;k<=8;k++)d+=' L'+(k*7.5)+' '+(4+r()*22);s+='<path d="'+d+'" fill="none" stroke="'+pal[(r()*8)|0]+'" stroke-width="1"/>'}
    else if(type===1){for(var b=0;b<9;b++){var h=4+r()*24;s+='<rect x="'+(b*6.6+1)+'" y="'+(30-h)+'" width="4.6" height="'+h+'" fill="'+pal[(r()*8)|0]+'"/>'}}
    else if(type===2){var a0=0;for(var p=0;p<5;p++){var a1=a0+(p===4?Math.PI*2-a0:r()*1.6+.3);var x0=30+12*Math.cos(a0),y0=15+12*Math.sin(a0),x1=30+12*Math.cos(a1),y1=15+12*Math.sin(a1);s+='<path d="M30 15 L'+x0.toFixed(1)+' '+y0.toFixed(1)+' A12 12 0 '+(a1-a0>Math.PI?1:0)+' 1 '+x1.toFixed(1)+' '+y1.toFixed(1)+'Z" fill="'+pal[p]+'"/>';a0=a1}}
    else{for(var q=0;q<26;q++)s+='<circle cx="'+(r()*58+1).toFixed(1)+'" cy="'+(r()*28+1).toFixed(1)+'" r="1.1" fill="'+pal[(r()*8)|0]+'"/>'}
    return s+'</svg>'}
  var titles=['KPI A (YoY, adj.)','Sessions vs PY%','Mix by src','Eng. idx v2','Reach (dedup?)','CTR by wk','Share split','Var. to tgt','Avg dur (s)','Leads/MQL','Rate Δ','Top 25 list','Freq.','Cost/1k'];
  var h='';for(i=0;i<14;i++)h+='<div class="cc"><small>'+titles[i]+'</small>'+mini(i%4)+'</div>';
  var t='<div class="ct">';for(i=0;i<9;i++){t+=['Region','North','South','East','West','Central','Other','Total','n/a'][i]+' · '+(r()*9999|0)+' · '+(r()*99).toFixed(1)+'% · '+(r()*9|0)+'.'+(r()*9|0)+'<br>'}
  cl.innerHTML+=h+t+'</div>';
  // clean trend line
  var pts=[42,45,44,48,47,52,55,53,58,63,67,72],svg=$('.cd-line'),dp='',ap='';
  pts.forEach(function(v,k){var x=k/(pts.length-1)*320,y=112-(v-36)/40*100;dp+=(k?' L':'M')+x.toFixed(1)+' '+y.toFixed(1)});
  ap=dp+' L320 120 L0 120Z';
  svg.innerHTML='<defs><linearGradient id="cdA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8B7A1" stop-opacity=".35"/><stop offset="1" stop-color="#A8B7A1" stop-opacity="0"/></linearGradient></defs><path d="'+ap+'" fill="url(#cdA)"/><path d="'+dp+'" fill="none" stroke="#A8B7A1" stroke-width="2" vector-effect="non-scaling-stroke"/><path d="M0 60 H320" stroke="rgba(184,190,195,.15)" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>';
  var stw=null;
  function set(v){v=clamp(v,0,100);cmp.style.setProperty('--pos',v+'%');railSet(2,1-v/100);range.value=Math.round(v);range.setAttribute('aria-valuetext',v<35?'Mostly the overloaded dashboard':v>65?'Mostly the clearer design':'Half and half')}
  range.addEventListener('input',function(){railTouched[2]=true;if(stw)stw.cancel();set(+range.value)});
  var drag=false;
  function fromX(e){var rr=cmp.getBoundingClientRect();set((e.clientX-rr.left)/rr.width*100)}
  cmp.addEventListener('pointerdown',function(e){railTouched[2]=true;if(stw)stw.cancel();drag=true;fromX(e);try{cmp.setPointerCapture(e.pointerId)}catch(_){}});
  cmp.addEventListener('pointermove',function(e){if(drag)fromX(e)});
  ['pointerup','pointercancel','lostpointercapture'].forEach(function(ev){cmp.addEventListener(ev,function(){drag=false})});
  range.style.pointerEvents='none';
  set(88);
  railBind(2,function(side){var v0=parseFloat(cmp.style.getPropertyValue('--pos'))||50,v1=side==='to'?10:90;if(stw)stw.cancel();if(state.rm){set(v1);return}stw=tween(1300,function(t){set(lerp(v0,v1,easeInOut(t)))})});
})();

/* 03 · research → design */
(function(){
  var rs=$('.rs'),path=$('.rs-path',rs),nodesG=$('.rs-nodes',rs),flagsG=$('.rs-flags',rs),steps=$$('.rs-steps button',rs),cap=$('.rs-caption',rs),play=$('.rs-play',rs);
  var tangled=[[40,250],[140,196],[96,118],[214,92],[182,214],[300,230],[270,116],[410,84],[372,196],[470,150],[560,52]];
  var clean=tangled.map(function(p,i){var t=i/(tangled.length-1);return [40+t*250,250-185*(t*t*(3-2*t))]});
  var M=[0,.04,.45,1,1],caps=[
    'Listen: interviews, task-based sessions and co-design workshops reveal real workflows.',
    'Discover friction: recurring pain points surface in navigation, filters, hierarchy and metric clarity.',
    'Find opportunities: each pain point becomes a question of how to make that step easier.',
    'Design: journeys and wireframes shorten the path to the answer.',
    'Test & iterate: usability testing validates the design, and feedback shapes the next version.'];
  var flagIdx=[2,4,6,8],cur=0,m=0,tw=null,timer=null;
  nodesG.innerHTML=tangled.map(function(){return '<circle r="5"/>'}).join('');
  flagsG.innerHTML=flagIdx.map(function(){return '<g><circle r="10"/><text text-anchor="middle" dy="4">!</text></g>'}).join('');
  var nodeEls=$$('circle',nodesG),flagEls=$$('g',flagsG);
  function pts(mv){return tangled.map(function(p,i){return [lerp(p[0],clean[i][0],mv),lerp(p[1],clean[i][1],mv)]})}
  function cr(P){var d='M'+P[0][0].toFixed(1)+' '+P[0][1].toFixed(1);for(var i=0;i<P.length-1;i++){var p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2;d+=' C'+(p1[0]+(p2[0]-p0[0])/6).toFixed(1)+' '+(p1[1]+(p2[1]-p0[1])/6).toFixed(1)+' '+(p2[0]-(p3[0]-p1[0])/6).toFixed(1)+' '+(p2[1]-(p3[1]-p1[1])/6).toFixed(1)+' '+p2[0].toFixed(1)+' '+p2[1].toFixed(1)}return d}
  function draw(mv){var P=pts(mv);path.setAttribute('d',cr(P));nodeEls.forEach(function(n,i){n.setAttribute('cx',P[i][0]);n.setAttribute('cy',P[i][1])});flagEls.forEach(function(f,i){var p=P[flagIdx[i]];f.setAttribute('transform','translate('+p[0].toFixed(1)+' '+(p[1]-18).toFixed(1)+')');f.style.opacity=cur===1?1:cur===2?.45:0})}
  function go(k,fromTimer){
    cur=k;rs.setAttribute('data-stage',k);railSet(3,k/4);
    steps.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===k));b.classList.toggle('done',i<k)});
    cap.textContent=caps[k];
    var m0=m,m1=M[k];if(tw)tw.cancel();
    if(state.rm){m=m1;draw(m)}else tw=tween(1000,function(t){m=lerp(m0,m1,easeInOut(t));draw(m)});
    if(!fromTimer)stop();
  }
  function stop(){clearInterval(timer);timer=null;play.setAttribute('aria-pressed','false');$('use',play).setAttribute('href','#i-play');$('span',play).textContent='Play the process'}
  steps.forEach(function(b,i){b.addEventListener('click',function(){railTouched[3]=true;go(i)})});
  // walk stage by stage toward the target, so FROM → TO plays as a short process
  function walkTo(target){
    stop();if(cur===target)return;
    if(state.rm){go(target,true);return}
    play.setAttribute('aria-pressed','true');$('use',play).setAttribute('href','#i-pause');$('span',play).textContent='Pause';
    go(cur+(target>cur?1:-1),true);
    timer=setInterval(function(){if(cur===target){stop();return}go(cur+(target>cur?1:-1),true)},1500);
  }
  railBind(3,function(side){walkTo(side==='to'?4:0)});
  play.addEventListener('click',function(){
    railTouched[3]=true;
    if(timer){stop();return}
    play.setAttribute('aria-pressed','true');$('use',play).setAttribute('href','#i-pause');$('span',play).textContent='Pause';
    go(cur>=4?0:cur+1,true);
    timer=setInterval(function(){if(cur>=4){stop();return}go(cur+1,true)},2800);
  });
  draw(0);
})();

/* 04 · manual → animated walkthrough to a dashboard */
(function(){
  var st=$('.st'),scr=$('.st-screen',st),cur=$('.sc-cursor',st),cap=$('.st-caption',st),pb=$('.st-play',st),prog=$('.st-progress',st),thumbs=$$('.st-board button',st);
  var caps=['1 · Open Atlas Insights','2 · Choose the dashboard you need','3 · Check what each metric means in the data dictionary','4 · Pick the metrics that matter','5 · View the story in one clear dashboard'],N=caps.length,DUR=3600;
  var scene=0,playing=!state.rm,t0=0,elapsed=0,raf=null,inView=false;
  function show(k){scene=k;scr.setAttribute('data-scene',k);cap.textContent=caps[k];thumbs.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===k))});cur.classList.remove('clk');void cur.offsetWidth;if(k<4)cur.classList.add('clk')}
  function setPlaying(v){playing=v;pb.setAttribute('aria-pressed',String(v));pb.setAttribute('aria-label',v?'Pause walkthrough':'Play walkthrough');$('use',pb).setAttribute('href',v?'#i-pause':'#i-play');if(v){t0=performance.now()-elapsed;loop()}}
  function loop(){if(raf)return;raf=requestAnimationFrame(function step(now){raf=null;if(!playing||!inView||st.getAttribute('data-view')!=='after')return;elapsed=now-t0;if(elapsed>=DUR){elapsed=0;t0=now;show((scene+1)%N)}prog.style.setProperty('--sp',(elapsed/DUR).toFixed(3));raf=requestAnimationFrame(step)})}
  function view(v){st.setAttribute('data-view',v);railSet(4,v==='after'?1:0);if(v==='after'){elapsed=0;t0=performance.now();show(0);prog.style.setProperty('--sp','0');if(playing)loop()}}
  pb.addEventListener('click',function(){setPlaying(!playing)});
  thumbs.forEach(function(b,i){b.addEventListener('click',function(){elapsed=0;t0=performance.now();show(i);prog.style.setProperty('--sp','0');if(playing)loop()})});
  railBind(4,function(side){view(side==='to'?'after':'before')});
  pb.setAttribute('aria-pressed',String(playing));if(!playing){$('use',pb).setAttribute('href','#i-play');pb.setAttribute('aria-label','Play walkthrough')}
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){inView=es[0].isIntersecting;if(inView&&playing){t0=performance.now()-elapsed;loop()}},{threshold:.35}).observe(st)}else inView=true;
  show(0);railSet(4,0);
})();
