import * as THREE from '../../vendor/three.module.min.js';

export function buildGround(kit){
  const {box,flat,rand,orb}=kit;
  box('#6b9558',0,-.25,0,64,.42,62);
  box('#87a66b',0,-.12,0,42,.24,44);
  const sand='#d6b281';
  flat('#cfa77b',0,2,7.2,7.0);
  flat(sand,0,2,6.89,6.7,.018);
  box(sand,0,.004,-7,3.75,.020,15); box(sand,0,.004,13.5,3.65,.020,14);
  const road=box(sand,0,.004,-.7,28,.018,3.25); road.rotation.y=.083;
  for(const direction of [-1,1]){
    const branch=box(sand,direction*6.1,.004,6.75,13,.013,2.5); branch.rotation.y=-direction*.49;
  }
  for(let patchNo=0;patchNo<90;patchNo++){
    const x=(rand()-.5)*47,z=(rand()-.5)*45;
    if(Math.abs(x)<3||Math.abs(z)<3||Math.hypot(x,z-2)<7.1) continue;
    flat(patchNo%2?'#80a165':'#91ac70',x,z,.35+rand()*1.1,.27+rand()*.57,.009);
  }
  for(let rim=0;rim<27;rim++){
    const angle=rim*Math.PI*2/27;
    if(Math.abs(Math.sin(angle))<.17||Math.abs(Math.cos(angle))<.22) continue;
    orb('#ae9672',Math.cos(angle)*6.82,.07,2+Math.sin(angle)*6.65,.40,.15,.24).rotation.y=-angle;
  }
}

export function buildLandscape(kit,scene){
  const {beam,col,orb,shadow,rand}=kit;
  function palm(x,z,height){
    const lean=(rand()-.5)*1.4; const topX=x+lean;
    beam('#8b6340',[x,0,z],[x+lean*.35,height*.52,z-.12],.26);
    beam('#9c7248',[x+lean*.35,height*.52,z-.12],[topX,height,z],.22);
    for(let band=1;band<9;band++){
      const fraction=band/9; col('#78583b',x+lean*fraction*.86,height*fraction,z-.1,.151,.052);
    }
    orb('#597b34',topX,height,z,.43,.35,.42);
    for(let leaf=0;leaf<8;leaf++){
      const angle=(leaf+.2)*Math.PI/4, length=1.55+rand()*.9, dx=Math.cos(angle),dz=Math.sin(angle);
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0, dx*length*.47+dz*.32,.12,dz*length*.47-dx*.32, dx*length*.51,.35,dz*length*.51, dx*length*.45-dz*.35,.08,dz*length*.45+dx*.35, dx*length,-.54,dz*length],3));
      geo.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]); geo.computeVertexNormals();
      const piece=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:['#466f43','#588847','#75a555','#377045'][leaf%4],side:THREE.DoubleSide,roughness:1})); piece.position.set(topX,height,z); scene.add(piece);
    }
  }
  function tree(x,z,height){
    shadow(x+.3,z+.45,height*.51,height*.42);
    col('#795638',x,height*.33,z,.22,height*.66);
    for(let crown=0;crown<7;crown++){
      const phase=crown*Math.PI*.71, radius=crown ? height*.23 : 0;
      orb(['#3a6947','#538052','#6b9752','#7b9f55'][crown%4],x+Math.cos(phase)*radius,height*(crown ? .88+rand()*.28:1.05),z+Math.sin(phase)*radius,height*.31,height*.31,height*.28);
    }
  }
  for(const [x,z,height] of [[-17,15,5.9],[-16,-4,5.6],[16,1,6.2],[18,13,6.4],[8,-14,6.9],[-8,-14,6.4],[-20,0,6.5],[21,-7,5.8],[-5,14,5.4]]) palm(x,z,height);
  for(const [x,z,height] of [[-17,1,3.6],[4,-11,3.7],[-6,-10,3.2],[18,-4,3.8],[-18,16,3.8],[8,15,3],[17,15,3.6],[-8,13,3.4]]) tree(x,z,height);
  for(let border=0;border<37;border++){
    const span=border%3;
    const x=span===0 ? -24-rand()*11 : span===1 ? 23+rand()*10 : -25+rand()*48;
    const z=span===2 ? -21-rand()*13 : -24+rand()*43;
    tree(x,z,2.8+rand()*3);
  }
  for(let hill=0;hill<13;hill++) orb(['#719d7a','#7da98a','#8db396'][hill%3],-53+hill*8,-4,-40-rand()*11,13+rand()*7,8+rand()*8,11+rand()*8);
  for(let stem=0;stem<31;stem++){
    const side=stem%2 ? -1 : 1;
    const x=side*(5+rand()*16),z=12+rand()*6;
    const color=['#eac574','#e18e76','#b2bb6e'][stem%3];
    for(let flower=0;flower<3;flower++){
      const fx=x+(rand()-.5)*.48,fz=z+(rand()-.5)*.46,h=.16+rand()*.15;
      col('#53814c',fx,h*.5,fz,.022,h); orb(color,fx,h,fz,.09,.066,.08);
    }
  }
}
