import * as THREE from '../../vendor/three.module.min.js';
import {mountDisplay} from '../models/hi3d-mount-display.mjs';
import {stage} from './hi3d-village-layout.mjs';

export function buildLionStage(scene,kit,lantern){
  const {box,beam,label,soft,blocks}=kit;
  const {x:stageX,z:stageZ}=stage;
  box('#6e4533',stageX,.23,stageZ,6,.46,4.15); box('#ad7650',stageX,.48,stageZ,6.1,.09,4.22);
  box('#b54a3d',stageX,.56,stageZ,5.23,.045,3.55);
  for(const side of [-1,1]){
    box('#a2533c',stageX+side*2.77,1.75,stageZ-1.65,.18,3.05,.23);
    lantern(stageX+side*2.74,2.38,stageZ-1.36,.36);
    lantern(stageX+side*2.03,2.62,stageZ-1.36,.26);
  }
  beam('#9c4834',[stageX-2.95,3.15,stageZ-1.65],[stageX+2.95,3.15,stageZ-1.65],.16);
  label('LION DANCE','LANTERN COURTYARD',stageX,3.04,stageZ-1.49,3.6,'#913c35');
  blocks.push([stageX-3.1,stageX+3.1,stageZ-2.18,stageZ+2.18]);
  const lion=new THREE.Group(); lion.position.set(stageX,.59,stageZ); scene.add(lion);
  soft('#bc4032',0,.56,-.6,.71,.58,1.73,lion);
  for(let scales=0;scales<8;scales++){
    const z=.62-scales*.30;
    for(const side of [-1,1]) soft(scales%2?'#e59a48':'#f4cf79',side*.56,.50,z,.21,.22,.24,lion);
  }
  const lionHead=new THREE.Group(); lionHead.position.set(0,.98,.82); lion.add(lionHead);
  soft('#e75b42',0,0,0,.84,.65,.62,lionHead); soft('#ffdd96',0,.34,.12,.53,.37,.43,lionHead);
  soft('#fff1c6',0,-.43,.41,.66,.22,.30,lionHead);
  soft('#773031',0,-.28,.53,.45,.16,.18,lionHead);
  for(const side of [-1,1]){
    soft('#ffdd91',side*.73,.24,-.03,.30,.33,.17,lionHead);
    soft('#b83532',side*.75,.25,.09,.17,.21,.10,lionHead);
    soft('#fff0c3',side*.44,.13,.44,.28,.27,.21,lionHead);
    soft('#282526',side*.44,.12,.61,.115,.123,.073,lionHead);
    soft('#fff4d1',side*.42,.174,.675,.042,.043,.027,lionHead);
  }
  soft('#e79f4b',0,-.09,.59,.32,.21,.19,lionHead);
  mountDisplay(lion,'lion',{size:[2.8,2.35,2.9],replace:[...lion.children]});
  return {lion,lionHead};
}
