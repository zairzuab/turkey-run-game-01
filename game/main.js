/* Screen lifecycle, persistent personal best, HUD and fixed-step game loop. */
(() => {
  const el=id=>document.getElementById(id);
  const params=new URLSearchParams(location.search);
  const world=new EscapeWorld(Number(params.get('seed')) || Date.now());
  const renderer=new EscapeRenderer(el('scene'));
  let paused=false, last=performance.now(), accumulator=0, displayedMode='', best=0;
  try {best=Number(localStorage.getItem('not-this-thanksgiving-best'))||0;} catch {}
  function startRun() {
    paused=false;world.start();Sound.unlock();displayedMode='';syncUI();
  }
  function togglePause() { if(world.mode==='play') {paused=!paused;syncUI();} }
  function toggleSound() {
    Sound.unlock();Sound.enabled=!Sound.enabled;
    el('sound').textContent=Sound.enabled?'SOUND ON':'SOUND OFF';
    el('sound').setAttribute('aria-pressed',String(Sound.enabled));
    if(Sound.enabled) Sound.cue('corn');
  }
  const input=new EscapeInput(el('scene'),{
    action:()=>{if(world.mode==='title') startRun();else if(!paused) world.dash();},
    confirm:()=>world.mode==='play'? (paused&&togglePause()):startRun(),
    pause:togglePause,sound:toggleSound,
    blur:()=>{if(world.mode==='play'){paused=true;syncUI();}}
  });
  el('start').onclick=startRun;el('restart').onclick=startRun;el('resume').onclick=togglePause;
  el('pause').onclick=togglePause;el('sound').onclick=toggleSound;
  function syncUI() {
    const ended=world.mode==='caught'||world.mode==='escaped';
    el('title').hidden=world.mode!=='title';
    el('hud').hidden=world.mode==='title';el('stage').hidden=world.mode!=='play';el('bottom').hidden=world.mode==='title';
    el('end').hidden=!ended;el('paused').hidden=!paused;
    el('distance').textContent=String(Math.floor(world.distance)).padStart(3,'0');
    el('score').textContent=String(Math.floor(world.score)).padStart(4,'0');
    el('lives').textContent=Array.from({length:3},(_,i)=>i<world.lives?'●':'○').join(' ');
    el('progress-fill').style.width=`${world.distance/9}%`;
    el('stage-number').textContent=`0${world.stage+1} / 03`;
    el('stage-name').textContent=STAGES[world.stage].name;el('stage-tip').textContent=STAGES[world.stage].tip;
    el('dash-status').textContent=world.player.cooldown>0?`DECOY RECHARGING · ${world.player.cooldown.toFixed(1)}s`:'DECOY DASH READY';
    el('message').hidden=world.messageTime<=0||world.mode!=='play'||paused;
    el('message').textContent=world.message;
    if(ended && displayedMode!==world.mode) {
      best=Math.max(best,Math.floor(world.score));
      try{localStorage.setItem('not-this-thanksgiving-best',String(best));}catch{}
      const won=world.mode==='escaped';
      el('end-kicker').textContent=won?'THE DINNER PLAN HAS CHANGED':'SO CLOSE. SO VERY UNCOOKED.';
      el('end-heading').innerHTML=won?'FREE RANGE.<br><em>FOREVER.</em>':'A FOWL<br><em>ENDING.</em>';
      el('end-description').textContent=won?'Nine hundred meters. One very disappointed farmer. You made it to the woods — dinner is officially cancelled.':`${world.reason}. Next time, save a dash for trouble. A decoy buys you room to breathe.`;
      el('end-distance').textContent=`${Math.floor(world.distance)} m`;
      el('end-score').textContent=Math.floor(world.score);
      el('best-score').textContent=best;
    }
    displayedMode=world.mode;
  }
  // Photography presets use exactly the same world, artwork, HUD and screens as play.
  // They only choose initial conditions; no screenshot is assembled outside the game.
  if(params.get('shot')==='play') {
    world.start();world.distance=657;world.stage=2;world.score=1360;world.time=38.6;world.scroll=440;
    world.player.x=465;world.player.y=462;world.farmer.x=243;world.farmer.y=476;world.spawn=3;
    world.hazards=[{type:'oven',x:812,y:365,age:2.6,phase:0,passed:false},{type:'knife',x:1056,y:555,age:1,phase:0,passed:false},{type:'hay',x:1070,y:310,age:1,phase:0,passed:false}];
    world.corn=[{x:640,y:455,phase:0},{x:700,y:455,phase:1},{x:760,y:455,phase:2}];
    world.announce('THE EXIT IS CLOSE. DON’T BECOME THE MAIN COURSE.',3);
  }
  if(['caught','escaped'].includes(params.get('shot'))) {
    world.start();world.stage=2;world.distance=params.get('shot')==='escaped'?900:724;world.score=1825;
    if(params.get('shot')==='caught') world.lives=0;
    world.finish(params.get('shot')==='escaped','CLIPPED BY THE CARVING KNIFE');
  }
  // Read-only diagnostics make local browser verification reproducible.
  window.escapeGame={world,input,startRun,get paused(){return paused;}};
  syncUI();
  function frame(now) {
    const elapsed=Math.min(.08,(now-last)/1000);last=now;
    if(!paused) {
      accumulator+=elapsed;
      while(accumulator>=1/120) {world.update(1/120,input.direction());accumulator-=1/120;}
      if(world.mode==='play') Sound.update(elapsed);
    }
    renderer.draw(world,now/1000);syncUI();requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
