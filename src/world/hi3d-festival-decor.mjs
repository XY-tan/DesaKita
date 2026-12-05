import * as THREE from '../../vendor/three.module.min.js';

export function createFestivalDecor(scene,kit){
  const {soft,col,mat}=kit;
  const lanterns=[];
  function lantern(x,y,z,r){
    const lamp=new THREE.Group(); lamp.position.set(x,y,z); scene.add(lamp);
    soft('#ca402f',0,0,0,r,r*.88,r,lamp);
    for(let rib=0;rib<6;rib++){
      const ring=new THREE.Mesh(new THREE.TorusGeometry(r*.95,.013,5,18),mat('#ee7750'));
      ring.scale.y=.91; ring.rotation.y=rib*Math.PI/6; lamp.add(ring);
    }
    col('#d8a655',0,r*.78,0,r*.52,.1,lamp); col('#d8a655',0,-r*.78,0,r*.47,.08,lamp);
    col('#ffd475',0,-r*1.15,0,.028,r*.62,lamp); lanterns.push(lamp);
  }
  return {lantern,lanterns};
}

export function buildSquareDecor(scene,kit,lantern){
  const {box,beam,orb,label,wood,trim}=kit;
  for(const side of [-1,1]){
    box(wood,side*2.18,1.82,12.4,.27,3.62,.25); box(trim,side*2.18,3.62,12.4,.42,.12,.40);
    lantern(side*1.85,2.47,12.42,.22);
  }
  beam(wood,[-2.35,3.32,12.4],[2.35,3.32,12.4],.19);
  label('KAMPUNG KITA','SELAMAT DATANG',0,3.33,12.56,3.33);
  for(const [x,z] of [[-5.9,5],[5.6,5],[-5.7,-1],[5.7,-1]]){ box(wood,x,2,z,.10,4,.10); orb(trim,x,4,z,.10,.12,.10); }
  const flags=[];
  for(const z of [-1,5]) for(let flag=0;flag<16;flag++){
    const x=-5.65+flag*.73;
    const y=3.94-.71*(1-(x/5.7)**2);
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute([-.21,0,0,.21,0,0,0,-.48,0],3)); geo.computeVertexNormals();
    const piece=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:['#de7958','#e4bd69','#85ac78','#e09d8c','#649c8a'][flag%5],side:THREE.DoubleSide}));
    piece.position.set(x,y,z); scene.add(piece); flags.push(piece);
    if(flag<15){ const next=x+.73; beam('#80765a',[x,y+.018,z],[next,3.958-.71*(1-(next/5.7)**2),z],.022); }
  }
  return flags;
}
