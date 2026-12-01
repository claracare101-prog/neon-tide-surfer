'use strict';
NT.Input = {
  init(canvas) {
    window.addEventListener('keydown',e=>{
      const k=e.key.toLowerCase();
      if([' ','arrowup','arrowdown'].includes(k))e.preventDefault();
      if(k===' '||k==='arrowup') {NT.Audio.unlock();NT.Game.start();NT.Surfer.jump();}
      if(k==='arrowdown') {NT.Audio.unlock();NT.Surfer.dive();}
      if(k==='p')NT.Game.pause();
      if(k==='r')NT.Game.restart(NT.Game.seed,true);
      if(k==='m'){NT.Audio.unlock();NT.Audio.toggle();}
    });
    const tap=e=>{e.preventDefault();NT.Audio.unlock();if(NT.Game.state==='title')NT.Game.start();NT.Surfer.jump();};
    canvas.addEventListener('pointerdown',tap,{passive:false});
    canvas.addEventListener('contextmenu',e=>e.preventDefault());
  }
};
