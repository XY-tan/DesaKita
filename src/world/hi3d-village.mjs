import {createPrimitives} from './hi3d-primitives.mjs';
import {createBuildings} from './hi3d-buildings.mjs';
import {buildGround,buildLandscape} from './hi3d-landscape.mjs';
import {buildCraftDisplays,buildKolamDisplay} from './hi3d-craft-district.mjs';
import {createFestivalDecor,buildSquareDecor} from './hi3d-festival-decor.mjs';
import {buildLionStage} from './hi3d-lantern-courtyard.mjs';
import {buildNewYearMarket,decorateWorkshopAndStalls} from './hi3d-market-stalls.mjs';

export function buildVillage(scene){
  const kit=createPrimitives(scene);
  const {house,stall}=createBuildings(scene,kit);
  const {lantern,lanterns}=createFestivalDecor(scene,kit);
  const {wood,teal,red,label}=kit;
  buildGround(kit);
  house(-12,-9,6.8,5.2,red,'#b78557','BALAI SENI','BATIK & WAU');
  house(0,-16,7.4,5.5,teal,'#ad8050','SERAMBI','CONGKAK');
  house(12,-11,6.3,5,wood,'#c39765','LAMAN KOLAM','PATTERN COURTYARD');
  house(-19,-12,3.7,4.5,teal,'#a77958','RUMAH','KAYU');
  house(16,-16,3.5,3.9,red,'#a97958','RUMAH','KAYU');
  buildCraftDisplays(kit,scene);
  const {lion,lionHead}=buildLionStage(scene,kit,lantern);
  stall(13,8.3,'#78a372','ketupat'); stall(16.8,8.3,'#99586d','snacks'); stall(-16.1,11.5,'#a9433e','angpau');
  label('PASAR WARISAN','FOOD LANE',14.1,3.65,8.3,3.31);
  decorateWorkshopAndStalls(kit);
  buildNewYearMarket(scene,kit,lantern);
  for(const side of [-1,1])lantern(-16.1+side*1.35,2.27,12.19,.21);
  buildKolamDisplay(kit);
  buildLandscape(kit,scene);
  const flags=buildSquareDecor(scene,kit,lantern);
  kit.batchStatic();
  return {kit,lion,lionHead,flags,lanterns};
}
