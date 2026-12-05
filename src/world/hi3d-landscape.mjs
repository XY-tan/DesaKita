import * as THREE from '../../vendor/three.module.min.js';

export function buildGround(kit){
  const {box,flat,rand,orb}=kit;
  box('#81916e',0,-.27,0,130,.46,124);
  box('#8e9e76',0,-.12,0,49,.24,47);
  const sand='#cdb78f';
  flat('#b3a381',0,2,7.2,7.0);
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
  const colors=['#ddcda8','#baa681','#c5b28e','#e0cfad','#b2a487'];
  function paver(x,z,turn){
    const piece=orb(colors[Math.floor(rand()*colors.length)],x,.027,z,.2+rand()*.25,.026,.12+rand()*.14);
    piece.rotation.y=turn+(rand()-.5)*.55;
  }
  for(const [startX,startZ,endX,endZ,width] of [[0,-13.9,0,19.1,1.3],[-13.5,.42,13.5,-1.82,1],[-11.8,9.8,-.4,3.7,.7],[.4,3.7,11.8,9.8,.7]]){
    const length=Math.hypot(endX-startX,endZ-startZ), heading=Math.atan2(endX-startX,endZ-startZ);
    for(let step=0;step<length;step+=.52){
      const along=step/length;
      for(const side of [-1,1]){
        const edge=side*(width+(rand()-.5)*.25);
        paver(startX+(endX-startX)*along+Math.cos(heading)*edge,startZ+(endZ-startZ)*along-Math.sin(heading)*edge,heading+Math.PI/2);
      }
    }
  }
  for(let stone=0;stone<104;stone++){
    const angle=stone*Math.PI*2/104, distance=6.28+rand()*.41;
    paver(Math.cos(angle)*distance,2+Math.sin(angle)*distance*.97,-angle+Math.PI/2);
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
  for(const [x,z,height] of [[-17,1,3.6],[4,-11,3.7],[-6,-10,3.2],[18,-4,3.8],[-18,16,3.8],[8,15,3],[17,15,3.6],[-7.85,10,3.1]]) tree(x,z,height);
  for(let border=0;border<37;border++){
    const span=border%3;
    const x=span===0 ? -24-rand()*11 : span===1 ? 23+rand()*10 : -25+rand()*48;
    const z=span===2 ? -21-rand()*13 : -24+rand()*43;
    tree(x,z,2.8+rand()*3);
  }
  for(let hill=0;hill<13;hill++) orb(['#849581','#91a28c','#9aab9a'][hill%3],-53+hill*8,-4,-40-rand()*11,13+rand()*7,8+rand()*8,11+rand()*8);
  const beds=[[-7,4,1.3],[-5.9,9.9,1.6],[5.1,10.4,1.3],[9.2,5,1],[-8.1,-4.5,1.7],[7,-5.5,1.4],[4.6,-10.6,1.2],[-14.5,2.4,1.2],[15.7,3.1,1.3],[8,14,1.7],[-10.5,13.9,1.9]];
  for(const [x,z,radius] of beds){
    kit.flat('#7f8e66',x,z,radius,radius*.62,.015);
    for(let sprig=0;sprig<17;sprig++){
      const angle=rand()*Math.PI*2,distance=radius*Math.sqrt(rand())*.95;
      const fx=x+Math.cos(angle)*distance,fz=z+Math.sin(angle)*distance*.60,h=.16+rand()*.27;
      const leaf=orb(['#566b49','#687d53','#899b62'][sprig%3],fx,h*.29,fz,.18,h*.60,.12);
      leaf.rotation.z=(rand()-.5)*1.2;leaf.rotation.y=angle;
      if(sprig%2===0){
        const color=['#e5bc73','#cc927e','#f2dfbd','#a89aae'][sprig%4===0?sprig/4%4:3];
        col('#60764e',fx,h*.55,fz,.021,h);
        orb(color,fx,h,fz,.09,.071,.09);
      }
    }
  }
}
