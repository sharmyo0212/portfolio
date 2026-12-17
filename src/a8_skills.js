/* ---------- skills: instrument cluster ---------- */
(function(){
  var CATS=[
    {n:'UX & Product Design',t:'UX & Product',s:'UX & PRODUCT',k:'UX',items:['User experience design','User interface design','Product thinking','Information architecture','Wireframing','Prototyping','Design systems','User journey mapping']},
    {n:'Research & Strategy',t:'Research',s:'RESEARCH',k:'RESEARCH',items:['User interviews','UX research','Co-design','Usability testing','UAT','Research synthesis','Business analysis','Requirements gathering']},
    {n:'Data & Analytics',t:'Data',s:'DATA',k:'DATA',items:['Dashboard design','Data visualisation','Marketing analytics','Reporting experiences','Insight storytelling','Product analytics UX']},
    {n:'AI & Innovation',t:'AI',s:'AI',k:'AI',items:['AI agent experiences','Conversational UX','Prompt design','AI workflow exploration','Agent testing','AI adoption enablement']},
    {n:'Visual & Motion',t:'Visual & Motion',s:'VISUAL & MOTION',k:'MOTION',items:['Graphic design','Motion graphics','Video editing','Animation','Visual storytelling','Product explainers','Training content']}
  ];
  var svg=$('.gauge'),segG=$('.g-segs',svg),tickG=$('.g-ticks',svg),labG=$('.g-labels',svg),needle=$('.g-needle',svg),num=$('.g-num',svg),capT=$('.g-cap',svg),gears=$('.gears'),panel=$('#gear-panel');
  var NS='http://www.w3.org/2000/svg',C=200,R=150,START=-135,SW=54;
  function pt(a,r){var rad=a*Math.PI/180;return [C+r*Math.sin(rad),C-r*Math.cos(rad)]}
  function arc(a0,a1,r){var p0=pt(a0,r),p1=pt(a1,r);return 'M'+p0[0].toFixed(2)+' '+p0[1].toFixed(2)+' A'+r+' '+r+' 0 '+(a1-a0>180?1:0)+' 1 '+p1[0].toFixed(2)+' '+p1[1].toFixed(2)}
  CATS.forEach(function(c,i){
    var a0=START+i*SW+1.8,a1=START+(i+1)*SW-1.8,p=doc.createElementNS(NS,'path');p.setAttribute('d',arc(a0,a1,R));segG.appendChild(p);
    var lp=pt(START+i*SW+SW/2,174),t=doc.createElementNS(NS,'text');t.setAttribute('x',lp[0].toFixed(1));t.setAttribute('y',(lp[1]+4).toFixed(1));t.setAttribute('text-anchor','middle');t.textContent=c.k;labG.appendChild(t);
  });
  for(var a=START;a<=START+270.01;a+=6.75){var maj=Math.abs(((a-START)/SW)-Math.round((a-START)/SW))<.01,p0=pt(a,maj?124:130),p1=pt(a,138),l=doc.createElementNS(NS,'line');l.setAttribute('x1',p0[0].toFixed(1));l.setAttribute('y1',p0[1].toFixed(1));l.setAttribute('x2',p1[0].toFixed(1));l.setAttribute('y2',p1[1].toFixed(1));if(maj)l.setAttribute('class','major');tickG.appendChild(l)}
  var segs=$$('path',segG),labs=$$('text',labG),btns=[];
  CATS.forEach(function(c,i){var b=doc.createElement('button');b.type='button';b.setAttribute('role','tab');b.id='gear-'+i;b.setAttribute('aria-controls','gear-panel');b.innerHTML='<span>0'+(i+1)+'</span>'+c.t;b.setAttribute('aria-label',c.n);b.addEventListener('click',function(){select(i,true)});gears.appendChild(b);btns.push(b)});
  gears.addEventListener('keydown',function(e){var i=btns.indexOf(doc.activeElement);if(i<0)return;var k=e.key,n=null;if(k==='ArrowDown'||k==='ArrowRight')n=(i+1)%5;else if(k==='ArrowUp'||k==='ArrowLeft')n=(i+4)%5;else if(k==='Home')n=0;else if(k==='End')n=4;if(n!==null){e.preventDefault();select(n,true);btns[n].focus()}});
  function select(i,user){
    btns.forEach(function(b,j){b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1});
    segs.forEach(function(s,j){s.classList.toggle('on',j<=i)});labs.forEach(function(t,j){t.classList.toggle('on',j===i)});
    needle.style.setProperty('--ang',(START+i*SW+SW/2)+'deg');
    num.textContent='0'+(i+1);capT.textContent=CATS[i].s;
    panel.setAttribute('aria-labelledby','gear-'+i);
    panel.innerHTML='<ul>'+CATS[i].items.map(function(x,k){return '<li style="--i:'+k+'">'+x+'</li>'}).join('')+'</ul>';
    if(user&&sound.on)sound.ui(1.2+i*.08);
  }
  select(0,false);
})();
