/* ---------- the journey: pseudo-3D road from Indore to Novartis ---------- */
var J=(function(){
  var sec=$('#journey'),stage=$('.j-stage'),cv=$('#journey-canvas'),g=cv.getContext('2d'),bikeEl=$('.j-bike'),cards=$$('.j-card'),navBtns=$$('.j-nav button');
  var SEG=200,ROADW=1350,CAMH=1050,CD=1/Math.tan(50*Math.PI/180),LANES=3;
  var STOPS=[70,310,550,790,1030],N=1300,DRAW=170,HZ=.5,CXF=.62;
  var jWheel=0,W=0,H=0,dpr=1,segs=[],z=0,tz=0,vz=0,lastZ=0,speed=0,streaks=[],lean=0,skyOff=0,active=-1,sel=0,raf=null,flatSel=0,lastT=0,visible=false;
  var ZONES=[
    {name:'Indore',sky:['#070605','#140f0b','#2c1d12'],glow:[232,160,72,.10],stars:1,grass:['#100e0b','#13100c'],road:['#1a1714','#1d1a16'],rumble:['#26211b','#4d4232'],lane:'#c9b48a',fog:'#22180f',tree:'#0d0b08',lamp:1,sky2:'town'},
    {name:'ETV Bharat',sky:['#090706','#1a130d','#38261a'],glow:[240,140,70,.10],stars:.7,grass:['#110f0c','#14110d'],road:['#1c1916','#1f1b17'],rumble:['#28231c','#524636'],lane:'#d0bb90',fog:'#2b1e14',tree:'#0f0c09',lamp:1,sky2:'city'},
    {name:'Tech Mahindra',sky:['#0c0907','#251a12','#4e3422'],glow:[236,150,80,.14],stars:.4,grass:['#13110d','#16130f'],road:['#1e1b17','#221e19'],rumble:['#2b251d','#5a4b38'],lane:'#d8c49a',fog:'#3c2a19',tree:'#100e0a',lamp:1,sky2:'tech'},
    {name:'Infor',sky:['#1a120c','#4c3120','#c07a3c'],glow:[244,160,80,.3],stars:.1,grass:['#1f1a12','#231d15'],road:['#2a251f','#2e2822'],rumble:['#373027','#6e5f49'],lane:'#e6d3a8',fog:'#6c4a2b',tree:'#1a150e',lamp:0,sky2:'highrise'},
    {name:'Novartis',sky:['#2a1a10','#7c4b26','#F2A84C'],glow:[252,184,96,.5],stars:0,grass:['#2a2216','#30271a'],road:['#332d26','#38312a'],rumble:['#423a30','#8a7656'],lane:'#f4e6c4',fog:'#b2824e',tree:'#211a10',lamp:0,sky2:'campus'}
  ];

  ZONES.forEach(function(Z){['sky','grass','road','rumble'].forEach(function(k){Z[k+'C']=Z[k].map(hex)});Z.laneC=hex(Z.lane);Z.fogC=hex(Z.fog);Z.treeC=hex(Z.tree)});
  var stopZ=STOPS.map(function(s){return s*SEG}),startZ=(STOPS[0]-50)*SEG,endZ=(STOPS[4]+60)*SEG;
  var mids=[];for(var i=0;i<4;i++)mids.push((stopZ[i]+stopZ[i+1])/2);
  function zoneAtZ(zz){var k=0;for(var i=0;i<4;i++)if(zz>mids[i])k=i+1;return k}
  function blendAt(zz){for(var i=0;i<4;i++){var t=smooth(mids[i]-45*SEG,mids[i]+45*SEG,zz);if(t>0&&t<1)return {a:i,b:i+1,t:t}}return {a:zoneAtZ(zz),b:zoneAtZ(zz),t:0}}

  /* build the road */
  (function build(){
    var r=seeded(5);
    for(var i=0;i<N;i++){
      var near=1e9;STOPS.forEach(function(s){near=Math.min(near,Math.abs(i-(s+4)))});
      var damp=smooth(14,40,near);
      var c=(2.4*Math.sin(i/41+1.3)+1.6*Math.sin(i/97+.4)+.8*Math.sin(i/23))*damp;
      var y=(700*Math.sin(i/73)+420*Math.sin(i/151+2))*(.35+.65*damp);
      segs.push({i:i,curve:c,y:y,sprites:[],zone:zoneAtZ(i*SEG)});
    }
    for(i=0;i<N;i++){var s=segs[i];s.y2=segs[(i+1)%N].y}
    for(i=8;i<N-4;i++){
      var Z=segs[i].zone,nearStop=STOPS.some(function(st){return i>st-6&&i<st+40});
      if(Z===0){if(i%11===0)segs[i].sprites.push({t:'tree',o:-1.6-r()*1.4,s:.9+r()*.4});if(i%14===7&&!nearStop)segs[i].sprites.push({t:'lamp',o:1.25});if(i%17===3)segs[i].sprites.push({t:'house',o:-3.2-r(),s:.8+r()*.5});if(i%19===9&&!nearStop)segs[i].sprites.push({t:'house',o:3+r(),s:.8+r()*.5})}
      if(Z===1){if(i%8===0){segs[i].sprites.push({t:'lamp',o:-1.2});if(!nearStop)segs[i].sprites.push({t:'lamp',o:1.2})}if(i%13===5)segs[i].sprites.push({t:'block',o:-3-r()*1.5,s:.9+r()*.8});if(i%15===8&&!nearStop)segs[i].sprites.push({t:'block',o:3.2+r()*1.5,s:.9+r()*.8})}
      if(Z===2){if(i%10===0)segs[i].sprites.push({t:'lamp',o:-1.25});if(i%5===0&&!nearStop)segs[i].sprites.push({t:'post',o:1.15});if(i%23===11)segs[i].sprites.push({t:'block',o:-4-r()*2,s:1.2+r()})}
      var nearHQ=STOPS.some(function(st){return i>st-16&&i<st+52});
      if(Z===3){if(i%7===0&&!nearHQ)segs[i].sprites.push({t:'tower',o:-3.3-r()*2.4,s:.8+r()*.6,v:r()});if(i%9===4&&!nearStop&&!nearHQ)segs[i].sprites.push({t:'tower',o:3.3+r()*2.2,s:.7+r()*.6,v:r()});if(i%10===5&&!nearHQ)segs[i].sprites.push({t:'lamp',o:-1.25});if(i%10===0&&!nearStop)segs[i].sprites.push({t:'lamp',o:1.25})}
      if(Z===4){if(i%5===0&&!nearHQ)segs[i].sprites.push({t:'tower',o:-3.2-r()*2.6,s:.9+r()*.7,v:r()});if(i%6===3&&!nearStop&&!nearHQ)segs[i].sprites.push({t:'tower',o:3.2+r()*2.6,s:.8+r()*.7,v:r()});if(i%8===2&&!nearHQ)segs[i].sprites.push({t:'lamp',o:-1.25});if(i%8===6&&!nearStop)segs[i].sprites.push({t:'lamp',o:1.25})}
    }
    STOPS.forEach(function(s,k){segs[s+28].sprites.push({t:'sign',o:1.55,k:k})});
    [3,4].forEach(function(k){segs[STOPS[k]+50].sprites.push({t:'hq',o:-2.3,k:k,s:1})});
  })();

  /* skyline layers, cached per zone */
  var skyCache={},FONT=getComputedStyle(body).fontFamily;
  function buildSky(){
    skyCache={};
    ZONES.forEach(function(Z,zi){
      var w=Math.round(W*1.6),h=Math.round(H*.32),c=doc.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d'),r=seeded(100+zi*7),i,bx;
      function ridge(col,amp,base,f){x.fillStyle=col;x.beginPath();x.moveTo(0,h);for(var j=0;j<=60;j++){var t=j/60;x.lineTo(t*w,h-base-amp*(.5+.5*Math.sin(t*Math.PI*f+zi)*Math.sin(t*Math.PI*f*.37+1)))}x.lineTo(w,h);x.closePath();x.fill()}
      if(Z.sky2==='town'){ridge('#1c1610',h*.25,h*.05,6);bx=0;while(bx<w){var bw=14+r()*40,bh=8+r()*h*.16;x.fillStyle='#0f0c09';x.fillRect(bx,h-bh,bw,bh);if(r()<.18){x.beginPath();x.arc(bx+bw/2,h-bh,bw*.32,Math.PI,0);x.fill()}if(r()<.08){x.fillRect(bx+bw*.4,h-bh-h*.12,3,h*.12);x.fillRect(bx+bw*.4-6,h-bh-h*.14,15,8)}for(i=0;i<3;i++)if(r()<.5){x.fillStyle='rgba(240,170,80,'+(.35+r()*.4).toFixed(2)+')';x.fillRect(bx+3+r()*(bw-6),h-bh+3+r()*(bh-6),2,2)}bx+=bw+r()*10}}
      if(Z.sky2==='city'){ridge('#1e1711',h*.2,h*.08,4);bx=0;while(bx<w){var cw=18+r()*46,ch=h*(.18+r()*.55);x.fillStyle='#120e0b';x.fillRect(bx,h-ch,cw,ch);x.fillStyle='rgba(246,200,130,.5)';for(var yy=h-ch+5;yy<h-4;yy+=7)for(var xx=bx+4;xx<bx+cw-4;xx+=6)if(r()<.16)x.fillRect(xx,yy,2,3);bx+=cw+2+r()*6}
        var tx=w*.3;x.strokeStyle='#130f0b';x.lineWidth=2;x.beginPath();x.moveTo(tx-16,h);x.lineTo(tx,h*.08);x.lineTo(tx+16,h);x.stroke();for(i=1;i<8;i++){var yy2=h-i*(h*.9/8);x.beginPath();x.moveTo(tx-16*(1-i/8.5),yy2);x.lineTo(tx+16*(1-i/8.5),yy2);x.stroke()}x.fillStyle='#f0792b';x.beginPath();x.arc(tx,h*.08,3,0,7);x.fill()}
      if(Z.sky2==='tech'){ridge('#2c2016',h*.3,h*.04,3);bx=w*.05;while(bx<w){if(r()<.55){var tw=16+r()*26,th=h*(.3+r()*.6);var gr=x.createLinearGradient(bx,0,bx+tw,0);gr.addColorStop(0,'#1e1711');gr.addColorStop(1,'#2a2016');x.fillStyle=gr;x.fillRect(bx,h-th,tw,th);x.fillStyle='rgba(212,180,130,.16)';for(var vx=bx+4;vx<bx+tw-2;vx+=5)x.fillRect(vx,h-th+4,1,th-6)}bx+=30+r()*70}
        x.fillStyle='#1a140e';x.fillRect(0,h*.82,w,4);for(i=0;i<w;i+=90)x.fillRect(i,h*.82,5,h*.18)}
      if(Z.sky2==='highrise'||Z.sky2==='campus'){var nov=Z.sky2==='campus';
        var hz=x.createLinearGradient(0,h*.3,0,h);hz.addColorStop(0,'rgba(0,0,0,0)');hz.addColorStop(1,nov?'rgba(120,74,36,.35)':'rgba(90,56,30,.35)');
        bx=0;while(bx<w){var fw=18+r()*38,fh=h*(.22+r()*(nov?.45:.38));x.fillStyle=nov?'#8a5a32':'#6a4428';x.fillRect(bx,h-fh,fw,fh);bx+=fw+r()*6}
        bx=-8;while(bx<w){var tw2=24+r()*46,th2=h*(.32+r()*(nov?.62:.55));var g2=x.createLinearGradient(bx,0,bx+tw2,0);g2.addColorStop(0,'#1a120c');g2.addColorStop(.72,'#2a1c12');g2.addColorStop(1,nov?'#9a6234':'#7a4c28');x.fillStyle=g2;
          if(r()<.25){x.beginPath();x.moveTo(bx,h);x.lineTo(bx,h-th2*.9);x.lineTo(bx+tw2,h-th2);x.lineTo(bx+tw2,h);x.closePath();x.fill()}else x.fillRect(bx,h-th2,tw2,th2);
          if(r()<.3)x.fillRect(bx+tw2*.3,h-th2-h*.04,tw2*.4,h*.04);
          if(r()<.22){x.fillRect(bx+tw2*.5-1,h-th2-h*.12,2,h*.12);x.fillStyle='#ff5a3a';x.fillRect(bx+tw2*.5-1.5,h-th2-h*.12,3,3)}
          x.fillStyle='rgba(255,200,128,.5)';for(var wy=h-th2+6;wy<h-4;wy+=6)for(var wx=bx+4;wx<bx+tw2-4;wx+=5)if(r()<.2)x.fillRect(wx,wy,2,2.4);
          x.fillStyle='rgba(255,214,150,.16)';x.fillRect(bx+tw2-3,h-th2,2,th2);
          bx+=tw2+3+r()*9}
        var lw=w*(nov?.055:.05),lh=h*(nov?.97:.9),lx=w*(nov?.62:.38),lg2=x.createLinearGradient(lx,0,lx+lw,0);lg2.addColorStop(0,'#160f0a');lg2.addColorStop(.6,'#2e2014');lg2.addColorStop(1,'#c08446');x.fillStyle=lg2;x.fillRect(lx,h-lh,lw,lh);
        x.fillStyle='rgba(255,214,150,.22)';for(var vx2=lx+5;vx2<lx+lw-3;vx2+=6)x.fillRect(vx2,h-lh+h*.08,1,lh-h*.08);
        x.fillStyle='#0f0a07';x.fillRect(lx-lw*.15,h-lh,lw*1.3,h*.07);x.fillStyle='#F6C77A';x.font='700 '+Math.round(h*.045)+'px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(nov?'NOVARTIS':'INFOR',lx+lw/2,h-lh+h*.037,lw*1.2);x.textAlign='left';
        x.fillStyle=hz;x.fillRect(0,0,w,h)}
      skyCache[zi]=c;
    });
  }
  var stars=[];(function(){var r=seeded(3);for(var i=0;i<140;i++)stars.push([r(),r()*.9,r()*1.2+.3,r()])})();

  function resize(){
    var flat=isFlat();
    dpr=Math.min(window.devicePixelRatio||1,isSmall()?1.25:1.75);
    W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;
    cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);g.setTransform(dpr,0,0,dpr,0,0);
    CXF=flat?.5:(W<=720?.5:(W<1100?.56:.62));
    HZ=flat?.46:(W<=720?.56:.5);
    DRAW=isSmall()?100:170;
    bikeEl.style.setProperty('--bx',(CXF*100)+'%');
    buildSky();
  }
  function project(p,camX,camY,camZ){p.cz=p.wz-camZ;p.sc=CD/p.cz;p.sx=Math.round(W*CXF+p.sc*(p.wx-camX)*W/2);p.sy=Math.round(H*HZ-p.sc*(p.wy-camY)*H/2);p.sw=Math.round(p.sc*ROADW*W/2)}
  function quad(x1,y1,w1,x2,y2,w2,col){g.fillStyle=col;g.beginPath();g.moveTo(x1-w1,y1);g.lineTo(x2-w2,y2);g.lineTo(x2+w2,y2);g.lineTo(x1+w1,y1);g.closePath();g.fill()}
  function zc(B,key,idx){var a=ZONES[B.a][key+'C'],b=ZONES[B.b][key+'C'];return idx==null?mix(a,b,B.t):mix(a[idx],b[idx],B.t)}

  function drawSprite(sp,x,y,s,fog,B,clipY,al){
    var fc=zc(B,'fog');g.save();g.globalAlpha=al;g.beginPath();g.rect(0,0,W,clipY);g.clip();
    var tc=rgb(mix(zc(B,'tree'),fc,fog));
    if(sp.t==='tree'){var h=2100*s*sp.s,w=h*.55;g.fillStyle=rgb(mix([22,18,14],fc,fog));g.fillRect(x-w*.05,y-h*.4,w*.1,h*.4);g.fillStyle=tc;g.beginPath();g.ellipse(x,y-h*.62,w*.5,h*.38,0,0,7);g.fill()}
    else if(sp.t==='pine'){var h2=3200*s*sp.s,w2=h2*.42;g.fillStyle=tc;for(var k=0;k<3;k++){var yb=y-h2*(.15+k*.25),wb=w2*(1-k*.25);g.beginPath();g.moveTo(x-wb/2,yb);g.lineTo(x,yb-h2*.45);g.lineTo(x+wb/2,yb);g.closePath();g.fill()}}
    else if(sp.t==='rock'){var h3=700*s*sp.s;g.fillStyle=rgb(mix([50,44,38],fc,fog));g.beginPath();g.moveTo(x-h3,y);g.lineTo(x-h3*.6,y-h3*.7);g.lineTo(x+h3*.2,y-h3);g.lineTo(x+h3*.9,y-h3*.4);g.lineTo(x+h3,y);g.closePath();g.fill()}
    else if(sp.t==='lamp'){var h4=2700*s,dir=sp.o<0?1:-1;g.strokeStyle=rgb(mix([46,40,34],fc,fog*.8));g.lineWidth=Math.max(1,70*s);g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h4);g.lineTo(x+dir*h4*.22,y-h4*1.02);g.stroke();var lx=x+dir*h4*.22,ly=y-h4;var lg=g.createRadialGradient(lx,ly,0,lx,ly,h4*.16);lg.addColorStop(0,'rgba(255,226,180,'+(.55*(1-fog)).toFixed(3)+')');lg.addColorStop(1,'rgba(255,226,180,0)');g.fillStyle=lg;g.fillRect(lx-h4*.16,ly-h4*.16,h4*.32,h4*.32);g.fillStyle='rgba(255,240,215,'+(1-fog*.8).toFixed(3)+')';g.fillRect(lx-Math.max(1,90*s),ly,Math.max(2,180*s),Math.max(1,40*s))}
    else if(sp.t==='post'){var h5=500*s;g.fillStyle=rgb(mix([205,192,168],fc,fog));g.fillRect(x-30*s,y-h5,60*s,h5);g.fillStyle='rgba(240,170,80,'+(1-fog).toFixed(3)+')';g.fillRect(x-30*s,y-h5,60*s,h5*.18)}
    else if(sp.t==='house'){var h6=1500*s*sp.s,w6=h6*1.4;g.fillStyle=rgb(mix([18,14,10],fc,fog*.9));g.fillRect(x-w6/2,y-h6,w6,h6);g.beginPath();g.moveTo(x-w6*.56,y-h6);g.lineTo(x,y-h6*1.45);g.lineTo(x+w6*.56,y-h6);g.closePath();g.fill();g.fillStyle='rgba(240,170,80,'+(.75*(1-fog)).toFixed(3)+')';g.fillRect(x-w6*.25,y-h6*.6,w6*.14,h6*.22);g.fillRect(x+w6*.1,y-h6*.6,w6*.14,h6*.22)}
    else if(sp.t==='block'){var h7=5200*s*sp.s,w7=h7*.45;g.fillStyle=rgb(mix([20,16,12],fc,fog*.9));g.fillRect(x-w7/2,y-h7,w7,h7);g.fillStyle='rgba(246,200,130,'+(.55*(1-fog)).toFixed(3)+')';var cw=Math.max(1,w7*.08);for(var yy=y-h7+w7*.1;yy<y-w7*.1;yy+=w7*.16)for(var xx=x-w7*.38;xx<x+w7*.38;xx+=w7*.19)if(((xx*7+yy*3)|0)%5<2)g.fillRect(xx,yy,cw,cw*1.3)}
    else if(sp.t==='tower'||sp.t==='hq'){var hq=sp.t==='hq',h8=(hq?5600:8200)*s*sp.s,w8=h8*(hq?.46:.3+(sp.v||0)*.12),side=sp.o<0?1:-1,x0=x-w8/2,y0=y-h8;
      var gl=g.createLinearGradient(x0,0,x0+w8,0),da=rgb(mix([24,17,12],fc,fog*.85)),li=rgb(mix(hq&&sp.k===4?[176,112,58]:[120,78,42],fc,fog*.7));
      if(side>0){gl.addColorStop(0,da);gl.addColorStop(.7,da);gl.addColorStop(1,li)}else{gl.addColorStop(0,li);gl.addColorStop(.3,da);gl.addColorStop(1,da)}
      g.fillStyle=gl;g.fillRect(x0,y0,w8,h8);
      if(!hq&&(sp.v||0)>.6){g.fillStyle=da;g.fillRect(x0+w8*.3,y0-h8*.05,w8*.4,h8*.05)}
      if(w8>12){var near=clamp((w8/W-.12)/.25,0,1),cols=hq?8:6,cwid=w8*.76/cols,rs=Math.max(2,w8*.075),lit=(hq?.5:.38)*(1-fog)*(1-near*.75);
        if(w8<W*.45&&lit>.02){g.fillStyle='rgba(255,204,132,'+lit.toFixed(3)+')';var seed=(sp.v||.5)*97;
          for(var ry=y0+rs;ry<y-rs*.6;ry+=rs){if(ry<-rs)continue;if(ry>H)break;for(var cx=0;cx<cols;cx++){var hsh=Math.sin(seed+cx*12.9+ry/rs*1.7)*43758.5;if(hsh-Math.floor(hsh)<.3)g.fillRect(x0+w8*.12+cx*cwid,ry,cwid*.5,rs*.38)}}}
        g.fillStyle='rgba(255,220,170,'+(.06*(1-fog)).toFixed(3)+')';for(var mx=1;mx<cols;mx++)g.fillRect(x0+w8*.12+mx*cwid-cwid*.25,y0,Math.max(1,w8*.006),h8)}
      if(hq&&w8>24){g.fillStyle=rgb(mix([14,10,7],fc,fog*.6));g.fillRect(x0-w8*.06,y0,w8*1.12,h8*.1);g.fillStyle='rgba(246,199,122,'+(1-fog*.7).toFixed(3)+')';g.font='700 '+Math.round(h8*.062)+'px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(ZONES[sp.k].name.toUpperCase(),x,y0+h8*.052,w8*1.02);g.textAlign='left'}}
    else if(sp.t==='sign'){var hp=1500*s,bw=2300*s,bh=780*s,bx=x-bw*.15,by=y-hp-bh;
      g.fillStyle=rgb(mix([70,62,52],fc,fog*.6));g.fillRect(bx+bw*.12,by+bh,Math.max(1,70*s),hp);g.fillRect(bx+bw*.82,by+bh,Math.max(1,70*s),hp);
      g.fillStyle=rgb(mix([242,234,218],fc,fog*.5));g.fillRect(bx,by,bw,bh);
      g.fillStyle='#D4A452';g.fillRect(bx,by,bw*.06,bh);
      if(bw>40){g.fillStyle='#0A0908';g.font='600 '+Math.round(bh*.36)+'px '+FONT;g.textBaseline='middle';g.fillText(ZONES[sp.k].name.toUpperCase(),bx+bw*.12,by+bh*.42,bw*.84);g.font='600 '+Math.round(bh*.18)+'px '+FONT;g.fillStyle='rgba(10,9,8,.6)';g.fillText(sp.k===0?'THE JOURNEY BEGINS':'NEXT CHAPTER',bx+bw*.12,by+bh*.76,bw*.84)}}
    g.restore();
  }

  (function(){var r=seeded(77);for(var i=0;i<46;i++)streaks.push({a:r()*Math.PI*2,r:r(),l:.04+r()*.08,w:.6+r()*.9})})();
  function stepStreaks(dt){var v=Math.abs(speed);streaks.forEach(function(st){st.r+=dt*v*.006*(.35+st.r);if(st.r>1.25)st.r=.12+Math.random()*.15})}
  function drawStreaks(){
    if(isFlat()||state.rm)return;var a=clamp((Math.abs(speed)-14)/110,0,.32);if(a<=.01)return;
    var cx=W*CXF,cy=H*HZ,R=Math.hypot(W,H)*.7;g.lineCap='round';
    streaks.forEach(function(st){var ca=Math.cos(st.a),sa=Math.sin(st.a);if(sa<-.25)return;var r0=st.r*R,r1=(st.r+st.l*(1+Math.abs(speed)/80))*R;
      g.strokeStyle='rgba(250,232,200,'+(a*Math.min(1,st.r*1.6)).toFixed(3)+')';g.lineWidth=st.w;g.beginPath();g.moveTo(cx+ca*r0,cy+sa*r0*.7);g.lineTo(cx+ca*r1,cy+sa*r1*.7);g.stroke()});
  }
  function render(){
    if(!W||!H)return;
    var B=blendAt(z),A=ZONES[B.a],Bz=ZONES[B.b];
    // sky
    var sg=g.createLinearGradient(0,0,0,H*HZ);
    sg.addColorStop(0,rgb(zc(B,'sky',0)));sg.addColorStop(.6,rgb(zc(B,'sky',1)));sg.addColorStop(1,rgb(zc(B,'sky',2)));
    g.fillStyle=sg;g.fillRect(0,0,W,H*HZ+2);
    var st=lerp(A.stars,Bz.stars,B.t);if(st>.02)for(var i=0;i<stars.length;i++){var s=stars[i];g.fillStyle='rgba(250,236,210,'+(st*.7*(.3+s[3]*.7)).toFixed(3)+')';g.fillRect(s[0]*W,s[1]*H*HZ*.9,s[2],s[2])}
    var gl=[lerp(A.glow[0],Bz.glow[0],B.t),lerp(A.glow[1],Bz.glow[1],B.t),lerp(A.glow[2],Bz.glow[2],B.t)],ga=lerp(A.glow[3],Bz.glow[3],B.t);
    var gx=W*.72,gy=H*HZ,rg=g.createRadialGradient(gx,gy,0,gx,gy,W*.7);rg.addColorStop(0,rgb(gl,ga));rg.addColorStop(1,rgb(gl,0));g.fillStyle=rg;g.fillRect(0,0,W,H*HZ+2);
    if(B.b===4&&B.t>.3||B.a===4){var sa=B.a===4?1:(B.t-.3)/.7;g.fillStyle='rgba(250,226,190,'+(sa*.9).toFixed(3)+')';g.beginPath();g.arc(gx,gy-H*.04,Math.min(W,H)*.03,0,7);g.fill()}
    // skyline (cross-fades between chapters)
    var sw=W*1.6,off=((skyOff%sw)+sw)%sw;
    function layer(zi,a){var c=skyCache[zi];if(!c||a<=0)return;g.globalAlpha=a;var y=H*HZ-c.height+2;g.drawImage(c,-off,y,sw,c.height);g.drawImage(c,sw-off,y,sw,c.height);g.globalAlpha=1}
    layer(B.a,1);if(B.t>0)layer(B.b,B.t);
    var fc=zc(B,'fog');var hf=g.createLinearGradient(0,H*HZ-H*.06,0,H*HZ+2);hf.addColorStop(0,rgb(fc,0));hf.addColorStop(1,rgb(fc,.55));g.fillStyle=hf;g.fillRect(0,H*HZ-H*.06,W,H*.06+2);
    // ground under the horizon
    g.fillStyle=rgb(mix(zc(B,'grass',0),fc,.6));g.fillRect(0,H*HZ,W,H*(1-HZ));
    // road
    var base=segs[Math.floor(z/SEG)%N],pct=(z%SEG)/SEG,camY=CAMH+lerp(base.y,base.y2,pct),x=0,dx=-(base.curve*pct),maxy=H;
    var gA=rgb(zc(B,'grass',0)),cols={};
    var drawn=[];
    for(var n=0;n<DRAW;n++){
      var sgm=segs[(base.i+n)%N],looped=sgm.i<base.i,cz=z-(looped?N*SEG:0);
      var p1={wx:0,wy:sgm.y,wz:sgm.i*SEG},p2={wx:0,wy:sgm.y2,wz:(sgm.i+1)*SEG};
      project(p1,-x,camY,cz);project(p2,-x-dx,camY,cz);
      x+=dx;dx+=sgm.curve;
      var fog=clamp(1-Math.exp(-Math.pow(n/DRAW*2.2,2)),0,1);
      sgm._p1=p1;sgm._fog=fog;sgm._clip=maxy;
      if(p1.cz<=CD||p2.sy>=p1.sy||p2.sy>=maxy)continue;
      var alt=(Math.floor(sgm.i/3)%2);
      var grass=mix(zc(B,'grass',alt),fc,fog),road=mix(zc(B,'road',alt),fc,fog),rum=mix(zc(B,'rumble',alt),fc,fog);
      g.fillStyle=rgb(grass);g.fillRect(0,p2.sy,W,p1.sy-p2.sy+1);
      var r1=p1.sw/9,r2=p2.sw/9;
      quad(p1.sx,p1.sy,p1.sw+r1,p2.sx,p2.sy,p2.sw+r2,rgb(rum));
      quad(p1.sx,p1.sy,p1.sw,p2.sx,p2.sy,p2.sw,rgb(road));
      if(alt){var l1=p1.sw/55,l2=p2.sw/55,lc=rgb(mix(zc(B,'lane'),fc,fog),.85);
        for(var ln=1;ln<LANES;ln++){var lx1=p1.sx-p1.sw+2*p1.sw*ln/LANES,lx2=p2.sx-p2.sw+2*p2.sw*ln/LANES;quad(lx1,p1.sy,l1,lx2,p2.sy,l2,lc)}}
      maxy=p1.sy;drawn.push(sgm);
    }
    // sprites back to front
    for(n=DRAW-1;n>0;n--){
      var sg2=segs[(base.i+n)%N];if(!sg2._p1||!sg2.sprites.length)continue;var p=sg2._p1;if(p.cz<=CD)continue;
      for(var k=0;k<sg2.sprites.length;k++){var sp=sg2.sprites[k];var sx=p.sx+p.sc*sp.o*ROADW*W/2;drawSprite(sp,sx,p.sy,p.sc*W/2,sg2._fog,B,sg2._clip,sp.t==='sign'?1:smooth(2,14,n))}
    }
    // gentle vignette of headlight on the road
    if(!isFlat()){var hl=g.createRadialGradient(W*CXF,H*.86,0,W*CXF,H*.86,W*.24);hl.addColorStop(0,'rgba(255,226,170,.12)');hl.addColorStop(1,'rgba(255,226,170,0)');g.fillStyle=hl;g.fillRect(0,H*.6,W,H*.4)}
    drawStreaks();
  }

  /* scroll → road position, with gentle stops at each chapter */
  var stopP=[.1,.3,.5,.7,.9];
  function targetForP(p){
    if(p<=stopP[0])return lerp(startZ,stopZ[0],smooth(0,.85,p/stopP[0]));
    if(p>=stopP[4])return lerp(stopZ[4],endZ,smooth(.15,1,(p-stopP[4])/(1-stopP[4])));
    var i=Math.min(3,Math.floor((p-.1)/.2)),f=(p-stopP[i])/.2;
    return lerp(stopZ[i],stopZ[i+1],smooth(.24,.76,f));
  }
  function progress(){var top=topOf(sec),h=sec.offsetHeight-window.innerHeight;return clamp((window.pageYOffset-top)/Math.max(1,h),0,1)}
  function setActive(k){
    if(k===active)return;active=k;
    cards.forEach(function(c,i){c.classList.toggle('on',i===k)});
    navBtns.forEach(function(b,i){if(i===k)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');b.classList.toggle('past',k>=0&&i<k)});
  }
  function frame(now){
    raf=null;
    var dt=lastT?Math.min(.05,(now-lastT)/1000):.016;lastT=now;
    var prev=z,OM=6.2;
    // critically damped spring: the camera glides after the scroll position instead of snapping to it
    vz+=((tz-z)*OM*OM-vz*2*OM)*dt;z+=vz*dt;
    if(Math.abs(tz-z)<2&&Math.abs(vz)<40){z=tz;vz=0}
    var v=(z-prev)/dt/SEG;speed=lerp(speed,v,.2);
    var seg=segs[Math.floor(z/SEG)%N];
    skyOff+=seg.curve*(z-prev)/SEG*1.6;
    lean=lerp(lean,clamp(-seg.curve*clamp(Math.abs(speed)/30,0,1)*3.2,-11,11),.12);
    bikeEl.style.setProperty('--lean',lean.toFixed(2)+'deg');
    bikeEl.style.setProperty('--bob',(Math.sin(z/SEG*1.7)*Math.min(1.6,Math.abs(speed)/40)).toFixed(2)+'px');
    stepStreaks(dt);
    bikeEl.classList.toggle('braking',Math.abs(speed)>2&&Math.abs(tz-z)<12*SEG&&Math.abs(tz-z)>.5*SEG);
    sound.speed(clamp(Math.abs(speed)/60,0,1));
    var near=-1;stopZ.forEach(function(s,i){if(Math.abs(z-s)<80*SEG)near=i});
    setActive(near);
    render();
    if(z!==tz||Math.abs(speed)>.05)raf=requestAnimationFrame(frame);else{speed=0;lastT=0;sound.speed(0);render()}
  }
  function kick(){if(!raf)raf=requestAnimationFrame(frame)}
  function onScroll(){
    if(isFlat())return;
    var r=sec.getBoundingClientRect();visible=r.bottom>0&&r.top<window.innerHeight;if(!visible)return;
    tz=targetForP(progress());
    if(state.rm){z=tz;vz=0;render();return}
    kick();
  }
  function showFlat(k){flatSel=k;z=tz=stopZ[k]-6*SEG;setActive(k);render()}
  function goto(k){
    if(isFlat()){showFlat(k);cards[k].scrollIntoView({block:'nearest',behavior:state.rm?'auto':'smooth'});return}
    var top=topOf(sec),h=sec.offsetHeight-window.innerHeight;scrollToY(top+stopP[k]*h,null,clamp(700+Math.abs(k-Math.max(active,0))*350,700,2000));
  }
  navBtns.forEach(function(b,i){b.addEventListener('click',function(){goto(i)})});
  cards.forEach(function(c,i){c.addEventListener('click',function(){if(isFlat())showFlat(i)})});
  function relayout(){resize();if(isFlat()){showFlat(flatSel)}else{tz=z=targetForP(progress());vz=0;active=-1;var near=-1;stopZ.forEach(function(s,i){if(Math.abs(z-s)<80*SEG)near=i});setActive(near);render()}}
  return {onScroll:onScroll,relayout:relayout,render:render};
})();
