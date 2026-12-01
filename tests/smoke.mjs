import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const context={console,Math,URLSearchParams,performance:{now:()=>0},requestAnimationFrame:()=>0,
  localStorage:{getItem:()=>null,setItem:()=>{}},document:{documentElement:{dataset:{}},getElementById:()=>null},
  addEventListener:()=>{},location:{search:''}};
context.window=context;
vm.createContext(context);
for(const name of ['config.js','rng.js','wave.js','surfer.js','obstacles.js','score.js','audio.js','shots.js','main.js'])
  vm.runInContext(readFileSync(path.join(root,'game/src',name),'utf8'),context,{filename:name});
const NT=context.NT;
NT.Audio.play=()=>{};NT.Audio.unlock=()=>{};
const checks=[];
function check(name,fn){try{fn();checks.push(name);console.log('PASS '+name);}catch(e){console.error('FAIL '+name+': '+e.message);process.exitCode=1;}}
check('boot exposes title state and smoke API',()=>{assert.equal(context.__neontide.state,'title');assert.equal(typeof context.__neontide.start,'function');});
check('jump and dive change vertical velocity',()=>{
  NT.Game.restart(1);NT.Game.start();NT.Surfer.jump();assert.ok(NT.Surfer.vy<0);
  NT.Surfer.dive();assert.equal(NT.Surfer.vy,NT.C.dive);
});
check('passing a gate adds score',()=>{
  NT.Game.restart(3);NT.Game.start();const before=NT.Score.value;
  NT.Obstacles.make('gate',NT.Surfer.x+2,NT.Surfer.y);NT.Obstacles.update(.02);
  assert.equal(NT.Score.value,before+NT.C.gatePoints);
});
check('mine hit costs exactly one life',()=>{
  NT.Game.restart(4);NT.Game.start();const before=NT.Score.lives;
  NT.Obstacles.make('mine',NT.Surfer.x,NT.Surfer.y);NT.Obstacles.update(.001);
  assert.equal(NT.Score.lives,before-1);
});
check('ten gates advance the wave',()=>{
  NT.Game.restart(5);NT.Game.start();
  for(let i=0;i<10;i++)NT.Score.award('gate',0,0,false);
  NT.Wave.update(0);assert.equal(NT.Wave.number,2);
});
check('game over is reachable at zero lives',()=>{
  NT.Game.restart(6);NT.Game.start();
  for(let i=0;i<3;i++){NT.Surfer.invulnerable=0;NT.Score.hit();}
  assert.equal(NT.Score.lives,0);assert.equal(NT.Game.state,'gameover');
});
check('restart restores a new ride',()=>{
  NT.Game.restart(7);NT.Game.start();NT.Score.hit();NT.Game.restart(8,true);
  assert.equal(NT.Score.lives,3);assert.equal(NT.Score.value,0);assert.equal(NT.Game.state,'playing');
});
check('same seed repeats the obstacle sequence',()=>{
  const sequence=seed=>{NT.Game.restart(seed);const result=[];for(let i=0;i<6;i++){NT.Obstacles.spawn();result.push(NT.Obstacles.items.map(o=>[o.kind,o.x,o.y]));NT.Obstacles.items=[];}return JSON.stringify(result);};
  assert.equal(sequence(123),sequence(123));assert.notEqual(sequence(123),sequence(124));
});
check('game files contain no external URL references',()=>{
  const visit=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?visit(path.join(dir,e.name)):[path.join(dir,e.name)]);
  const files=visit(path.join(root,'game'));
  for(const file of files)assert.doesNotMatch(readFileSync(file,'utf8'),/https?:\/\//,path.relative(root,file));
});
if(checks.length!==9)process.exitCode=1;
