/* Hand-drawn canvas characters and props. No images or external artwork. */
const Art = {
  ink:'#243d32', cream:'#fff0c9',
  oval(c,x,y,rx,ry,fill,stroke=null,line=3) {
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();
    if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.stroke();}
  },
  path(c,points,fill,stroke=null,line=3) {
    c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=fill;c.fill();
    if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.lineJoin='round';c.stroke();}
  },
  line(c,points,color,width=3) {
    c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();
  },
  box(c,x,y,w,h,color,r=5,stroke=null) {
    c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();
    if(stroke){c.lineWidth=3;c.strokeStyle=stroke;c.stroke();}
  },
  label(c,text,x,y,size=16,color='#fff0c9',align='center') {
    c.font=`bold ${size}px Arial`;c.fillStyle=color;c.textAlign=align;c.fillText(text,x,y);
  },
  turkey(c,x,y,scale=1,time=0,dash=false) {
    c.save();c.translate(x,y);c.scale(scale,scale);
    this.oval(c,0,13,46,13,'#112e2940');
    const bob = Math.sin(time*13)*3;
    c.translate(0,bob);
    // Fan of individually outlined autumn feathers.
    for(let i=0;i<7;i++) {
      c.save();c.translate(-22,-17);c.rotate(-1.22+i*.36);
      this.oval(c,0,-33,12,39,i%2?'#d47e39':'#a65032',this.ink,2.8);
      this.oval(c,0,-52,7,14,i%2?'#f8bf64':'#e8a253');
      this.line(c,[[0,-4],[0,-48]],'#733d2a',2);c.restore();
    }
    const step=Math.sin(time*15)*11;
    this.line(c,[[-5,1],[-14+step,20],[-26+step,22]],'#efaf4e',5);
    this.line(c,[[15,3],[22-step,20],[35-step,21]],'#efaf4e',5);
    this.oval(c,0,-17,36,30,'#7a432f',this.ink);
    this.oval(c,6,-13,25,20,'#b66a39');
    c.save();c.translate(0,-19);c.rotate(dash?-.8:-.25);
    this.oval(c,0,0,23,12,'#df9850',this.ink,2.5);
    this.line(c,[[-12,-1],[4,4],[12,1]],'#9c5b35',2);c.restore();
    this.oval(c,29,-47,16,26,'#eac294',this.ink,3);
    this.oval(c,31,-61,19,17,'#f2d2a3',this.ink,3);
    this.path(c,[[46,-64],[65,-55],[47,-49]],'#f6b443',this.ink,2.5);
    this.oval(c,48,-43,5,13,'#c94c3a',this.ink,2);
    this.oval(c,38,-65,7,9,'#fff9df');this.oval(c,41,-65,3,5,this.ink);
    this.line(c,[[30,-78],[40,-80],[45,-76]],this.ink,3);
    this.oval(c,28,-80,6,5,'#cb503d',this.ink,2);
    // A little bandana makes this fugitive unmistakable.
    this.path(c,[[18,-39],[42,-40],[39,-31],[23,-30]],'#5da69a',this.ink,2);
    this.path(c,[[20,-34],[5,-34],[14,-21]],'#5da69a',this.ink,2);
    if(dash) {this.line(c,[[-70,-25],[-105,-25]],'#fff1bd',4);this.line(c,[[-65,-7],[-89,-7]],'#fff1bd',3);}
    c.restore();
  },
  farmer(c,x,y,scale=1,time=0,distracted=false) {
    c.save();c.translate(x,y);c.scale(scale,scale);
    this.oval(c,0,21,36,12,'#122d2840');
    const step=Math.sin(time*10)*12;
    this.line(c,[[-12,-10],[-16+step,17],[-28+step,18]],'#293e37',12);
    this.line(c,[[13,-10],[18-step,17],[29-step,18]],'#293e37',12);
    this.box(c,-24,-67,48,58,'#b14f39',12,this.ink);
    this.path(c,[[-18,-48],[18,-48],[23,-6],[-21,-6]],'#d0a25e',this.ink);
    this.line(c,[[-14,-61],[-9,-32],[12,-32],[17,-61]],'#e0bb77',6);
    this.oval(c,0,-83,22,26,'#dfb17e',this.ink);
    this.path(c,[[-16,-79],[0,-71],[18,-81],[13,-58],[-11,-58]],'#e5d3a5',this.ink,2);
    this.oval(c,8,-88,3,3,this.ink);this.line(c,[[-2,-94],[12,-95]],this.ink,3);
    this.oval(c,20,-80,9,6,'#d79867',this.ink,2);
    this.box(c,-27,-119,54,30,'#c39c58',8,this.ink);
    this.box(c,-38,-97,78,10,'#e3bd74',4,this.ink);
    this.line(c,[[21,-55],[43,-40],[58,-66]],'#b14f39',13);
    this.oval(c,58,-67,8,8,'#dfb17e',this.ink,2);
    this.line(c,[[59,-28],[59,-121]],'#c09a61',5);
    this.line(c,[[45,-130],[45,-111],[74,-111],[74,-130]],'#a8b7a1',4);
    this.line(c,[[59,-111],[59,-135]],'#a8b7a1',4);
    this.label(c,distracted?'?':'!',-3,-143,26,distracted?'#fbd778':'#f4c160');
    c.restore();
  },
  hay(c,x,y) {
    c.save();c.translate(x,y);this.oval(c,0,26,55,13,'#152d2640');
    this.box(c,-48,-27,94,57,'#d6a146',10,this.ink);
    this.box(c,-45,-32,88,13,'#e6bd60',6,this.ink);
    for(let i=0;i<14;i++) this.line(c,[[-40+i*6,-17],[-43+i*6,20]],i%2?'#ebbe62':'#bb8137',2);
    this.line(c,[[-22,-30],[-22,26]],'#6e7540',6);this.line(c,[[23,-30],[23,26]],'#6e7540',6);c.restore();
  },
  corn(c,x,y,time=0) {
    c.save();c.translate(x,y+Math.sin(time*4)*4);c.rotate(.3);
    this.oval(c,0,0,10,18,'#ffcf57',this.ink,2);
    for(let i=-1;i<=1;i++) for(let j=-2;j<=2;j++) this.oval(c,i*5,j*5,1.5,1.5,'#d08c34');
    this.path(c,[[-9,14],[-17,0],[-5,6],[1,21],[11,4],[15,1],[11,18],[0,25]],'#7f9e4d',this.ink,2);c.restore();
  },
  knife(c,x,y,time=0) {
    c.save();c.translate(x,y);c.rotate(-.1+Math.sin(time*3)*.05);
    this.oval(c,0,17,64,8,'#162c2840');
    this.path(c,[[-59,-8],[22,-8],[22,11],[-38,11],[-66,2]],'#e0e5cd',this.ink,3);
    this.line(c,[[-49,4],[17,4]],'#95b6b0',2);
    this.box(c,21,-11,49,24,'#914b32',5,this.ink);
    this.oval(c,33,0,2,2,'#f1cf86');this.oval(c,55,0,2,2,'#f1cf86');
    this.line(c,[[83,-4],[111,-4]],'#e6d8ad',3);this.line(c,[[87,8],[102,8]],'#e6d8ad',2);c.restore();
  },
  oven(c,x,y,time,phase) {
    c.save();c.translate(x,y);const hot=Math.sin(time*2.8+phase)>-.35;
    this.oval(c,0,35,73,16,'#122a2440');
    this.box(c,-51,-76,102,112,'#55766d',8,this.ink);
    this.box(c,-47,-71,94,24,'#d6c8a0',3,this.ink);
    for(let i=0;i<4;i++) this.oval(c,-32+i*21,-59,5,5,'#243d32');
    this.box(c,-42,-37,84,61,'#203c36',5,'#9baf92');
    this.box(c,-31,-26,62,36,hot?'#dd7536':'#624c32',3);
    this.line(c,[[-30,-39],[30,-39]],'#e2d0a5',5);
    if(hot) for(let i=0;i<5;i++) {
      const xx=-40+i*19, flick=Math.sin(time*12+i)*9;
      this.path(c,[[xx,21],[xx-12,5],[xx-8,-23-flick],[xx+3,-5],[xx+10,-32-flick],[xx+15,8],[xx+9,21]],'#f2ad44');
      this.path(c,[[xx,18],[xx-4,0],[xx+4,-11],[xx+9,15]],'#ffe18b');
    }
    this.label(c,hot?'HOT!':'hiss…',0,-91,13,hot?'#ffd475':'#bbd0b0');c.restore();
  },
  pumpkin(c,x,y,s=1) {
    c.save();c.translate(x,y);c.scale(s,s);this.oval(c,0,6,25,9,'#142d2940');
    for(let i=-1;i<=1;i++) this.oval(c,i*11,-6,15,20,i===0?'#d3883f':'#b76832',this.ink,2);
    this.line(c,[[0,-24],[3,-33],[10,-34]],'#637347',5);c.restore();
  },
  tree(c,x,y,s=1) {
    c.save();c.translate(x,y);c.scale(s,s);
    this.path(c,[[-8,0],[8,0],[7,-75],[37,-108],[29,-111],[4,-88],[-9,-136],[-18,-134],[-8,-74]],'#645b3b');
    for(let i=0;i<9;i++) {
      const angle=i*2.4;
      this.oval(c,Math.sin(angle)*46,-122+Math.cos(angle)*34,35,30,['#a85e35','#c1853e','#c49b4c'][i%3]);
    }
    c.restore();
  }
};
