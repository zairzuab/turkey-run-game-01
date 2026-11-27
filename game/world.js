/* Simulation, obstacle generation, pursuit, collision and run scoring. */
const STAGES = [
  { name: 'THE FARMYARD', tip: 'Hay bales ahead. A dash drops a feather decoy.' },
  { name: 'THE PANTRY', tip: 'Carving knives mark their lane before they fly.' },
  { name: 'ONE LAST KITCHEN', tip: 'Hot ovens breathe fire. Dash through or go around.' }
];
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
class EscapeWorld {
  constructor(seed = 12) { this.seed = seed >>> 0; this.reset(); }
  random() { this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0; return this.seed / 4294967296; }
  reset() {
    this.mode = 'title'; this.time = 0; this.distance = 0; this.score = 0;
    this.stage = 0; this.lives = 3; this.spawn = 1.1; this.scroll = 0;
    this.player = { x: 405, y: 440, dash: 0, cooldown: 0, invincible: 0 };
    this.farmer = { x: 150, y: 448, distracted: 0 };
    this.hazards = []; this.corn = []; this.particles = []; this.decoys = [];
    this.message = ''; this.messageTime = 0; this.reason = ''; this.dodged = 0;
    this.shake = 0; this.combo = 0;
  }
  start() { this.reset(); this.mode = 'play'; this.announce('THE GATE IS OPEN. MAKE A RUN FOR IT!', 2.8); }
  announce(text, seconds = 2) { this.message = text; this.messageTime = seconds; }
  dash() {
    const p = this.player;
    if (this.mode !== 'play' || p.cooldown > 0) return;
    p.dash = .46; p.cooldown = 3.4;
    this.decoys.push({ x: p.x, y: p.y, life: 1.3 });
    this.farmer.distracted = 1.25;
    this.announce('DECOY DROPPED. NOT THE BRIGHTEST FARMER.', 1.4);
    this.burst(p.x, p.y, '#f6d28a', 12); Sound.cue('dash');
  }
  burst(x,y,color,count = 9) {
    for (let i=0; i<count; i++) this.particles.push({x,y,vx:(this.random()-.5)*240,vy:(this.random()-.6)*220,life:.5+this.random()*.5,color});
  }
  hit(reason) {
    const p = this.player;
    if (p.invincible > 0 || p.dash > 0) return;
    this.lives--; this.combo = 0; p.invincible = 1.65; this.shake = .28;
    this.farmer.x = Math.min(p.x - 50, this.farmer.x + 90);
    this.burst(p.x,p.y,'#f3b65c',18); Sound.cue('hit');
    this.announce(reason + ' — KEEP RUNNING!', 1.9);
    if (this.lives <= 0) this.finish(false, reason);
  }
  finish(escaped, reason = '') {
    if (this.mode !== 'play') return;
    this.mode = escaped ? 'escaped' : 'caught'; this.reason = reason;
    if (escaped) { this.distance = 900; this.score += this.lives * 250; this.burst(this.player.x,this.player.y,'#ffd36e',50); }
    Sound.cue(escaped ? 'win' : 'lose');
  }
  spawnHazards() {
    const lane = 310 + Math.floor(this.random() * 4) * 90;
    const roll = this.random();
    const type = this.stage === 0 ? 'hay' : this.stage === 1 ? (roll < .7 ? 'knife' : 'hay') : (roll < .55 ? 'oven' : 'knife');
    this.hazards.push({type,x:1290,y:lane,age:0,passed:false,phase:this.random()*2});
    const safeLane = lane > 440 ? lane-90 : lane+90;
    for(let i=0;i<3;i++) this.corn.push({x:1380+i*48,y:safeLane,phase:i});
    if (type === 'knife') Sound.cue('warn');
  }
  update(dt, input) {
    if (this.mode !== 'play') return;
    this.time += dt;
    const previousStage = this.stage;
    this.distance += dt * 17;
    this.stage = Math.min(2, Math.floor(this.distance / 300));
    if (previousStage !== this.stage) { this.announce(STAGES[this.stage].name + ' — NO TURNING BACK', 3); this.burst(620,350,'#f8cd72',25); }
    const speed = 170 + this.stage * 24;
    this.scroll += dt * speed;
    this.score += dt * 5;
    this.messageTime = Math.max(0, this.messageTime - dt); this.shake = Math.max(0,this.shake-dt);
    const p = this.player, f = this.farmer;
    p.cooldown = Math.max(0,p.cooldown-dt); p.dash = Math.max(0,p.dash-dt); p.invincible = Math.max(0,p.invincible-dt);
    const length = Math.hypot(input.x,input.y) || 1;
    p.x = clamp(p.x + input.x/length * dt * (p.dash > 0 ? 520 : 260), 205, 885);
    p.y = clamp(p.y + input.y/length * dt * (p.dash > 0 ? 520 : 275), 283, 620);
    f.distracted = Math.max(0,f.distracted-dt);
    const targetY = f.distracted > 0 && this.decoys.length ? this.decoys[this.decoys.length-1].y : p.y;
    f.y += clamp(targetY-f.y,-1,1) * dt * (f.distracted > 0 ? 70 : 140+this.stage*15);
    const targetX = p.x - (f.distracted > 0 ? 310 : 170 - this.stage*14);
    f.x += (targetX-f.x)*dt*(f.distracted > 0 ? 2 : .6);
    if (Math.hypot(f.x-p.x,f.y-p.y) < 62 && p.dash <= 0) this.finish(false,'The farmer caught your trail');
    this.spawn -= dt;
    if(this.spawn <= 0) { this.spawnHazards(); this.spawn = 1.65 - this.stage*.15 + this.random()*.4; }
    for(const h of this.hazards) {
      h.age += dt;
      h.x -= dt * (h.type === 'knife' ? speed+100 : speed);
      const dx = Math.abs(h.x-p.x), dy = Math.abs(h.y-p.y);
      const hot = h.type !== 'oven' || Math.sin(h.age*2.8+h.phase) > -.35;
      const width = h.type === 'oven' ? (hot ? 112 : 57) : h.type === 'hay' ? 54 : 66;
      if(dx < width && dy < (h.type === 'knife' ? 24 : 49)) this.hit(h.type === 'oven' ? 'SINGED BY THE OVEN' : h.type === 'knife' ? 'CLIPPED BY THE CARVING KNIFE' : 'TUMBLED OVER THE HAY');
      if(!h.passed && h.x < p.x-100) { h.passed = true; this.dodged++; this.score += 15; }
    }
    for(const c of this.corn) {
      c.x -= dt * speed;
      if(!c.taken && Math.hypot(c.x-p.x,c.y-p.y) < 36) {
        c.taken = true; this.combo++; this.score += 25 + Math.min(this.combo,10)*5;
        p.cooldown = Math.max(0,p.cooldown-.22);
        this.burst(c.x,c.y,'#ffda71',6); Sound.cue('corn');
      }
    }
    this.hazards = this.hazards.filter(h=>h.x>-150);
    this.corn = this.corn.filter(c=>c.x>-50 && !c.taken);
    for(const d of this.decoys) d.life -= dt;
    this.decoys = this.decoys.filter(d=>d.life>0);
    for(const a of this.particles) {a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=250*dt;a.life-=dt;}
    this.particles = this.particles.filter(a=>a.life>0);
    if(this.distance >= 900) this.finish(true);
  }
}
