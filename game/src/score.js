'use strict';
NT.Score = {
  best:0,
  load() {try {this.best=Number(localStorage.getItem('neontide.best'))||0;}catch(_){}},
  reset() {this.value=0;this.lives=3;this.combo=0;this.maxCombo=0;this.floats=[];},
  save() { this.best=Math.max(this.best,this.value);try {localStorage.setItem('neontide.best',String(this.best));}catch(_){} },
  float(text,x,y,color) {this.floats.push({text,x,y,color,life:1.6});},
  award(kind,x,y,near) {
    this.combo++;this.maxCombo=Math.max(this.maxCombo,this.combo);
    const base=kind==='gate'?NT.C.gatePoints:NT.C.pearlPoints;
    const points=base*(near?2:1)+Math.min(50,Math.floor(this.combo/5)*5);
    this.value+=points;
    this.float(near?'+2x NEAR MISS':'+'+points,x,y-50,near?NT.C.pink:NT.C.gold);
    NT.Game.burst(x,y,kind==='gate'?NT.C.gold:NT.C.pink,kind==='gate'?28:18);
    NT.Audio.play(kind);
    if(kind==='gate')NT.Wave.gates++;
  },
  hit() {
    if(NT.Surfer.invulnerable>0 || NT.Game.state!=='playing')return;
    this.lives=Math.max(0,this.lives-1);this.combo=0;NT.Surfer.invulnerable=NT.C.invulnerabilitySeconds;
    NT.Game.shake=.45;NT.Game.banner='MINE HIT!';NT.Game.bannerTime=1.2;
    NT.Game.burst(NT.Surfer.x,NT.Surfer.y,NT.C.danger,35);NT.Audio.play('mine');
    if(this.lives===0) {this.save();NT.Game.state='gameover';NT.Audio.play('over');}
  },
  update(dt) {this.floats.forEach(f=>{f.life-=dt;f.y-=25*dt;});this.floats=this.floats.filter(f=>f.life>0);},
  draw(ctx) {
    ctx.textAlign='center';ctx.font='bold 24px system-ui';
    this.floats.forEach(f=>{ctx.globalAlpha=Math.min(1,f.life*2);ctx.fillStyle=f.color;ctx.shadowColor=f.color;ctx.shadowBlur=14;ctx.fillText(f.text,f.x,f.y);});
    ctx.globalAlpha=1;ctx.shadowBlur=0;
  }
};
