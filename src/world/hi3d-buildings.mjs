import * as THREE from '../../vendor/three.module.min.js';
import {mountDisplay} from '../models/hi3d-mount-display.mjs';

export function createBuildings(scene,kit){
  const {box,shadow,beam,label,col,orb,wood,trim,blocks}=kit;
  function roof(x,y,z,w,d,rise,color) {
    const eave=w*.5+.42; const halfDepth=d*.5+.46;
    const mesh=new THREE.BufferGeometry();
    mesh.setAttribute('position',new THREE.Float32BufferAttribute([
      -eave,0,halfDepth, 0,rise,halfDepth, -eave,0,-halfDepth, 0,rise,-halfDepth,
      eave,0,halfDepth, eave,0,-halfDepth
    ],3));
    mesh.setIndex([0,2,1,1,2,3,1,3,4,4,3,5]); mesh.computeVertexNormals();
    const layer=new THREE.Mesh(mesh,new THREE.MeshStandardMaterial({color,roughness:.94,side:THREE.DoubleSide}));
    layer.position.set(x,y,z); scene.add(layer);
    for(const end of [-1,1]){
      const edge=z+end*halfDepth;
      beam(trim,[x-eave,y,edge],[x,y+rise,edge],.12); beam(trim,[x,y+rise,edge],[x+eave,y,edge],.12);
      beam(wood,[x-eave,y-.04,edge],[x+eave,y-.04,edge],.09);
    }
    beam(trim,[x,y+rise+.04,z-halfDepth-.12],[x,y+rise+.04,z+halfDepth+.12],.13);
    for(let tile=1;tile<=8;tile++){
      const across=eave*tile/9;
      for(const side of [-1,1]) beam(color,[x+side*across,y+rise*(1-across/eave)+.045,z-halfDepth],[x+side*across,y+rise*(1-across/eave)+.045,z+halfDepth],.06);
    }
  }
  function house(x,z,w,d,color,wall,title,subtitle) {
    shadow(x+.3,z+.45,w*.72,d*.73);
    const front=z+d*.5;
    for(const xpos of [-w*.41,w*.41]) for(const zpos of [-d*.41,d*.41]) box(wood,x+xpos,.59,z+zpos,.21,1.18,.22);
    box(wood,x,1.02,z,w,.23,d);
    box(wall,x,2.15,z,w,2.1,d);
    for(let plank=0;plank<11;plank++) box(plank%2 ? wall : '#99704b',x,1.2+plank*.177,front+.015,w,.035,.05);
    for(const side of [-1,1]){
      box(wood,x+side*w*.29,2.34,front+.045,w*.23,1.05,.08);
      box('#465c4b',x+side*w*.29,2.34,front+.095,w*.18,.83,.045);
      for(const rib of [-.058,0,.058]) box(trim,x+w*(side*.29+rib),2.34,front+.12,.052,.82,.06);
      box(trim,x+side*w*.29,2.33,front+.14,w*.2,.055,.06);
    }
    box('#433329',x,1.92,front+.07,1.05,1.66,.12);
    for(let step=0;step<5;step++) box(wood,x,(step+1)*.088,front+1.02-step*.19,1.58,(step+1)*.176,.26);
    roof(x,3.23,z,w,d,1.74,color);
    label(title,subtitle,x,2.96,front+.16,w*.64);
    blocks.push([x-w*.5-.35,x+w*.5+.35,z-d*.5-.32,front+.30]);
  }
  function stall(x,z,accent,wares){
    const group=new THREE.Group(); group.position.set(x,0,z); scene.add(group);
    shadow(x,z,1.9,1.13);
    box(wood,0,.68,0,3.15,1.36,1.28,group); box('#ad7448',0,.73,.655,2.87,1.04,.06,group);
    for(let bar=-6;bar<=6;bar++) box(trim,bar*.212,.71,.69,.032,.98,.045,group);
    box(trim,0,1.41,.02,3.36,.17,1.52,group);
    for(const side of [-1,1]) for(const depth of [-.62,.62]) box(wood,side*1.52,2.1,depth,.13,1.55,.13,group);
    for(let strip=0;strip<10;strip++){
      const panel=box(strip%2 ? accent : '#f0d5a0',-1.55+strip*.345,2.78,0,.345,.07,1.9,group); panel.rotation.x=.23;
      box(strip%2 ? accent : '#f0d5a0',-1.55+strip*.345,2.51,.89,.344,.27,.07,group);
    }
    const goods=new THREE.Group();group.add(goods);
    for(let count=0;count<10;count++){
      const xpos=-1.24+(count%5)*.62;
      const depth=-.22+Math.floor(count/5)*.52;
      if(wares==='ketupat'){
        const parcel=box(count%3?'#91ae5d':'#517f4d',xpos,1.64,depth,.29,.29,.29,goods); parcel.rotation.set(.12,.28,.77);
        box('#cccd78',xpos,1.64,depth+.175,.075,.32,.022,goods).rotation.z=.77;
        box('#c3c881',xpos,1.64,depth+.18,.26,.045,.022,goods).rotation.z=.77;
      }else if(wares==='angpau'){
        box('#b83237',xpos,1.54,depth,.30,.035,.43,group).rotation.y=.18;
        box('#ffcf73',xpos,1.565,depth,.085,.012,.095,group).rotation.y=.75;
      }else{
        col('#b89a64',xpos,1.53,depth,.23,.055,group);
        for(let bit=0;bit<20;bit++){
          const angle=bit*.67,radius=.018+bit*.008;
          orb('#d69651',xpos+Math.cos(angle)*radius,1.59,depth+Math.sin(angle)*radius,.027,.023,.028,group);
        }
      }
    }
    if(wares==='ketupat')mountDisplay(group,'ketupat',{size:[.83,1.07,.58],at:[-.25,1.49,.44],replace:[goods]});
    blocks.push([x-1.75,x+1.75,z-.94,z+1]);
  }
  return {house,stall};
}
