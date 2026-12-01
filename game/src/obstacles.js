'use strict';
NT.Obstacles = {
  reset(seed) {this.rng=NT.RNG(seed);this.items=[];this.timer=1.1;this.sequence=0;},
  make(kind,x,y) {const item={kind,x,y,r:kind==='gate'?58:kind==='mine'?25:13,done:false,id:this.sequence++};this.items.push(item);return item;},
  spawn() {
    const w=NT.Wave.number;
    const pattern=this.rng.pick(w<3?[0,1,2]:w<5?[0,1,2,3]:[0,1,2,3,4]);
    const x=1390, high=pattern===0||pattern===3, low=pattern===2;
    const y=high?350:low?606:480;
    this.make('gate',x,y);
    if(pattern===0) {this.make('mine',x-115,485);this.make('pearl',x-55,368);}
    if(pattern===1) {this.make('pearl',x-125,472);this.make('mine',x+170,480);}
    if(pattern===2) {this.make('mine',x-75,454);this.make('pearl',x+45,604);}
    if(pattern===3) {this.make('mine',x-110,490);this.make('pearl',x-95,428);this.make('mine',x+170,590);}
    if(pattern===4) {this.make('mine',x-120,354);this.make('mine',x-65,600);this.make('pearl',x-65,539);}
    if(w>=4)this.make('pearl',x+100,this.rng.pick([358,480,601]));
    if(w>=6)this.make('gate',x+340,y===350?600:350);
    this.timer=Math.max(NT.C.obstacleIntervalFloor,NT.C.obstacleIntervalBase-w*NT.C.obstacleIntervalGrowth)+this.rng.between(0,.35);
  },
  update(dt) {
    this.timer-=dt;if(this.timer<=0)this.spawn();
    const p=NT.Surfer;
    for(const o of this.items) {
      const before=o.x;o.x-=NT.Wave.speed()*dt;
      if(o.done)continue;
      const d=Math.hypot(o.x-p.x,o.y-p.y);
      if(o.kind==='mine' && d<o.r+19) {o.done=true;NT.Score.hit();}
      if(o.kind==='pearl' && d<o.r+24) {
        const near=this.items.some(m=>m.kind==='mine' && !m.done && Math.hypot(m.x-o.x,m.y-o.y)<NT.C.nearMissDistance);
        o.done=true;NT.Score.award('pearl',o.x,o.y,near);
      }
      if(o.kind==='gate' && before>=p.x && o.x<p.x) {
        o.done=true;
        if(Math.abs(o.y-p.y)<o.r-12)NT.Score.award('gate',p.x,o.y,false);
        else {NT.Score.combo=0;NT.Score.float('GATE MISSED',p.x+50,280,'#8e9abb');}
      }
    }
    this.items=this.items.filter(o=>o.x>-120 && !(o.done && o.kind!=='gate'));
  },
  draw(ctx,t) {
    for(const o of this.items) {
      ctx.save();ctx.translate(o.x,o.y);
      if(o.kind==='gate') {
        ctx.globalAlpha=o.done?.2:1;ctx.shadowColor=NT.C.gold;ctx.shadowBlur=20;
        ctx.strokeStyle=NT.C.gold;ctx.lineWidth=5;
        ctx.beginPath();ctx.ellipse(0,0,32,o.r,0,0,Math.PI*2);ctx.stroke();
        ctx.shadowBlur=0;ctx.strokeStyle='#fff0bb';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,0,24,o.r-8,0,0,Math.PI*2);ctx.stroke();
        ctx.fillStyle=NT.C.gold;ctx.beginPath();ctx.moveTo(-5,-o.r-17);ctx.lineTo(5,-o.r-17);ctx.lineTo(0,-o.r-9);ctx.fill();
        ctx.font='bold 10px system-ui';ctx.textAlign='center';ctx.fillText('GATE',0,o.r+23);
      } else if(o.kind==='mine') {
        ctx.rotate(t*.45+o.id);ctx.shadowColor=NT.C.danger;ctx.shadowBlur=20;
        ctx.strokeStyle=NT.C.danger;ctx.lineWidth=3;
        for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(Math.cos(a)*21,Math.sin(a)*21);ctx.lineTo(Math.cos(a)*35,Math.sin(a)*35);ctx.stroke();}
        ctx.fillStyle='#481c35';ctx.beginPath();ctx.arc(0,0,24,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
        ctx.fillStyle=NT.C.danger;ctx.beginPath();ctx.arc(0,0,8,0,Math.PI*2);ctx.fill();
        ctx.strokeStyle='#ffd2b8';ctx.lineWidth=2;ctx.beginPath();ctx.arc(-5,-5,11,3.3,4.5);ctx.stroke();
      } else {
        ctx.shadowColor=NT.C.pink;ctx.shadowBlur=25;ctx.fillStyle=NT.C.pink;
        ctx.rotate(Math.PI/4);ctx.fillRect(-9,-9,18,18);ctx.fillStyle='#fff1fa';ctx.fillRect(-4,-4,8,8);
        ctx.shadowBlur=0;ctx.strokeStyle='#fa91e4';ctx.globalAlpha=.5;ctx.strokeRect(-15,-15,30,30);
      }
      ctx.restore();
    }
  }
};
