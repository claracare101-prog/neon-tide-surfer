'use strict';
window.NT = {
  C: { width:1280, height:800, playerX:330, gravity:1550, jump:-670, dive:480,
    speed:285, speedPerWave:38, waveSeconds:30, gatesPerWave:10, gatePoints:100, pearlPoints:25,
    obstacleIntervalBase:3.2, obstacleIntervalGrowth:.13, obstacleIntervalFloor:1.55,
    nearMissDistance:100, invulnerabilitySeconds:1.8,
    cyan:'#22d3ee', indigo:'#0b1030', gold:'#ffdc83', pink:'#ff66d8', danger:'#ff735e' },
  clamp:(v,a,b)=>Math.max(a,Math.min(b,v))
};
