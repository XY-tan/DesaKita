import * as THREE from '../../vendor/three.module.min.js';

import {stops,points} from '../content/hi3d-trail.mjs';
import {buildVillage} from './hi3d-village.mjs';
import {spawnCharacters} from './hi3d-characters.mjs';
import {createCameraRig} from './hi3d-camera.mjs';
import {createPicking} from './hi3d-picking.mjs';
import {movePlayer,posePlayer} from './hi3d-player-motion.mjs';
import {createPlayerAppearance} from './hi3d-player-appearance.mjs';
import {loadHostAppearances} from './hi3d-host-appearance.mjs';

export function createWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#c1ccc0');
  scene.fog = new THREE.Fog('#c1ccc0', 41, 101);
  const camera = new THREE.PerspectiveCamera(48, 1, .15, 160);
  scene.add(new THREE.HemisphereLight('#fff5e4', '#73816b', 1.8));
  const sun = new THREE.DirectionalLight('#ffe9c6', 2.15);
  sun.position.set(-19,30,10);
  scene.add(sun);
  const {kit,lion,lionHead,flags,lanterns}=buildVillage(scene);
  const {hosts,player,playerShadow}=spawnCharacters(scene,kit,stops);
  loadHostAppearances(hosts,stops);
  const avatar=createPlayerAppearance(player.group);
  const state={x:0,z:5.7,angle:.22,playing:false,showTime:0,showing:false,elapsed:0,walkPhase:0,walkWeight:0};
  const {positionCamera,snap}=createCameraRig(camera,state);
  const {marker,pick}=createPicking(canvas,camera,state,points,kit.faceGeo);
  function resize(){ const rect=canvas.getBoundingClientRect(); if(!rect.width || !rect.height) return; renderer.setSize(rect.width,rect.height,false); camera.aspect=rect.width/rect.height; camera.updateProjectionMatrix(); }
  function place(x,z){state.x=x;state.z=z;state.angle=.22;snap();}
  function update(dt,keys){
    state.elapsed+=dt;
    const {stepX,stepZ}=movePlayer(state,dt,keys,kit.blocks);
    posePlayer(state,player,playerShadow,dt,stepX,stepZ);
    avatar.pose(dt,state.walkPhase,state.walkWeight);
    flags.forEach((flag,index)=>flag.rotation.x=Math.sin(index*.57+state.elapsed*2)*.23);
    lanterns.forEach((lamp,index)=>lamp.rotation.z=Math.sin(state.elapsed*1.65+index*.41)*.075);
    hosts.forEach((host,index)=>{
      const sway=Math.sin(state.elapsed*1.8+index);
      if(host.model)host.model.rotation.z=sway*.012;
      else host.arms[1].rotation.x=-.12+sway*.16;
    });
    if(state.showing){state.showTime+=dt;if(state.showTime>8) state.showing=false;}
    const bounce=state.showing ? Math.abs(Math.sin(state.showTime*7.5))*.33 : Math.sin(state.elapsed*2)*.032;
    lion.position.y=.59+bounce; lionHead.rotation.z=Math.sin(state.elapsed*(state.showing?5.2:1.6))*(state.showing?.28:.065); lion.rotation.y=Math.sin(state.elapsed*(state.showing?2.5:1.3))*(state.showing?.58:.06);
    positionCamera(dt); renderer.render(scene,camera);
  }
  resize(); update(0,new Set());
  return {state,resize,update,marker,place,pick,avatar};
}
