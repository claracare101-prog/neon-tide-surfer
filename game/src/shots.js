'use strict';
NT.Shots = {
  apply(name,seed) {
    if(!name)return false;
    NT.Game.restart(seed);NT.Game.state='playing';NT.Game.isShot=true;
    NT.Game.time=5.3;NT.Wave.number=3;NT.Wave.elapsed=8;NT.Wave.gates=3;
    NT.Surfer.reset();NT.Surfer.y=468;NT.Surfer.vy=-30;
    NT.Obstacles.items=[];NT.Obstacles.timer=99;
    const add=(kind,x,y)=>NT.Obstacles.make(kind,x,y);
    if(name==='cover') {
      NT.Score.value=2840;NT.Score.lives=3;NT.Score.combo=4;
      add('gate',846,432);add('mine',1015,495);add('pearl',906,468);
    } else if(name==='nearmiss') {
      NT.Score.value=3175;NT.Score.combo=8;NT.Surfer.y=472;
      add('mine',356,469);add('pearl',334,467);NT.Score.float('+2x NEAR MISS',640,365,NT.C.pink);
      NT.Score.float('×8 COMBO',640,405,NT.C.gold);
    } else if(name==='latewave') {
      NT.Wave.number=6;NT.Wave.elapsed=11;NT.Score.value=14280;NT.Score.lives=2;NT.Score.combo=11;
      NT.Surfer.y=492;add('gate',620,365);add('mine',704,480);add('pearl',755,586);
      add('gate',890,600);add('mine',976,356);add('mine',1028,577);add('pearl',1040,470);add('gate',1152,390);
    } else if(name==='gameover') {
      NT.Wave.number=8;NT.Wave.elapsed=18;NT.Score.value=28650;NT.Score.best=30120;NT.Score.lives=0;NT.Score.combo=0;
      NT.Game.state='gameover';NT.Surfer.y=490;add('mine',980,476);
    } else return false;
    NT.Game.shotName=name;return true;
  }
};
