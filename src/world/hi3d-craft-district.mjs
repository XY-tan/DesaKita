import * as THREE from '../../vendor/three.module.min.js';
import {loadExhibitGLB} from '../models/hi3d-load-exhibit.mjs';
import {photoExhibits} from '../models/hi3d-photo-exhibits.mjs';

export function buildCraftDisplays(kit,scene){
  const {box,beam,soft,shape,trim,wood,blocks}=kit;
  const textile=box('#456e5a',-13.55,1.38,-4.72,1.56,1.45,.09);
  textile.rotation.x=-.12;
  beam(wood,[-14.42,.02,-4.72],[-14.42,2.13,-4.72],.10);
  beam(wood,[-12.68,.02,-4.72],[-12.68,2.13,-4.72],.10);
  for(let row=0;row<3;row++)for(let column=0;column<4;column++){
    for(let petal=0;petal<5;petal++){
      const angle=petal*Math.PI*2/5;
      soft(petal%2?'#e8ba72':'#bd7963',-14.10+column*.36+Math.cos(angle)*.063,1.88-row*.45+Math.sin(angle)*.058,-4.61,.032,.035,.026);
    }
  }
  const kiteX=-10.03,kiteZ=-4.97;
  const kiteOutline=new THREE.Shape();kiteOutline.moveTo(0,.82);kiteOutline.quadraticCurveTo(-.54,.63,-1,.48);kiteOutline.quadraticCurveTo(-.79,.05,0,.20);kiteOutline.quadraticCurveTo(.79,.05,1,.48);kiteOutline.quadraticCurveTo(.54,.63,0,.82);
  const tail=new THREE.Shape();tail.moveTo(0,.21);tail.quadraticCurveTo(.27,-.22,.68,-.15);tail.quadraticCurveTo(.47,-.69,0,-.78);tail.quadraticCurveTo(-.47,-.69,-.68,-.15);tail.quadraticCurveTo(-.27,-.22,0,.21);
  for(const [outline,color] of [[kiteOutline,'#ba5946'],[tail,'#dcb461']])shape(new THREE.ShapeGeometry(outline,20),color,kiteX,1.96,kiteZ,1,1,1);
  beam(trim,[kiteX,1.15,kiteZ+.035],[kiteX,2.87,kiteZ+.035],.045);
  for(const side of [-1,1])for(let dot=0;dot<5;dot++)soft(trim,kiteX+side*(.17+dot*.155),2.48-dot*.014,kiteZ+.025,.042,.042,.021);
  for(const side of [-1,1]) box(wood,1.76+side*.47,.52,-11.8,.14,1.04,.44);
  box('#a1774e',1.76,1.075,-11.8,1.58,.15,.80);
  const board=new THREE.Group();
  board.position.set(1.76,1.15,-11.8);
  const illustration=new THREE.Group();board.add(illustration);scene.add(board);
  soft('#8f583b',0,.04,0,.81,.11,.29,illustration);
  for(let pit=0;pit<7;pit++)for(const side of [-1,1]){
    soft('#503c2c',(pit-3)*.177,.125,side*.118,.066,.031,.07,illustration);
    soft('#e0c082',-.02+(pit-3)*.177,.146,side*.109,.025,.027,.025,illustration);
  }
  loadExhibitGLB(photoExhibits.congkak.villageFile).then(model=>{
    const bounds=new THREE.Box3().setFromObject(model);
    const size=bounds.getSize(new THREE.Vector3()), center=bounds.getCenter(new THREE.Vector3());
    const scale=Math.min(1.52/size.x,.70/size.z);
    if(!Number.isFinite(scale)||scale<=0)return;
    const mount=new THREE.Group();mount.scale.setScalar(scale);
    mount.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);
    mount.add(model);board.add(mount);board.remove(illustration);
  }).catch(error=>console.warn('Could not load village congkak board',error));
  blocks.push([-14.48,-12.58,-4.92,-4.54],[-11.08,-9,-5.23,-4.78],[.96,2.56,-12.22,-11.38]);
}

export function buildKolamDisplay(kit){
  const {flat}=kit;
  const kolamX=12, kolamZ=-5.4;
  flat('#b98166',kolamX,kolamZ,2.05,2.05,.039);
  for(let ray=0;ray<8;ray++){
    const angle=ray*Math.PI/4;
    for(let bead=0;bead<24;bead++){
      const turn=bead*Math.PI/12, along=.91+Math.cos(turn)*.72, aside=Math.sin(turn)*.26;
      flat(['#fbdd91','#f9e5d2','#d77cac','#fff0b6'][ray%4],kolamX+Math.cos(angle)*along-Math.sin(angle)*aside,kolamZ+Math.sin(angle)*along+Math.cos(angle)*aside,.055,.055,.045);
    }
  }
  flat('#ffe5b1',kolamX,kolamZ,.24,.24,.047);
}
