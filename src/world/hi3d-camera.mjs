import * as THREE from '../../vendor/three.module.min.js';

export function createCameraRig(camera,state){
  const target=new THREE.Vector3(), view=new THREE.Vector3();
  let snapped=true;
  function positionCamera(dt){
    if(state.playing){
      const distance=camera.aspect<.83?14.2:12.7;
      target.set(state.x-1.0*Math.sin(state.angle),1.55,state.z-1.0*Math.cos(state.angle));
      view.set(state.x+Math.sin(state.angle)*distance,7.55,state.z+Math.cos(state.angle)*distance);
    }else if(camera.aspect<.83){
      target.set(-1,1,-1); view.set(16,28,48);
    }else{
      target.set(-6,1,-1); view.set(19,25,33);
    }
    if(snapped){camera.position.copy(view);snapped=false;}else camera.position.lerp(view,1-Math.exp(-dt*8));
    camera.lookAt(target); camera.updateMatrixWorld();
  }
  function snap(){snapped=true;}
  return {positionCamera,snap};
}
