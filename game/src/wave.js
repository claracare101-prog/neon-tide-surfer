'use strict';
NT.Wave = {
  reset() { this.number=1; this.elapsed=0; this.gates=0; this.distance=0; },
  speed() { return NT.C.speed + (this.number-1)*NT.C.speedPerWave; },
  surface(x,t) { return 502 + Math.sin(x*.006+t*1.6)*23 + Math.sin(x*.014-t*1.2)*9; },
  update(dt) {
    this.elapsed+=dt; this.distance+=this.speed()*dt;
    if(this.elapsed>=NT.C.waveSeconds || this.gates>=NT.C.gatesPerWave) {
      this.number++; this.elapsed=0; this.gates=0;
      NT.Game.banner='WAVE '+this.number; NT.Game.bannerTime=2.5; NT.Audio.play('wave');
      NT.Score.float('TIDE RISING',640,290,NT.C.cyan);
    }
  },
  draw(ctx,t) {
    const c=NT.C;
    let sky=ctx.createLinearGradient(0,0,0,800);
    sky.addColorStop(0,'#090d27'); sky.addColorStop(.55,'#151c46'); sky.addColorStop(1,'#071e3c');
    ctx.fillStyle=sky; ctx.fillRect(0,0,1280,800);
    // Fixed stars and their reflections never consume the gameplay RNG.
    for(let i=0;i<70;i++) {
      const x=(i*173+59)%1280, y=145+(i*67)%260;
      ctx.globalAlpha=.18+.35*(.5+.5*Math.sin(i+t*.5));
      ctx.fillStyle=i%7===0?c.pink:'#a7c7ed'; ctx.fillRect(x,y,i%7===0?3:2,2);
    }
    ctx.globalAlpha=1;
    ctx.save(); ctx.translate(1030,245);
    ctx.strokeStyle='#b784ca'; ctx.lineWidth=1; ctx.globalAlpha=.2;
    ctx.beginPath(); ctx.arc(0,0,65,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0,0,79,0,Math.PI*2); ctx.stroke();
    ctx.globalAlpha=.7; ctx.fillStyle='#ffafc8'; ctx.beginPath(); ctx.arc(0,0,45,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#121737'; ctx.beginPath(); ctx.arc(-15,-11,43,0,Math.PI*2); ctx.fill(); ctx.restore();
    // Horizon: distant islands and fine chart lines.
    ctx.fillStyle='#0b1431'; ctx.beginPath(); ctx.moveTo(0,426);
    for(let x=0;x<=1280;x+=32) ctx.lineTo(x,412-Math.sin(x*.013)*15-Math.cos(x*.023)*11);
    ctx.lineTo(1280,480);ctx.lineTo(0,480);ctx.fill();
    ctx.strokeStyle='#59638c';ctx.globalAlpha=.25;ctx.beginPath();ctx.moveTo(0,440);ctx.lineTo(1280,440);ctx.stroke();ctx.globalAlpha=1;
    let sea=ctx.createLinearGradient(0,440,0,800);sea.addColorStop(0,'#087b9e');sea.addColorStop(.23,'#064763');sea.addColorStop(1,'#08132f');
    ctx.beginPath();ctx.moveTo(0,this.surface(0,t));
    for(let x=0;x<=1280;x+=8)ctx.lineTo(x,this.surface(x,t));
    ctx.lineTo(1280,800);ctx.lineTo(0,800);ctx.closePath();ctx.fillStyle=sea;ctx.fill();
    for(let layer=0;layer<7;layer++) {
      ctx.beginPath();
      for(let x=0;x<=1280;x+=10) {
        const y=this.surface(x,t)+layer*37+Math.sin(x*.009-t*1.8+layer)*layer*3;
        if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      }
      ctx.strokeStyle=layer===0?'#84f6ff':'#2198b2';ctx.globalAlpha=layer===0?1:.22;ctx.lineWidth=layer===0?3:1;ctx.stroke();
    }
    ctx.globalAlpha=1;
    // Sculpted curl, rendered behind the rider like a luminous glass ribbon.
    ctx.save();ctx.translate(-this.distance%8,Math.sin(t*1.6)*8);
    ctx.beginPath();ctx.moveTo(-30,643);ctx.bezierCurveTo(25,510,60,359,182,353);
    ctx.bezierCurveTo(283,347,303,446,235,458);ctx.bezierCurveTo(292,402,209,363,165,409);
    ctx.bezierCurveTo(120,465,202,553,400,510);ctx.bezierCurveTo(222,591,101,577,-30,680);ctx.closePath();
    let curl=ctx.createLinearGradient(0,350,230,620);curl.addColorStop(0,'#71f6fa');curl.addColorStop(.3,'#16b6cd');curl.addColorStop(1,'#064c73');
    ctx.fillStyle=curl;ctx.fill();ctx.strokeStyle='#8cffff';ctx.lineWidth=2;ctx.shadowColor=c.cyan;ctx.shadowBlur=22;ctx.stroke();ctx.shadowBlur=0;
    for(let j=0;j<4;j++) {ctx.beginPath();ctx.moveTo(-10,606+j*15);ctx.bezierCurveTo(80,480,72+j*9,360,182,366+j*7);ctx.strokeStyle='#b1ffff';ctx.globalAlpha=.25;ctx.stroke();}
    ctx.restore();
    for(let i=0;i<55;i++) {
      const x=((i*43-this.distance*1.1)%1370+1370)%1370-45;
      const y=this.surface(x,t)+6+(i*19)%120;
      ctx.globalAlpha=.15+(i%3)*.1;ctx.strokeStyle='#9cfaff';ctx.lineWidth=i%4===0?2:1;
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+8+i%17,y-2);ctx.stroke();
    }
    for(let i=0;i<15;i++) {
      const x=((i*113-this.distance*1.7)%1420+1420)%1420-70, y=310+(i*37)%360;
      ctx.globalAlpha=.08;ctx.strokeStyle=c.cyan;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+45+this.number*4,y);ctx.stroke();
    }
    ctx.globalAlpha=1;
  }
};
