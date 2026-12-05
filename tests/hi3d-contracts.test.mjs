import assert from 'node:assert/strict';
import {test} from 'node:test';
import {exhibits,nearbyExhibits,points,stops,stopsById} from '../src/content/hi3d-trail.mjs';
import {workshops} from '../src/activities/hi3d-activities.mjs';
import {sow} from '../src/activities/hi3d-congkak-rules.mjs';
import {modelFactories} from '../src/models/hi3d-exhibit-models.mjs';
import {createPassport,passportKey,stampLabels} from '../src/state/hi3d-passport.mjs';
import {canWalk,movePlayer,posePlayer,walkCycleDistance} from '../src/world/hi3d-player-motion.mjs';
import {hostDesigns} from '../src/world/hi3d-host-appearance.mjs';
import {avatarKey,createAvatarPreference} from '../src/state/hi3d-avatar-preference.mjs';

test('each exhibit has a unique marker, matching stop, and model module',async()=>{
  assert.equal(new Set(stops.map(stop=>stop.id)).size,stops.length);
  assert.equal(new Set(points.map(point=>point.id)).size,points.length);
  assert.deepEqual(points.map(point=>point.id).sort(),Object.keys(exhibits).sort());
  assert.deepEqual(Object.keys(modelFactories).sort(),Object.keys(exhibits).sort());
  for(const {stop,id} of points){
    assert.ok(stopsById[stop]);
    assert.ok(nearbyExhibits[stop].includes(id));
    assert.equal(typeof (await modelFactories[id]()).buildModel,'function');
  }
  assert.deepEqual(Object.keys(workshops).sort(),Object.keys(stampLabels).sort());
  for(const id of Object.keys(workshops))assert.ok(exhibits[id].action);
});

test('passport preserves the prototype save format and does not award duplicates',()=>{
  const values=new Map([[passportKey,'["batik","unknown","batik"]']]);
  const storage=()=>({getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)});
  const passport=createPassport(storage);
  assert.equal(passport.size,1);
  assert.equal(passport.award('batik'),false);
  assert.equal(passport.award('unknown'),false);
  assert.equal(passport.award('wau'),true);
  assert.equal(createPassport(storage).size,2);
  assert.deepEqual(JSON.parse(values.get(passportKey)),['batik','wau']);
});

test('passport is usable when browser storage is unavailable or contains invalid JSON',()=>{
  const cannotRead=()=>{throw Error('unavailable');};
  const malformed=()=>({getItem:()=>'{',setItem:()=>{}});
  for(const storage of [cannotRead,malformed]){
    const passport=createPassport(storage);
    assert.equal(passport.size,0);
    assert.equal(passport.award('kolam'),true);
    assert.equal(passport.temporary,storage===cannotRead);
  }
});

test('avatar preference remembers valid choices without changing the passport',()=>{
  const values=new Map([[passportKey,'["congkak"]'],[avatarKey,'constructor']]);
  const storage=()=>({getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)});
  const preference=createAvatarPreference(storage);
  assert.equal(preference.selected,'male');
  preference.select('female');
  preference.select('toString');
  assert.equal(createAvatarPreference(storage).selected,'female');
  assert.equal(values.get(passportKey),'["congkak"]');
  const unavailable=createAvatarPreference(()=>{throw Error('unavailable');});
  unavailable.select('female');
  assert.equal(unavailable.selected,'female');
});

test('congkak sowing returns a new board and preserves all 56 seeds',()=>{
  const board=Object.freeze(Array.from({length:16},(_,index)=>index%8===7?0:4));
  const turn=sow(board,3,0);
  assert.equal(turn.extra,true);
  assert.equal(turn.pits[7],1);
  assert.equal(turn.pits.reduce((total,seeds)=>total+seeds,0),56);
});

test('player movement is collision-limited and works without rendering',()=>{
  const blocks=[[-1,1,-2,-1]];
  const player={x:0,z:0,angle:0,playing:true};
  const forward=new Set(['up']);
  assert.ok(canWalk(blocks,0,0));
  assert.equal(canWalk(blocks,0,-1.5),false);
  for(let frame=0;frame<30;frame++)movePlayer(player,1/60,forward,blocks);
  assert.ok(player.z<0&&player.z>=-.74);
});

test('the gait follows distance traveled and returns to idle when blocked',()=>{
  const state={x:0,z:0,walkPhase:0,walkWeight:0};
  const avatar={group:{rotation:{y:0},position:{set(){}}},feet:[],arms:[]};
  const shadow={position:{set(){}}};
  posePlayer(state,avatar,shadow,.2,0,walkCycleDistance/4);
  assert.equal(state.walkPhase,.25);
  assert.ok(state.walkWeight>.9);
  posePlayer(state,avatar,shadow,.4,0,0);
  assert.equal(state.walkPhase,.25);
  assert.ok(state.walkWeight<.01);
});

test('the six host stops share three specific character designs',()=>{
  assert.deepEqual(Object.keys(hostDesigns).sort(),stops.map(stop=>stop.id).sort());
  for(const design of ['malay','chinese','indian'])assert.equal(Object.values(hostDesigns).filter(value=>value===design).length,2);
});
