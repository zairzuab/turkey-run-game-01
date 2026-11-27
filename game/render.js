/* Scene composition: autumn farm, pantry and kitchen, with readable hazard lanes. */
class EscapeRenderer {
  constructor(canvas) { this.canvas=canvas; this.c=canvas.getContext('2d'); }
  backdrop(world, title=false) {
    const c=this.c, stage=title?0:world.stage, scroll=world.scroll;
    const sky=c.createLinearGradient(0,0,0,700);
    sky.addColorStop(0,'#254b43');sky.addColorStop(.48,'#89966b');sky.addColorStop(1,'#c6ab6d');
    c.fillStyle=sky;c.fillRect(0,0,1200,720);
    Art.oval(c,967,170,100,100,'#e7c47a');
    Art.oval(c,967,170,77,77,'#f0cf89');
    // Distant hills with etched fields.
    Art.path(c,[[0,200],[130,150],[283,199],[410,150],[598,207],[813,151],[1033,210],[1200,160],[1200,380],[0,380]],'#526d50');
    Art.path(c,[[0,240],[191,196],[394,250],[595,208],[835,260],[1050,209],[1200,245],[1200,365],[0,365]],'#748258');
    for(let i=0;i<13;i++) Art.line(c,[[i*100-100,320],[i*100+80,242]],'#b4ac7238',2);
    if(stage===0) {
      for(let i=0;i<7;i++) Art.tree(c,((i*238-scroll*.22)%1630+1630)%1630-180,278,.65+(i%3)*.12);
      const bx=title?660:920-(scroll*.12%1450);
      Art.path(c,[[bx-85,237],[bx-85,126],[bx,71],[bx+85,126],[bx+85,237]],'#a5563d','#30483a',4);
      Art.path(c,[[bx-100,128],[bx,61],[bx+100,128],[bx+79,137],[bx,86],[bx-78,137]],'#384e40','#243d32',4);
      Art.box(c,bx-43,163,86,75,'#6d4934',2,'#d7b576');
      Art.line(c,[[bx-40,166],[bx+40,234],[bx+40,167],[bx-40,234]],'#d7b576',4);
      Art.box(c,bx-17,112,34,29,'#edc575',2,'#293f34');
      for(let i=-1;i<13;i++) {
        const x=i*115-(scroll*.7%115);
        Art.box(c,x,219,9,77,'#c9b278',2,'#64744c');
        Art.line(c,[[x,244],[x+115,244]],'#cdb77f',7);Art.line(c,[[x,273],[x+115,273]],'#cdb77f',7);
      }
    } else {
      c.fillStyle=stage===1?'#586c50':'#3e6156';c.fillRect(0,95,1200,182);
      for(let x=-160;x<1300;x+=160) {
        const sx=x-scroll*.3%160;
        c.fillStyle='#bfd1aa18';c.fillRect(sx,102,2,170);
        Art.box(c,sx+20,130,113,96,stage===1?'#7b7950':'#8a9470',3,'#2a493b');
        Art.line(c,[[sx+75,136],[sx+75,219]],'#455e43',3);
        Art.oval(c,sx+67,178,3,3,'#eac989');Art.oval(c,sx+84,178,3,3,'#eac989');
        if(stage===1) {
          for(let j=0;j<3;j++) {Art.box(c,sx+26+j*31,105,21,30,['#ad7441','#c3924d','#6d9070'][j],4,'#294538');Art.box(c,sx+26+j*31,102,21,6,'#c7b47c',2);}
        }
      }
      Art.box(c,0,233,1200,24,'#d4c394',1,'#29463b');
      Art.box(c,0,258,1200,20,'#758d6d',0);
      if(stage===2) {Art.label(c,'FARMHOUSE KITCHEN  /  EXIT →',920,119,14,'#efd495');}
    }
    // The navigable ribbon occupies most of the composition.
    const ground=c.createLinearGradient(0,280,0,680);
    ground.addColorStop(0,stage===0?'#b9a36a':'#b0a179');ground.addColorStop(1,stage===0?'#d1b47c':'#d1c29a');
    c.fillStyle=ground;c.fillRect(0,284,1200,380);
    if(stage>0) {
      for(let i=-1;i<12;i++) for(let j=0;j<5;j++) {
        const x=i*140-(scroll%140),y=282+j*86;
        c.fillStyle=(i+j)%2===0?'#6e80651b':'#eee0b01a';c.fillRect(x,y,139,85);
        c.strokeStyle='#6c7d6338';c.lineWidth=1;c.strokeRect(x,y,140,86);
      }
    } else {
      for(let i=0;i<90;i++) {
        const x=((i*173.1-scroll)%1250+1250)%1250-25,y=300+(i*79%340);
        Art.line(c,[[x,y],[x+5,y-1]],i%3?'#8f8a523f':'#f7dc9b65',2);
      }
      for(let lane=0;lane<3;lane++) Art.line(c,[[0,354+lane*90],[1200,354+lane*90]],'#8c89532a',1);
    }
    Art.path(c,[[0,652],[100,642],[170,655],[290,641],[420,659],[570,644],[760,657],[900,641],[1040,653],[1200,641],[1200,720],[0,720]],'#3e6247');
    for(let i=0;i<40;i++) {
      const x=((i*89-scroll*.8)%1250+1250)%1250-25,y=665+i%3*12;
      Art.line(c,[[x,y+10],[x+3,y-7],[x+7,y+2],[x+15,y-10]],'#8e9b5d',2);
    }
    for(let i=0;i<6;i++) Art.pumpkin(c,((i*310-scroll*.85)%1650+1650)%1650-120,682,.65+i%2*.15);
    // Gentle vignette, still entirely drawn in the browser.
    const shade=c.createRadialGradient(600,400,150,600,360,720);
    shade.addColorStop(0,'#112d2000');shade.addColorStop(1,'#102e2c52');c.fillStyle=shade;c.fillRect(0,0,1200,720);
  }
  draw(world, clock) {
    const c=this.c, title=world.mode==='title';
    c.save();
    if(world.shake>0) c.translate(Math.sin(clock*90)*5,Math.cos(clock*73)*4);
    this.backdrop(world,title);
    if(title) {
      // A live, illustrated cover rather than a separate promotional image.
      c.save();c.translate(922,418);c.rotate(-.16);
      Art.oval(c,0,0,209,199,'#efd09316');
      c.setLineDash([3,9]);c.strokeStyle='#efcf8570';c.lineWidth=2;c.beginPath();c.ellipse(0,0,218,208,0,0,Math.PI*2);c.stroke();c.restore();
      Art.farmer(c,690,529,1.12,clock,false);
      Art.turkey(c,914,485,2.65,clock*.4,false);
      Art.hay(c,1140,570);Art.corn(c,1040,597,clock);Art.corn(c,1104,622,clock+1);
      Art.box(c,849,584,218,39,'#25493e',5,'#a9aa71');
      Art.label(c,'100% FREE-RANGE REBELLION',958,609,11,'#f4d38b');
      Art.label(c,'“COME BACK, SUPPER!”',685,346,12,'#f5deb0');
    } else {
      const p=world.player,f=world.farmer;
      // Warning lane reaches ahead of the knife, leaving time to steer.
      for(const h of world.hazards) if(h.type==='knife') {
        c.fillStyle='#a44d3430';c.fillRect(Math.max(p.x+40,h.x-470),h.y-26,Math.min(470,1200-h.x+470),52);
        c.setLineDash([10,10]);Art.line(c,[[p.x+65,h.y],[1200,h.y]],'#9c563d70',2);c.setLineDash([]);
        if(h.x>p.x+120) {Art.box(c,1115,h.y-17,67,31,'#843d2d',4);Art.label(c,'KNIFE !',1148,h.y+3,10,'#ffe0a0');}
      }
      for(const item of world.corn) Art.corn(c,item.x,item.y,clock+item.phase);
      for(const d of world.decoys) {
        c.save();c.globalAlpha=Math.min(1,d.life);c.translate(d.x,d.y);c.rotate(-.6);
        Art.oval(c,0,-18,10,30,'#dfaa60','#324a37',2);Art.line(c,[[0,12],[0,-38]],'#f5d291',2);c.restore();
      }
      const entities=world.hazards.map(h=>({y:h.y,draw:()=>h.type==='hay'?Art.hay(c,h.x,h.y):h.type==='knife'?Art.knife(c,h.x,h.y,clock):Art.oven(c,h.x,h.y,h.age,h.phase)}));
      entities.push({y:f.y,draw:()=>Art.farmer(c,f.x,f.y,1.02,world.time,f.distracted>0)});
      entities.push({y:p.y,draw:()=>{
        if(p.dash>0) {c.fillStyle='#fbe09e38';c.beginPath();c.ellipse(p.x-35,p.y-25,100,40,0,0,Math.PI*2);c.fill();}
        c.save();if(p.invincible>0) c.globalAlpha=.4+Math.sin(clock*35)*.25;
        Art.turkey(c,p.x,p.y,1.08,world.time,p.dash>0);c.restore();
        Art.path(c,[[p.x-7,p.y+35],[p.x+7,p.y+35],[p.x,p.y+29]],'#fff0ba');
        Art.label(c,'YOU',p.x,p.y+49,9,'#264a39');
      }});
      entities.sort((a,b)=>a.y-b.y).forEach(e=>e.draw());
      Art.label(c,f.distracted>0?'FOLLOWING THE DECOY':'FARMER IN PURSUIT',Math.max(88,f.x),f.y+51,10,'#673c2b');
      for(const a of world.particles) {c.globalAlpha=Math.min(1,a.life*2);Art.oval(c,a.x,a.y,4,2,a.color);c.globalAlpha=1;}
      if(world.distance>830 || world.mode==='escaped') {
        const x=1050;
        Art.box(c,x,204,10,430,'#2d4e3d');Art.box(c,x-45,225,170,48,'#2a5b47',5,'#e7c780');
        Art.label(c,'FREEDOM →',x+40,255,17,'#f5dfaa');
      }
      if(world.mode==='caught'||world.mode==='escaped') {c.fillStyle='#102e2b79';c.fillRect(0,0,1200,720);}
    }
    c.restore();
  }
}
