'use strict';
NT.Surfer = {
  reset() { this.x=NT.C.playerX;this.y=NT.Wave.surface(this.x,0)-29;this.vy=0;this.invulnerable=0;this.diving=false;this.diveTime=0; },
  jump() {
    if(NT.Game.state!=='playing')return;
    if(this.y>=NT.Wave.surface(this.x,NT.Game.time)-70 || this.diving) {
      this.vy=NT.C.jump;this.diving=false;this.diveTime=0;NT.Audio.play('jump');
      NT.Game.burst(this.x,this.y+25,NT.C.cyan,14);
    }
  },
  dive() {
    if(NT.Game.state!=='playing')return;
    this.vy=NT.C.dive;this.diving=true;this.diveTime=.7;NT.Audio.play('dive');
  },
  update(dt) {
    this.invulnerable=Math.max(0,this.invulnerable-dt);
    const floor=NT.Wave.surface(this.x,NT.Game.time)-29;
    if(this.diving) {
      this.diveTime-=dt;this.vy+=(this.y>floor? -1850:700)*dt;
      if(this.diveTime<=0) this.diving=false;
    } else this.vy+=(this.y>floor?-2200:NT.C.gravity)*dt;
    this.y+=this.vy*dt;
    if(!this.diving && this.y>=floor && this.vy>0) { this.y=floor;this.vy=0; }
    if(this.y<170) {this.y=170;this.vy=0;}
    if(this.y>655) {this.y=655;this.vy=-230;}
  },
  draw(ctx,t) {
    if(this.invulnerable>0 && Math.floor(this.invulnerable*12)%2===0)return;
    ctx.save();ctx.translate(this.x,this.y);ctx.rotate(NT.clamp(this.vy*.00045,-.28,.25));
    ctx.shadowColor=NT.C.cyan;ctx.shadowBlur=22;
    ctx.strokeStyle='#8affff';ctx.lineWidth=3;
    for(let i=0;i<4;i++){ctx.globalAlpha=.45-i*.1;ctx.beginPath();ctx.moveTo(-38-i*17,29+i*2);ctx.lineTo(-90-i*15,31+i*3);ctx.stroke();}
    ctx.globalAlpha=1;
    ctx.fillStyle='#d5feff';ctx.beginPath();ctx.moveTo(-51,24);ctx.quadraticCurveTo(0,40,58,18);ctx.quadraticCurveTo(35,42,-39,36);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#ff65d5';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-28,32);ctx.lineTo(30,28);ctx.stroke();ctx.shadowBlur=0;
    // Limbs, wetsuit, windblown scarf, and a bright face silhouette.
    ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#77e8f1';ctx.lineWidth=9;
    ctx.beginPath();ctx.moveTo(-20,22);ctx.lineTo(-4,3);ctx.lineTo(-12,-19);ctx.moveTo(25,20);ctx.lineTo(12,5);ctx.lineTo(-12,-19);ctx.stroke();
    ctx.strokeStyle='#12263f';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(-12,-19);ctx.lineTo(0,-46);ctx.stroke();
    ctx.strokeStyle='#9cffff';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-2,-40);ctx.lineTo(19,-26);ctx.lineTo(39,-34);ctx.moveTo(-5,-39);ctx.lineTo(-27,-28);ctx.lineTo(-43,-32);ctx.stroke();
    ctx.fillStyle='#ffd2aa';ctx.beginPath();ctx.arc(4,-60,11,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#17253f';ctx.beginPath();ctx.arc(2,-65,11,Math.PI,Math.PI*2);ctx.lineTo(16,-63);ctx.lineTo(-8,-60);ctx.fill();
    ctx.fillStyle=NT.C.pink;ctx.beginPath();ctx.moveTo(-5,-48);ctx.lineTo(-62,-54+Math.sin(t*9)*5);ctx.lineTo(-39,-42);ctx.lineTo(-7,-41);ctx.fill();
    ctx.restore();
  }
};
