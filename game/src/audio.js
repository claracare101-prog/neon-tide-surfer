'use strict';
NT.Audio = {
  muted:false,ctx:null,
  unlock() {try {if(!this.ctx)this.ctx=new (window.AudioContext||window.webkitAudioContext)();if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});}catch(_){}},
  toggle() {this.muted=!this.muted;},
  play(name) {
    if(this.muted||!this.ctx)return;
    const notes={jump:[430,740],dive:[280,160],pearl:[880,1320],gate:[660,880,1320],mine:[110,48],wave:[440,554,660,880],over:[392,330,262,131]}[name]||[440];
    const now=this.ctx.currentTime;
    notes.forEach((f,i)=>{
      const osc=this.ctx.createOscillator(), gain=this.ctx.createGain();
      const start=now+i*.09;osc.type=name==='mine'?'sawtooth':'sine';osc.frequency.setValueAtTime(f,start);
      osc.frequency.exponentialRampToValueAtTime(f*.8,start+.16);
      gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(.065,start+.012);gain.gain.exponentialRampToValueAtTime(.001,start+.22);
      osc.connect(gain);gain.connect(this.ctx.destination);osc.start(start);osc.stop(start+.24);
    });
  }
};
