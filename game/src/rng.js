'use strict';
NT.RNG = function(seed) {
  let value = seed >>> 0;
  return {
    next() {
      value += 0x6D2B79F5;
      let t = value;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    },
    between(a,b) { return a + (b-a)*this.next(); },
    pick(list) { return list[Math.floor(this.next()*list.length)]; }
  };
};
