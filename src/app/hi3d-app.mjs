import {nearbyExhibits,stops} from '../content/hi3d-trail.mjs';
import {avatars} from '../content/hi3d-avatars.mjs';
import {createWorld} from '../world/hi3d-world.mjs';
import {createPassport,stampLabels} from '../state/hi3d-passport.mjs';
import {createAvatarPreference} from '../state/hi3d-avatar-preference.mjs';
import {createTrailUI} from '../ui/hi3d-trail-ui.mjs';
import {createPanels} from '../ui/hi3d-exhibit-panels.mjs';
import {bindControls} from '../input/hi3d-controls.mjs';
import {createFrameLoop} from './hi3d-frame-loop.mjs';

export function mountApp(){
  const get=id=>document.getElementById(id);
  const canvas=get('world'), viewport=canvas.parentElement, loadNote=get('load-note');
  const passport=createPassport();
  const avatarPreference=createAvatarPreference();
  const avatarPicker=get('avatar-picker'),avatarStatus=get('avatar-status');
  const avatarButtons=[...avatarPicker.querySelectorAll('[data-avatar]')];
  let avatarRequest=0;
  let game=null;
  const panels=createPanels({canvas,passport,stamp,pauseInput:()=>controls.clear(),performLionDance});
  const trail=createTrailUI({passport,visit,inspect:panels.showExhibit,meet:panels.showStop});
  const controls=bindControls(canvas,{
    active:()=>Boolean(game)&&!panels.open&&!loop.hidden,
    start,
    interact:trail.interactNearby,
    turn:angle=>{game.state.angle+=angle;},
    pick:(x,y)=>{const hit=game.pick(x,y);if(hit)panels.showExhibit(hit.id,hit.stop);}
  });
  const loop=createFrameLoop(dt=>{
    if(game&&!panels.open){game.update(dt,controls.movement);trail.update(game);}
  },controls.clear);

  function start(focus=false){
    if(!game)return;
    game.state.playing=true;get('intro').classList.add('dismissed');viewport.classList.add('playing');
    if(focus)canvas.focus({preventScroll:true});
  }
  function renderNow(){if(game&&!loop.hidden){game.update(0,new Set());trail.update(game);}}
  async function chooseAvatar(id){
    if(!game||!Object.hasOwn(avatars,id))return;
    const world=game,request=++avatarRequest;
    const {label,defaultOutfit}=avatars[id];
    avatarStatus.textContent=`Loading ${label.toLowerCase()} avatar?`;
    try{
      const model=await world.avatar.load(defaultOutfit.file);
      if(world!==game||request!==avatarRequest)return;
      world.avatar.show(model);
      avatarPreference.select(id);
      avatarButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.avatar===id)));
      avatarStatus.textContent='';
      if(!game.state.playing)renderNow();
    }catch(error){
      if(world!==game||request!==avatarRequest)return;
      avatarStatus.textContent='Avatar unavailable. Try again.';
      console.warn(`Could not load avatar: ${id}`,error);
    }
  }
  function visit(stop){
    if(game){start();game.place(stop.x*.91,stop.z+1.6);renderNow();}
    const items=nearbyExhibits[stop.id];
    if(items.length===1)panels.showExhibit(items[0],stop.id);else panels.showStop(stop);
  }
  function stamp(id){
    if(!passport.award(id))return;
    trail.updatePassport();
    trail.notify(passport.size===Object.keys(stampLabels).length?'All four passport stamps earned!':`Passport stamp: ${stampLabels[id]}`);
  }
  function performLionDance(){
    if(game){start();game.place(-11.8,10.2);game.state.angle=0;game.state.showTime=0;game.state.showing=true;renderNow();trail.notify('Lion dance performance • Lantern Courtyard');}
    else trail.notify('The 3D performance requires WebGL.');
  }

  get('explore').onclick=()=>{
    if(game){start(true);trail.notify('Walk up to a host, or click an exhibit to inspect it.');}
    else panels.showStop(stops[0]);
  };
  get('home').onclick=()=>{
    if(game){start(true);game.place(0,5.7);renderNow();}
    else trail.notify('Use the trail buttons to browse the village exhibits.');
  };
  get('rotate').onclick=()=>{if(game){start(true);game.state.angle+=Math.PI/3;}};
  avatarButtons.forEach(button=>{button.onclick=()=>chooseAvatar(button.dataset.avatar);});
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();game=null;loop.stop();trail.loseWorld();loadNote.hidden=false;
    avatarPicker.hidden=true;
    loadNote.textContent='The 3D view stopped. Reload to restore it, or use the trail below to browse exhibits.';
  });
  trail.updatePassport();
  try{
    game=createWorld(canvas);loadNote.hidden=true;
    avatarPicker.hidden=false;
    chooseAvatar(avatarPreference.selected);
    const observer=new ResizeObserver(()=>{if(game){game.resize();renderNow();}});observer.observe(canvas);
    renderNow();loop.start();
  }catch(error){
    loadNote.textContent='3D view is unavailable on this device. Use the village trail below to browse exhibits and play the workshops.';
    console.warn('3D initialization failed:',error);
  }
}
