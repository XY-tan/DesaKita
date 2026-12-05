export function canWalk(blocks,x,z){
  return Math.abs(x)<19.6&&z>-15&&z<17.5&&!blocks.some(([left,right,back,front])=>x>left-.26&&x<right+.26&&z>back-.26&&z<front+.26);
}

export function movePlayer(state,dt,keys,blocks){
    let stepX=0,stepZ=0;
    if(state.playing){
      const horizontal=Number(keys.has('right'))-Number(keys.has('left'));
      const forward=Number(keys.has('up'))-Number(keys.has('down'));
      if(horizontal||forward){
        const step=dt*5.45/Math.hypot(horizontal,forward);
        stepX=(Math.cos(state.angle)*horizontal-Math.sin(state.angle)*forward)*step;
        stepZ=(-Math.sin(state.angle)*horizontal-Math.cos(state.angle)*forward)*step;
        if(canWalk(blocks,state.x+stepX,state.z)) state.x+=stepX; else stepX=0;
        if(canWalk(blocks,state.x,state.z+stepZ)) state.z+=stepZ; else stepZ=0;
      }
    }
  return {stepX,stepZ};
}

export function posePlayer(state,player,playerShadow,stepX,stepZ){
    if(stepX||stepZ) player.group.rotation.y=Math.atan2(stepX,stepZ);
    const gait=(stepX||stepZ)?Math.sin(state.elapsed*13)*.49:0;
    player.feet.forEach((leg,index)=>leg.rotation.x=gait*(index?1:-1));
    player.arms.forEach((arm,index)=>arm.rotation.x=-gait*(index?1:-1));
    player.group.position.set(state.x,Math.abs(gait)*.095,state.z); playerShadow.position.set(state.x,.032,state.z);
}
