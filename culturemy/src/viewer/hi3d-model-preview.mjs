import * as THREE from '../../vendor/three.module.min.js';

let previewRenderer;
export function mountPreview(canvas,id,model){
  if(!previewRenderer) previewRenderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
  const renderer=previewRenderer;
  renderer.setClearColor('#172a23',1);
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
  const scene=new THREE.Scene();
  scene.add(new THREE.HemisphereLight('#fff0d2','#7c927e',2.25));
  const lamp=new THREE.DirectionalLight('#ffdcab',2.5);lamp.position.set(-3,5,5);scene.add(lamp);
  const rig=new THREE.Group(); scene.add(rig); rig.add(model);
  const center=new THREE.Box3().setFromObject(model).getCenter(new THREE.Vector3());model.position.sub(center);
  const camera=new THREE.PerspectiveCamera(37,1,.1,35);
  let yaw=-.26, pitch=(['kolam','congkak','murukku'].includes(id))?.84:.23, drag=null;
  const output=canvas.getContext('2d');
  function paint(){
    const bounds=canvas.getBoundingClientRect(); if(!bounds.width||!bounds.height)return;
    const width=Math.round(bounds.width), height=Math.round(bounds.height);
    renderer.setSize(width,height,false);canvas.width=renderer.domElement.width;canvas.height=renderer.domElement.height;
    camera.aspect=width/height;camera.updateProjectionMatrix();const distance=Math.max(5.7,5.7/camera.aspect);
    camera.position.set(Math.sin(yaw)*Math.cos(pitch)*distance,Math.sin(pitch)*distance,Math.cos(yaw)*Math.cos(pitch)*distance);camera.lookAt(0,0,0);
    renderer.render(scene,camera);output.drawImage(renderer.domElement,0,0);
  }
  canvas.onpointerdown=event=>{canvas.setPointerCapture(event.pointerId);drag=[event.clientX,event.clientY];};
  canvas.onpointermove=event=>{if(drag){yaw-=(event.clientX-drag[0])*.015;pitch=Math.max(-1.2,Math.min(1.25,pitch+(event.clientY-drag[1])*.012));drag=[event.clientX,event.clientY];paint();}};
  canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;};
  canvas.onkeydown=event=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) return;event.preventDefault();yaw+=event.key==='ArrowLeft'?.22:event.key==='ArrowRight'?-.22:0;pitch=Math.max(-1.2,Math.min(1.25,pitch+(event.key==='ArrowUp'?.18:event.key==='ArrowDown'?-.18:0)));paint();};
  const observer=new ResizeObserver(paint);observer.observe(canvas);paint();
  return ()=>{observer.disconnect();const freed=new Set();model.traverse(object=>{if(!object.isMesh)return;object.geometry.dispose();if(!freed.has(object.material)){object.material.map?.dispose();object.material.dispose();freed.add(object.material);}});};
}
