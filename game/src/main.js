'use strict';
NT.Game = {
  state:'title',time:0,last:0,accumulator:0,shake:0,banner:'',bannerTime:0,particles:[],seed:1,isShot:false,
  init() {
    const canvas=document.getElementById('game');this.canvas=canvas;this.ctx=canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled=true;this.ctx.imageSmoothingQuality='high';
    NT.Score.load();NT.Input.init(canvas);
    const query=new URLSearchParams(window.location.search);
    const seed=Number(query.get('seed'))||1;this.seed=seed>>>0;
    const shot=query.get('shot');if(shot)NT.Shots.apply(shot,this.seed);
    this.last=performance.now();requestAnimationFrame(now=>this.frame(now));
    document.documentElement.dataset.ready='true';
  },
  start() {if(this.state!=='title')return;this.restart(this.seed);this.state='playing';NT.Audio.unlock();},
  pause() {if(this.state==='playing')this.state='paused';else if(this.state==='paused')this.state='playing';},
  restart(seed=this.seed,autoStart=false) {
    this.seed=seed>>>0||1;this.time=0;this.shake=0;this.banner='';this.bannerTime=0;this.particles=[];this.accumulator=0;this.isShot=false;
    NT.Wave.reset();NT.Surfer.reset();NT.Score.reset();NT.Obstacles.reset(this.seed);this.state=autoStart?'playing':'title';
  },
  burst(x,y,color,count) {
    const rng=NT.RNG((this.seed+this.particles.length*997+Math.floor(this.time*1000))>>>0);
    for(let i=0;i<count;i++){const a=rng.next()*Math.PI*2,s=35+rng.next()*210;this.particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.45+rng.next()*.7,color,size:2+rng.next()*4});}
  },
  update(dt) {
    if(this.state==='playing') {
      this.time+=dt;NT.Wave.update(dt);NT.Surfer.update(dt);
      if(!this.isShot)NT.Obstacles.update(dt);
      this.bannerTime=Math.max(0,this.bannerTime-dt);
    }
    NT.Score.update(dt);
    for(const p of this.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=220*dt;p.life-=dt;}
    this.particles=this.particles.filter(p=>p.life>0);this.shake=Math.max(0,this.shake-dt);
  },
  draw() {
    const ctx=this.ctx;ctx.save();
    if(this.shake>0)ctx.translate((Math.random()-.5)*this.shake*22,(Math.random()-.5)*this.shake*18);
    NT.Wave.draw(ctx,this.time);
    NT.Obstacles.draw(ctx,this.time);
    for(const p of this.particles){ctx.globalAlpha=Math.min(1,p.life*2);ctx.fillStyle=p.color;ctx.shadowColor=p.color;ctx.shadowBlur=12;ctx.beginPath();ctx.arc(p.x,p.y,p.size*Math.min(1,p.life*3),0,Math.PI*2);ctx.fill();}
    ctx.globalAlpha=1;ctx.shadowBlur=0;NT.Surfer.draw(ctx,this.time);NT.HUD.draw(ctx);ctx.restore();
  },
  frame(now) {
    const elapsed=Math.min(.05,Math.max(0,(now-this.last)/1000));this.last=now;
    if(this.state==='playing'&&!this.isShot) {
      this.accumulator+=elapsed;const step=1/120;
      while(this.accumulator>=step){this.update(step);this.accumulator-=step;}
    } else if(this.state==='playing') this.update(elapsed);
    else {this.bannerTime=Math.max(0,this.bannerTime-elapsed);this.update(elapsed);}
    this.draw();requestAnimationFrame(t=>this.frame(t));
  }
};
window.__neontide = {
  get state(){return NT.Game.state;},get score(){return NT.Score.value;},get lives(){return NT.Score.lives;},get wave(){return NT.Wave.number;},
  start(){NT.Game.start();},jump(){NT.Game.start();NT.Surfer.jump();},dive(){NT.Surfer.dive();},setShot(name){return NT.Shots.apply(name,NT.Game.seed);}
};
window.addEventListener('load',()=>NT.Game.init(),{once:true});
