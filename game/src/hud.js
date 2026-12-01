'use strict';
NT.HUD = {
  draw(ctx) {
    const S=NT.Score,c=NT.C;
    ctx.save();ctx.textBaseline='middle';
    ctx.fillStyle='rgba(6,11,35,.74)';ctx.beginPath();ctx.roundRect(18,18,1244,86,22);ctx.fill();
    ctx.strokeStyle='rgba(92,211,239,.24)';ctx.lineWidth=1;ctx.stroke();
    ctx.textAlign='left';ctx.fillStyle='#9aaad2';ctx.font='bold 12px system-ui';ctx.fillText('BEST',46,39);
    ctx.fillStyle='#e4edff';ctx.font='bold 19px system-ui';ctx.fillText(String(S.best).padStart(6,'0'),46,68);
    ctx.textAlign='center';ctx.fillStyle='#9feeff';ctx.font='bold 12px system-ui';ctx.fillText('SCORE',640,36);
    ctx.shadowColor=c.cyan;ctx.shadowBlur=16;ctx.fillStyle='#f3ffff';ctx.font='900 34px system-ui';ctx.fillText(String(S.value).padStart(6,'0'),640,68);ctx.shadowBlur=0;
    ctx.fillStyle='#9aaad2';ctx.font='bold 12px system-ui';ctx.textAlign='right';ctx.fillText('COMBO',1042,39);
    ctx.fillStyle='#fff0bd';ctx.font='bold 21px system-ui';ctx.fillText(S.combo>1?'×'+S.combo:'—',1042,68);
    ctx.textAlign='right';ctx.fillStyle='#9aaad2';ctx.font='bold 12px system-ui';ctx.fillText('TIDE',1231,39);
    ctx.fillStyle=c.cyan;ctx.font='900 22px system-ui';ctx.fillText(String(NT.Wave.number).padStart(2,'0'),1231,68);
    for(let i=0;i<3;i++) {
      const x=53+i*44,y=738,alive=i<S.lives;
      ctx.globalAlpha=alive?1:.22;ctx.shadowColor=c.cyan;ctx.shadowBlur=alive?12:0;
      ctx.fillStyle=alive?c.cyan:'#586482';ctx.beginPath();ctx.moveTo(x-17,y);ctx.quadraticCurveTo(x,y-13,x+17,y);ctx.quadraticCurveTo(x,y+13,x-17,y);ctx.fill();
      ctx.fillStyle='#09314a';ctx.beginPath();ctx.ellipse(x,y,5,2,0,0,Math.PI*2);ctx.fill();
      ctx.globalAlpha=1;ctx.shadowBlur=0;
    }
    ctx.textAlign='left';ctx.fillStyle='#96a9cd';ctx.font='bold 12px system-ui';ctx.fillText('RIDES',29,708);
    ctx.textAlign='right';ctx.fillStyle='rgba(209,230,255,.75)';ctx.font='12px system-ui';ctx.fillText('SPACE / ↑ JUMP     ↓ DIVE     P PAUSE     M SOUND',1247,755);
    if(NT.Game.bannerTime>0&&NT.Game.banner) {
      ctx.globalAlpha=Math.min(1,NT.Game.bannerTime*2);ctx.textAlign='center';ctx.shadowColor=NT.Game.banner==='MINE HIT!'?c.danger:c.cyan;ctx.shadowBlur=30;
      ctx.font='900 54px system-ui';ctx.fillStyle=NT.Game.banner==='MINE HIT!'?'#ffb0a5':'#baffff';ctx.fillText(NT.Game.banner,640,255);
      ctx.shadowBlur=0;ctx.globalAlpha=1;
    }
    S.draw(ctx);
    if(NT.Game.state==='title')this.panel(ctx,'NEON TIDE','SURFER','A night ride across the neon sea','SPACE / ↑ jump     ↓ dive     P pause     M sound','PRESS SPACE TO RIDE',true);
    if(NT.Game.state==='paused')this.panel(ctx,'TIDE ON','HOLD','','P to continue     R restart','PAUSED',false);
    if(NT.Game.state==='gameover')this.panel(ctx,'THE TIDE','TURNS','FINAL SCORE  '+String(S.value).padStart(6,'0')+'     BEST  '+String(S.best).padStart(6,'0'),'','PRESS R TO RETRY',false);
  },
  panel(ctx,a,b,sub,controls,action,title) {
    ctx.fillStyle='rgba(5,9,30,.77)';ctx.fillRect(0,0,1280,800);
    ctx.textAlign='center';ctx.shadowColor=NT.C.cyan;ctx.shadowBlur=24;ctx.fillStyle='#bafcff';ctx.font='900 76px system-ui';ctx.fillText(a,640,285);
    ctx.shadowColor=NT.C.pink;ctx.fillStyle='#ff76dc';ctx.fillText(b,640,365);ctx.shadowBlur=0;
    if(title) {
      ctx.fillStyle='#d5e9ff';ctx.font='20px system-ui';ctx.fillText(sub,640,432);
      ctx.fillStyle='#acbeda';ctx.font='bold 15px system-ui';ctx.fillText(controls,640,483);
    } else {
      ctx.fillStyle='#e6f4ff';ctx.font='bold 25px system-ui';ctx.fillText(sub,640,458);
      ctx.fillStyle='#acbeda';ctx.font='bold 15px system-ui';ctx.fillText(controls,640,498);
    }
    ctx.fillStyle=NT.C.gold;ctx.font='bold 20px system-ui';ctx.fillText(action,640,552);
    ctx.fillStyle='rgba(199,218,250,.63)';ctx.font='14px system-ui';ctx.fillText('GOLD GATES  ·  PEARLS  ·  MINEFIELD',640,590);
  }
};
