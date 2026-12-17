/* ---------- cinematic landscape (hero & summit): warm black to gold dawn, with a road that keeps rolling ---------- */
function Land(canvas,o){
  this.c=canvas;this.ctx=canvas.getContext('2d');this.o=o;
  this.dawn=o.dawn;this.push=0;this.sun=o.sun||0;this.mx=0;this.t=0;this.roll=0;this.speed=o.cruise||0;
  this.resize();
}
Land.prototype.resize=function(){
  var c=this.c,dpr=Math.min(window.devicePixelRatio||1,isSmall()?1.5:2);
  this.W=c.clientWidth||window.innerWidth;this.H=c.clientHeight||window.innerHeight;
  c.width=Math.round(this.W*dpr);c.height=Math.round(this.H*dpr);this.ctx.setTransform(dpr,0,0,dpr,0,0);
  var r=seeded(this.o.seed||11);
  this.ridges=[];
  for(var k=0;k<4;k++)this.ridges.push({f1:1+r()*2,f2:3+r()*4,f3:8+r()*6,ph:r()*6});
  this.stars=[];for(var s=0;s<120;s++)this.stars.push([r(),r()*.6,r()*1.1+.3,r()]);
  this.motes=[];for(var m=0;m<(isSmall()?22:46);m++)this.motes.push([r(),r(),r()*1.4+.4,r()*.6+.2,r()*6.28]);
};
function ridgeH(R,u,k){return .5+.28*Math.sin(u*Math.PI*R.f1+R.ph)+.16*Math.sin(u*Math.PI*R.f2+R.ph*2)+.07*Math.sin(u*Math.PI*R.f3+R.ph*3)+(k===0?.12*Math.pow(Math.sin(u*Math.PI*1.3+R.ph),8):0)}
Land.prototype.draw=function(){
  var g=this.ctx,W=this.W,H=this.H,o=this.o,d=clamp(this.dawn,0,1),push=this.push,mx=this.mx,roll=this.roll;
  var hz=H*o.hz;
  var top=mix([7,6,5],[42,30,20],d),mid=mix([22,17,13],[110,78,48],d),hor=mix([58,38,22],[240,166,74],Math.pow(d,1.2)),pink=mix([40,27,18],[214,124,70],d);
  var sky=g.createLinearGradient(0,0,0,hz);sky.addColorStop(0,rgb(top));sky.addColorStop(.55,rgb(mid));sky.addColorStop(.82,rgb(pink));sky.addColorStop(1,rgb(hor));
  g.fillStyle=sky;g.fillRect(0,0,W,hz+2);
  var sa=Math.pow(1-d,2)*.85;if(sa>.02){for(var i=0;i<this.stars.length;i++){var s=this.stars[i];g.fillStyle='rgba(250,236,210,'+(sa*(.35+s[3]*.65)).toFixed(3)+')';g.fillRect(s[0]*W,s[1]*hz,s[2],s[2])}}
  // sun & glow
  var sx=W*o.sunX-mx*W*.004,sy=hz-H*.02-this.sun*H*.09;
  var gl=g.createRadialGradient(sx,sy,0,sx,sy,Math.max(W,H)*.55);gl.addColorStop(0,'rgba(248,196,120,'+(.55*d).toFixed(3)+')');gl.addColorStop(.35,'rgba(232,150,64,'+(.2*d).toFixed(3)+')');gl.addColorStop(1,'rgba(232,150,64,0)');
  g.fillStyle=gl;g.fillRect(0,0,W,hz+2);
  if(d>.45){g.fillStyle='rgba(255,226,170,'+((d-.45)*1.6).toFixed(3)+')';g.beginPath();g.arc(sx,sy,Math.min(W,H)*.035,0,7);g.fill()}
  // mountain ridges: endless, drifting at their own parallax speed
  var base=[hz-H*.005,hz+H*.012,hz+H*.03,hz+H*.055],amp=[H*.26,H*.18,H*.12,H*.075],par=[.015,.035,.07,.13];
  var far=mix(mid,hor,.35),near=[11,9,7];
  for(var k=0;k<4;k++){
    var col=mix(mix(far,[70,56,42],.15),near,[.25,.5,.72,.88][k]);col=mix(col,mix(col,hor,.35),d*(.5-k*.12));
    var R=this.ridges[k],sh=roll*par[k]+mx*.006*(k+1)+push*.03*(k+1),n=64;
    g.fillStyle=rgb(col);g.beginPath();g.moveTo(-4,base[k]+2);
    for(var j=0;j<=n;j++){var x=-4+(W+8)*j/n;g.lineTo(x,base[k]-ridgeH(R,(x/W)*.8+sh,k)*amp[k])}
    g.lineTo(W+4,H);g.lineTo(-4,H);g.closePath();g.fill();
    if(k<3){var mg=g.createLinearGradient(0,base[k]-amp[k]*.35,0,base[k]+H*.02);var ma=(.08+d*.14)*(k===2?1.2:1);mg.addColorStop(0,'rgba(240,214,176,0)');mg.addColorStop(1,'rgba(240,214,176,'+ma.toFixed(3)+')');g.fillStyle=mg;g.fillRect(0,base[k]-amp[k]*.35,W,amp[k]*.35+H*.02)}
  }
  // valley floor
  var gy=hz+H*.055,gf=g.createLinearGradient(0,gy,0,H);gf.addColorStop(0,rgb(mix([22,18,14],[64,52,40],d*.6)));gf.addColorStop(1,'#090806');
  g.fillStyle=gf;g.fillRect(0,gy,W,H-gy);
  // distant winding road
  var rt=H*o.roadTop;
  if(o.farRoad!==false){
  var x0=W*o.roadX0-mx*W*.01,vx=W*o.vpx-mx*W*.004,vy=gy+H*.006,w0=W*o.roadW;
  var road=rgb(mix([30,26,22],[92,80,68],d*.7)),edge='rgba(246,216,146,'+(.14+d*.22).toFixed(3)+')';
  var L=[],Rr=[],N=40;
  for(var q=0;q<=N;q++){var t=q/N,e=1-Math.pow(1-t,1.8);var cx=lerp(x0,vx,e)+Math.sin(t*Math.PI*1.6+.4)*W*.06*(1-t)*(1-t*.3);var cy=lerp(rt+2,vy,1-Math.pow(1-t,.55));var hw=w0*Math.pow(1-t,1.5)*.5+.6;L.push([cx-hw,cy]);Rr.push([cx+hw,cy])}
  g.fillStyle=road;g.beginPath();g.moveTo(L[0][0],L[0][1]);for(q=1;q<=N;q++)g.lineTo(L[q][0],L[q][1]);for(q=N;q>=0;q--)g.lineTo(Rr[q][0],Rr[q][1]);g.closePath();g.fill();
  g.strokeStyle=edge;g.lineWidth=1;g.beginPath();g.moveTo(L[0][0],L[0][1]);for(q=1;q<=N;q++)g.lineTo(L[q][0],L[q][1]);g.stroke();
  g.beginPath();g.moveTo(Rr[0][0],Rr[0][1]);for(q=1;q<=N;q++)g.lineTo(Rr[q][0],Rr[q][1]);g.stroke();
  }
  // low mist drifting past
  var mist=g.createLinearGradient(0,gy-H*.03,0,gy+H*.08);mist.addColorStop(0,'rgba(236,214,186,0)');mist.addColorStop(.5,'rgba(236,214,186,'+(.1+d*.12).toFixed(3)+')');mist.addColorStop(1,'rgba(236,214,186,0)');
  g.fillStyle=mist;g.fillRect(0,gy-H*.03,W,H*.11);
  g.fillStyle='rgba(240,222,196,'+(.045+d*.05).toFixed(3)+')';
  for(var b=0;b<3;b++){var span=W*1.5,bx=(((b*W*.5-roll*W*.22-this.t*6)%span)+span)%span-W*.25;g.beginPath();g.ellipse(bx,gy+H*.01*(b%2),W*.28,H*.022,0,0,7);g.fill()}
  // foreground shoulders
  g.fillStyle='#0a0907';g.beginPath();g.moveTo(0,rt-H*.06);g.quadraticCurveTo(W*.18,rt-H*.08,W*.36,rt);g.lineTo(0,rt+4);g.closePath();g.fill();
  g.beginPath();g.moveTo(W,rt-H*.1);g.quadraticCurveTo(W*.9,rt-H*.05,W*.78,rt);g.lineTo(W,rt+4);g.closePath();g.fill();
  // roadside reflector posts on the far verge, sliding past
  var ps=W*.38,po=(((-roll*W*.82)%ps)+ps)%ps;
  for(var px=po-ps;px<W+ps;px+=ps){var ph=H*.045;g.fillStyle='rgba(20,17,13,.95)';g.fillRect(px,rt-ph,Math.max(2,W*.003),ph+2);g.fillStyle='rgba(240,150,60,'+(.55+d*.3).toFixed(3)+')';g.fillRect(px,rt-ph,Math.max(2,W*.003),ph*.18)}
  // foreground road the motorcycle rides on
  var fr=g.createLinearGradient(0,rt,0,H);fr.addColorStop(0,rgb(mix([34,29,24],[96,82,70],d*.55)));fr.addColorStop(1,'#0c0a08');
  g.fillStyle=fr;g.beginPath();g.moveTo(0,rt+H*.01);g.quadraticCurveTo(W*.5,rt-H*.012,W,rt+H*.004);g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.fill();
  g.strokeStyle='rgba(246,216,146,'+(.18+d*.22).toFixed(3)+')';g.lineWidth=1.2;g.beginPath();g.moveTo(0,rt+H*.01);g.quadraticCurveTo(W*.5,rt-H*.012,W,rt+H*.004);g.stroke();
  // asphalt texture streaks, moving at road speed
  var dy=rt+(H-rt)*.5,dash=W*.07,gap=W*.06,cyc=dash+gap,off2=(((-roll*W)%cyc)+cyc)%cyc;
  g.fillStyle='rgba(240,200,130,'+(.28+d*.25).toFixed(3)+')';
  for(var x=off2-cyc;x<W+dash;x+=cyc)g.fillRect(x,dy,dash,2);
  var sp=clamp(this.speed,0,3);if(sp>.05){g.fillStyle='rgba(245,230,200,'+(.035*Math.min(1,sp)).toFixed(3)+')';var c2=W*.23,o3=(((-roll*W*1.35)%c2)+c2)%c2;for(var x2=o3-c2;x2<W;x2+=c2){g.fillRect(x2,rt+(H-rt)*.78,W*.09,1);g.fillRect(x2+W*.11,rt+(H-rt)*.28,W*.05,1)}}
  // warm light pooling on the asphalt
  var pool=g.createRadialGradient(sx,rt,0,sx,rt,W*.5);pool.addColorStop(0,'rgba(240,160,70,'+(.16*d).toFixed(3)+')');pool.addColorStop(1,'rgba(240,160,70,0)');g.fillStyle=pool;g.fillRect(0,rt-H*.02,W,H-rt);
  // atmospheric particles, drifting with the ride
  if(!state.rm){var ma2=.18+d*.3;for(var u=0;u<this.motes.length;u++){var m=this.motes[u];var mxp=(((m[0]*W+this.t*m[3]*8-roll*W*.3*m[3])%(W+20))+(W+20))%(W+20)-10,py=(m[1]*H*.8+Math.sin(this.t*.3+m[4])*8);g.fillStyle='rgba(250,220,170,'+(ma2*(.4+.6*Math.pow(Math.sin(m[4]+this.t*.5),2))).toFixed(3)+')';g.fillRect(mxp,py,m[2],m[2])}}
};
/* dust kicked up behind the rear tyre */
Land.prototype.dust=function(x,y,dt,roadPx){
  var P=this.parts||(this.parts=[]),g=this.ctx,sp=clamp(this.speed,0,4);
  this.acc=(this.acc||0)+dt*22*Math.min(1.4,sp);
  while(this.acc>1&&P.length<90){this.acc-=1;P.push({x:x+(Math.random()-.5)*6,y:y-3-Math.random()*4,vx:-roadPx*(.16+Math.random()*.12),vy:-(6+Math.random()*14),r:3+Math.random()*3,l:0,m:.35+Math.random()*.35})}
  if(this.acc>1)this.acc=0;
  for(var i=P.length-1;i>=0;i--){var p=P[i];p.l+=dt;if(p.l>p.m){P.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy*=.97;p.r+=dt*30;
    var a=(1-p.l/p.m)*.07,rg=g.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);rg.addColorStop(0,'rgba(196,164,124,'+a.toFixed(3)+')');rg.addColorStop(1,'rgba(196,164,124,0)');g.fillStyle=rg;g.fillRect(p.x-p.r,p.y-p.r,p.r*2,p.r*2)}
};
var hero=$('#about'),heroLand=new Land($('#hero-canvas'),{hz:.6,sunX:.68,roadTop:.835,roadX0:.82,vpx:.6,roadW:.2,dawn:.12,seed:11,cruise:.75});
var summit=$('.summit'),summitLand=new Land($('#summit-canvas'),{hz:.42,sunX:.62,roadTop:.74,roadX0:.7,vpx:.6,roadW:.22,dawn:.3,sun:0,seed:29,cruise:.7,farRoad:false});
/* shared riding motion: wheels turn with the road, spokes blur at speed, the suspension soaks up the surface and the engine hums through the frame */
function BikeRig(el,land){this.el=el;this.svg=$('svg',el);this.land=land;this.deg=0;this.t=0;this.bump=0;this.bv=0}
BikeRig.prototype.tick=function(dt,distPx,cv){
  if(state.rm||!dt)return;
  var el=this.el,sr=this.svg.getBoundingClientRect(),bw=sr.width||600,r=bw*70/640,sp=this.land.speed;
  var dps=distPx/dt/(2*Math.PI*r)*360;this.deg=(this.deg+dps*dt)%3600;this.t+=dt;
  el.style.setProperty('--wheel',this.deg.toFixed(1)+'deg');
  el.style.setProperty('--spin',clamp((dps-120)/650,0,1).toFixed(3));
  // random road bumps through a damped spring
  if(Math.random()<dt*1.6*Math.min(1,sp))this.bv-=(1.2+Math.random()*2.2)*Math.min(1.5,sp+.3)*40;
  this.bv+=(-this.bump*90-this.bv*9)*dt;this.bump+=this.bv*dt;
  var t=this.t,s=Math.min(1.4,sp);
  var bob=this.bump+Math.sin(t*(5+s*4))*.5*s+Math.sin(t*41)*.22*(.4+s*.6);
  el.style.setProperty('--bob',bob.toFixed(2)+'px');
  el.style.setProperty('--pitch',(this.bump*.06+Math.sin(t*1.7)*.12*s).toFixed(3)+'deg');
  el.style.setProperty('--surge',(Math.sin(t*.42)*bw*.012+Math.sin(t*.13+1)*bw*.008).toFixed(1)+'px');
  if(cv){var cr=cv.getBoundingClientRect();this.land.dust(sr.left-cr.left+bw*.25,sr.top-cr.top+sr.height*.922,dt,distPx/dt)}
};
var heroVisible=true,summitVisible=false,landLoop=null,lastLandT=0;
var heroRig=null,summitRig=null;
function landFrame(now){
  if(!heroRig){heroRig=new BikeRig($('.hero-bike'),heroLand);summitRig=new BikeRig($('.summit-bike'),summitLand)}
  landLoop=null;
  var dt=lastLandT?Math.min(.05,(now-lastLandT)/1000):0;lastLandT=now;
  if(heroVisible){heroLand.t+=dt;var dr=heroLand.speed*dt;heroLand.roll+=dr;heroLand.mx=lerp(heroLand.mx,pointerX,.06);heroLand.draw();heroRig.tick(dt,dr*heroLand.W,heroLand.c);heroTick(dt)}
  if(summitVisible){summitLand.t+=dt;var ds=summitLand.speed*dt;summitLand.roll+=ds;summitLand.draw();summitRig.tick(dt,ds*summitLand.W,summitLand.c)}
  if(!state.rm&&(heroVisible||summitVisible)&&!doc.hidden)landLoop=requestAnimationFrame(landFrame);else lastLandT=0;
}
function kickLand(){if(!landLoop)landLoop=requestAnimationFrame(landFrame)}
var pointerX=0;
window.addEventListener('pointermove',function(e){if(e.pointerType==='mouse')pointerX=(e.clientX/window.innerWidth-.5)*2},{passive:true});
doc.addEventListener('visibilitychange',function(){if(!doc.hidden)kickLand()});
if('IntersectionObserver' in window){
  new IntersectionObserver(function(es){es.forEach(function(e){heroVisible=e.isIntersecting});kickLand()},{threshold:0}).observe(hero);
  new IntersectionObserver(function(es){es.forEach(function(e){summitVisible=e.isIntersecting;if(e.isIntersecting)sound.scene('summit');});kickLand()},{threshold:0}).observe(summit);
}
function updateSummit(){
  var r=summit.getBoundingClientRect(),vh=window.innerHeight;
  if(state.rm)summitLand.draw();
}
