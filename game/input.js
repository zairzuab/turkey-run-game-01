/* Keyboard steering and mouse-triggered decoy dash. */
class EscapeInput {
  constructor(canvas, actions) {
    this.keys = new Set();
    window.addEventListener('keydown', e => {
      if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)) e.preventDefault();
      this.keys.add(e.code);
      if(e.repeat) return;
      if(e.code==='Space') actions.action();
      if(e.code==='Enter') actions.confirm();
      if(e.code==='KeyP'||e.code==='Escape') actions.pause();
      if(e.code==='KeyM') actions.sound();
    });
    window.addEventListener('keyup', e=>this.keys.delete(e.code));
    window.addEventListener('blur',()=>{ this.keys.clear();actions.blur(); });
    canvas.addEventListener('pointerdown',e=>{if(e.button===0) actions.action();});
  }
  direction() {
    const has=(...keys)=>keys.some(k=>this.keys.has(k));
    return {x:Number(has('KeyD','ArrowRight'))-Number(has('KeyA','ArrowLeft')),y:Number(has('KeyS','ArrowDown'))-Number(has('KeyW','ArrowUp'))};
  }
}
