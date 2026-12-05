const keymap={w:'up',a:'left',s:'down',d:'right',arrowup:'up',arrowleft:'left',arrowdown:'down',arrowright:'right'};

export function bindControls(canvas,{active,start,interact,turn,pick}){
  const movement=new Set();
  let drag=null;
  function clear(){movement.clear();drag=null;}
  window.addEventListener('keydown',event=>{
    if(!active()||event.ctrlKey||event.metaKey||event.altKey)return;
    const key=event.key.toLowerCase();
    if(keymap[key]){event.preventDefault();start();movement.add(keymap[key]);}
    else if(key==='e'&&!event.repeat)interact();
  });
  window.addEventListener('keyup',event=>{const key=keymap[event.key.toLowerCase()];if(key)movement.delete(key);});
  window.addEventListener('blur',clear);
  for(const button of document.querySelectorAll('.touch button')){
    button.onpointerdown=event=>{
      if(!active())return;
      event.preventDefault();button.setPointerCapture(event.pointerId);start();movement.add(button.dataset.key);
    };
    button.onpointerup=button.onpointercancel=button.onlostpointercapture=()=>movement.delete(button.dataset.key);
  }
  canvas.onpointerdown=event=>{
    if(!active()||event.button!==0)return;
    canvas.setPointerCapture(event.pointerId);drag={start:event.clientX,x:event.clientX,y:event.clientY,moved:false};
  };
  canvas.onpointermove=event=>{
    if(!drag||!active())return;
    if(Math.hypot(event.clientX-drag.start,event.clientY-drag.y)>4)drag.moved=true;
    if(drag.moved){start();turn(-(event.clientX-drag.x)*.007);}
    drag.x=event.clientX;
  };
  canvas.onpointerup=event=>{if(drag&&!drag.moved&&active())pick(event.clientX,event.clientY);drag=null;};
  canvas.onpointercancel=()=>{drag=null;};
  return {movement,clear};
}
