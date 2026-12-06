import * as THREE from '../../vendor/three.module.min.js';

export const defaultCameraPitch=.44;

export function clampCameraPitch(pitch){
  return THREE.MathUtils.clamp(pitch,.10,1.17);
}

export function clampCameraZoom(zoom){
  return THREE.MathUtils.clamp(zoom,.68,2.2);
}

export function createCameraRig(camera,state){
  const target=new THREE.Vector3(), view=new THREE.Vector3();
  let snapped=true;
  function positionCamera(dt){
    if(state.playing){
      const fieldOfView=state.inside?54:48;
      if(camera.fov!==fieldOfView){camera.fov=fieldOfView;camera.updateProjectionMatrix();}
      const radius=(state.inside?(camera.aspect<.83?4.8:4.8):(camera.aspect<.83?12.6:11.1))/Math.cos(defaultCameraPitch);
      const bearingX=Math.sin(state.angle),bearingZ=Math.cos(state.angle);
      const distance=radius*Math.cos(state.pitch);
      const lookAhead=state.inside?2.1:1;
      target.set(state.x-bearingX*lookAhead,1.55,state.z-bearingZ*lookAhead);
      view.set(target.x+bearingX*distance,target.y+radius*Math.sin(state.pitch),target.z+bearingZ*distance);
    }else if(camera.aspect<.83){
      target.set(0,1,-1); view.set(8,47,71);
    }else{
      target.set(-7.7,1,-1); view.set(10,50,60);
    }
    view.sub(target).multiplyScalar(state.zoom??1).add(target);
    if(snapped){camera.position.copy(view);snapped=false;}else camera.position.lerp(view,1-Math.exp(-dt*8));
    camera.lookAt(target); camera.updateMatrixWorld();
  }
  function snap(){snapped=true;}
  return {positionCamera,snap};
}
