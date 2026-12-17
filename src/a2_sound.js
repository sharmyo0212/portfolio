/* ---------- optional sound: a synthesised single-cylinder adventure-bike engine ---------- */
/* Modelled loosely on a 450cc liquid-cooled single: a low, uneven "thump" whose firing rate follows the revs. */
var sound={on:false,ctx:null,rpm:0,idle:1250,
  init:function(){
    if(this.ctx)return true;
    var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
    var a=this.ctx=new AC(),sr=a.sampleRate;
    var m=this.master=a.createGain();m.gain.value=0;
    var comp=a.createDynamicsCompressor();comp.threshold.value=-24;comp.ratio.value=6;comp.knee.value=18;m.connect(comp);comp.connect(a.destination);
    // one engine cycle = 4 firing pulses with slight variation (a single fires every 2 revolutions)
    var per=.0857,cycles=4,len=Math.round(sr*per*cycles),buf=a.createBuffer(1,len,sr),d=buf.getChannelData(0),rnd=seeded(9);
    for(var c=0;c<cycles;c++){
      var off=Math.round(c*per*sr+(rnd()-.5)*sr*.003),amp=.82+rnd()*.25,n=Math.round(per*sr);
      for(var i=0;i<n&&off+i<len;i++){
        var t=i/sr,env=Math.exp(-t*30),bang=Math.exp(-t*160);
        var v=Math.sin(2*Math.PI*52*t+Math.sin(2*Math.PI*9*t)*.6)*env*.9+Math.sin(2*Math.PI*104*t)*env*.35+(rnd()*2-1)*bang*.07+Math.sin(2*Math.PI*31*t)*Math.exp(-t*12)*.35;
        d[off+i]+=v*amp;
      }
    }
    var src=this.src=a.createBufferSource();src.buffer=buf;src.loop=true;src.playbackRate.value=1;
    var shp=a.createWaveShaper(),curve=new Float32Array(1024);for(var k=0;k<1024;k++){var x=k/511.5-1;curve[k]=Math.tanh(x*1.1)}shp.curve=curve;
    var lp=this.engLP=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=380;lp.Q.value=.4;
    var body=a.createBiquadFilter();body.type='peaking';body.frequency.value=95;body.gain.value=1.5;body.Q.value=1.1;
    var eg=this.engGain=a.createGain();eg.gain.value=0;
    src.connect(shp);shp.connect(lp);lp.connect(body);body.connect(eg);eg.connect(m);src.start();
    // wind & road: filtered noise
    var wl=sr*2,wb=a.createBuffer(1,wl,sr),wd=wb.getChannelData(0),last=0;
    for(i=0;i<wl;i++){var w=Math.random()*2-1;last=(last+.02*w)/1.02;wd[i]=last*3.5}
    var nz=a.createBufferSource();nz.buffer=wb;nz.loop=true;
    var bp=this.windBP=a.createBiquadFilter();bp.type='bandpass';bp.frequency.value=520;bp.Q.value=.6;
    var wg=this.windGain=a.createGain();wg.gain.value=.0;
    nz.connect(bp);bp.connect(wg);wg.connect(m);nz.start();
    this.setRpm(this.idle,0);
    return true;
  },
  setRpm:function(r,tc){if(!this.ctx)return;var t=this.ctx.currentTime;this.rpm=r;this.src.playbackRate.setTargetAtTime(clamp(r/1400,.6,2.6),t,tc==null?.35:tc);this.engLP.frequency.setTargetAtTime(300+r*.14,t,tc==null?.35:tc)},
  set:function(v){
    if(v&&!this.init())return;
    this.on=v;
    if(this.ctx){var t=this.ctx.currentTime;if(v)this.ctx.resume();this.master.gain.cancelScheduledValues(t);this.master.gain.setTargetAtTime(v?.11:0,t,.8);if(!v)setTimeout(function(){if(!sound.on&&sound.ctx)sound.ctx.suspend()},900)}
    $$('.sound-toggle').forEach(function(b){b.setAttribute('aria-pressed',String(v));var u=$('use',b);if(u)u.setAttribute('href',v?'#i-sound-on':'#i-sound-off');var l=$('.lbl',b);if(l)l.textContent=v?'Sound on':'Sound off';b.setAttribute('aria-label',v?'Sound on. Turn sound off':'Sound off. Turn sound on')});
    if(v){this.ui(.6);this.scene(currentSceneSound)}
  },
  engine:function(level){if(!this.on)return;var t=this.ctx.currentTime;this.engGain.gain.setTargetAtTime(level,t,.8)},
  speed:function(v){if(!this.on)return;var t=this.ctx.currentTime;v=clamp(v,0,1);
    // gentle "gear" feel: revs climb then dip as speed rises
    var g=v*3.2,f=g-Math.floor(g);this.setRpm(this.idle+v*1300+f*350*Math.min(1,v*4));
    this.windGain.gain.setTargetAtTime(v*.012,t,.8);this.windBP.frequency.setTargetAtTime(420+v*260,t,.6)},
  ignite:function(){if(!this.on)return;var a=this.ctx,t=a.currentTime,self=this;
    // starter motor whirr
    var o=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter(),lfo=a.createOscillator(),lg=a.createGain();
    o.type='sawtooth';o.frequency.setValueAtTime(140,t);o.frequency.linearRampToValueAtTime(190,t+.55);f.type='bandpass';f.frequency.value=900;f.Q.value=.8;
    lfo.frequency.value=22;lg.gain.value=.03;lfo.connect(lg);lg.connect(g.gain);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.008,t+.08);g.gain.setValueAtTime(.008,t+.5);g.gain.exponentialRampToValueAtTime(.0001,t+.7);
    o.connect(f);f.connect(g);g.connect(this.master);o.start(t);o.stop(t+.75);lfo.start(t);lfo.stop(t+.75);
    // catch, blip and settle into a thumping idle
    setTimeout(function(){if(!self.on)return;self.engine(.3);self.setRpm(1900,.2);setTimeout(function(){self.setRpm(self.idle,.7)},320)},560)},
  rev:function(){if(!this.on)return;var self=this;this.setRpm(2300,.3);setTimeout(function(){self.setRpm(1800,.6)},450)},
  ui:function(k){if(!this.on)return;var a=this.ctx,t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(660*(k||1),t);o.frequency.exponentialRampToValueAtTime(990*(k||1),t+.08);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.008,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.22);o.connect(g);g.connect(this.master);o.start(t);o.stop(t+.25)},
  chirp:function(){if(!this.on)return;var a=this.ctx,t=a.currentTime,o=a.createOscillator(),g=a.createGain(),f=2600+Math.random()*1400;o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.25,t+.06);o.frequency.exponentialRampToValueAtTime(f*.9,t+.12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.012,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.16);o.connect(g);g.connect(this.master);o.start(t);o.stop(t+.2)},
  scene:function(name){currentSceneSound=name;if(!this.on)return;
    if(name==='ride'){this.engine(.3)}else if(name==='home'){this.engine(.22);this.speed(.12)}else if(name==='summit'){this.engine(.16);this.speed(.1)}else{this.engine(0);this.speed(0)}}
};
var currentSceneSound='home';
$$('.sound-toggle').forEach(function(b){b.addEventListener('click',function(){sound.set(!sound.on);store.set('bti-sound',sound.on?'1':'0')})});
doc.addEventListener('visibilitychange',function(){if(!sound.ctx)return;if(doc.hidden)sound.ctx.suspend();else if(sound.on)sound.ctx.resume()});
doc.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button:not(.sound-toggle):not(#start-ride)');if(b&&sound.on)sound.ui(1)});
