import * as THREE from '../../vendor/three.module.min.js';
import {activityBadgeMarkup,colors,frame,palette,updatePalette} from './hi3d-workshop-ui.mjs';
import {loadExhibitGLB} from '../models/hi3d-load-exhibit.mjs';
import {disposePreviewModel,mountPreview} from '../viewer/hi3d-model-preview.mjs';

const patterns=[
  {id:'star',name:'Star',icon:'✦'},
  {id:'floral',name:'Floral',icon:'✿'},
  {id:'diamond',name:'Diamond',icon:'◇'}
];

function stepLabel(step,title){return `<div class="wau-step-label">STEP ${step} OF 5</div><h3 class="wau-step-title">${title}</h3>`;}

function drawPattern(context,id,x,y,radius){
  if(id==='star'){
    context.beginPath();
    for(let point=0;point<10;point++){
      const angle=-Math.PI/2+point*Math.PI/5;
      const radiusAtPoint=point%2===0?radius:radius*.43;
      const px=x+Math.cos(angle)*radiusAtPoint,py=y+Math.sin(angle)*radiusAtPoint;
      if(point===0)context.moveTo(px,py);else context.lineTo(px,py);
    }
    context.closePath();context.fill();
  }else if(id==='floral'){
    for(let petal=0;petal<5;petal++){
      const angle=petal*Math.PI*2/5;
      context.beginPath();
      context.ellipse(x+Math.cos(angle)*radius*.48,y+Math.sin(angle)*radius*.48,radius*.28,radius*.52,angle,0,Math.PI*2);
      context.fill();
    }
    context.beginPath();context.arc(x,y,radius*.2,0,Math.PI*2);context.fill();
  }else{
    context.beginPath();
    context.moveTo(x,y-radius);context.lineTo(x+radius*.72,y);context.lineTo(x,y+radius);context.lineTo(x-radius*.72,y);context.closePath();context.fill();
    context.beginPath();
    context.moveTo(x,y-radius*.48);context.lineTo(x+radius*.34,y);context.lineTo(x,y+radius*.48);context.lineTo(x-radius*.34,y);context.closePath();
    context.fillStyle='#000';context.fill();context.fillStyle='#fff';
  }
}

function createPatternTexture(material,patternId){
  const source=material.map;
  const sourceImage=source?.image;
  const sourceWidth=sourceImage?.naturalWidth??sourceImage?.width??1024;
  const sourceHeight=sourceImage?.naturalHeight??sourceImage?.height??1024;
  const width=Math.min(2048,sourceWidth),height=Math.max(1,Math.round(width*sourceHeight/sourceWidth));
  const canvas=document.createElement('canvas');
  canvas.width=width;canvas.height=height;
  const context=canvas.getContext('2d');
  context.fillStyle='#000';context.fillRect(0,0,width,height);
  context.fillStyle='#fff';
  const spacing=Math.max(42,Math.round(width/12)),radius=spacing*.4;
  for(let y=spacing/2;y<height;y+=spacing)for(let x=spacing/2;x<width;x+=spacing)drawPattern(context,patternId,x,y,radius);
  const texture=new THREE.CanvasTexture(canvas);
  texture.flipY=source?.flipY??false;
  texture.colorSpace=THREE.NoColorSpace;
  if(source){
    texture.wrapS=source.wrapS;texture.wrapT=source.wrapT;
    texture.channel=source.channel;
    texture.offset.copy(source.offset);texture.repeat.copy(source.repeat);texture.center.copy(source.center);
    texture.rotation=source.rotation;
  }
  texture.needsUpdate=true;
  return texture;
}

export function wau(container,stamp){
  container.innerHTML=frame(
    'Create your own wau',
    'BALAI SENI  /  WORKSHOP 02',
    'Choose Design 01, select a pattern and color, preview your wau, and press OK to earn your maker badge.',
    '<div class="work" id="wau-game"></div>'
  );
  const game=container.querySelector('#wau-game');
  const modelCanvas=document.createElement('canvas');
  modelCanvas.className='wau-model-canvas';
  modelCanvas.tabIndex=0;
  modelCanvas.setAttribute('aria-label','Rotate Wau Frame 01 by dragging or using the arrow keys');
  const modelHint=document.createElement('div');
  modelHint.className='wau-model-hint';
  modelHint.setAttribute('role','status');
  let model=null,disposeModel=null,modelLoad=null,disposed=false;
  let color=colors[0][1],colorSelected=false,patternId=null,finished=false;

  function forEachMaterial(callback){
    model?.traverse(object=>{
      if(object.isMesh)for(const material of [].concat(object.material))callback(material);
    });
  }
  function refreshModel(){disposeModel?.refresh?.();}
  function applyColor(nextColor){
    color=nextColor;colorSelected=true;
    forEachMaterial(material=>{
      if(material.color)material.color.set(color);
      if(material.emissive){material.emissive.set(color);material.emissiveIntensity=.65;}
    });
    refreshModel();
    const status=game.querySelector('.feedback');
    if(status)status.textContent='Color applied to Wau Frame 01. The 3D preview updates immediately.';
    const nextButton=game.querySelector('#next-color');
    if(nextButton)nextButton.disabled=false;
  }
  function applyPattern(nextPattern){
    patternId=nextPattern;
    forEachMaterial(material=>{
      if(material.emissiveMap)material.emissiveMap.dispose();
      material.emissiveMap=createPatternTexture(material,patternId);
      material.emissive.set(color);material.emissiveIntensity=.9;
      material.needsUpdate=true;
    });
    refreshModel();
    const status=game.querySelector('.feedback');
    if(status)status.textContent=`${patterns.find(pattern=>pattern.id===patternId).name} pattern selected.`;
    const nextButton=game.querySelector('#preview-wau');
    if(nextButton)nextButton.disabled=false;
  }
  function mountModel(){
    if(!model||!modelCanvas.isConnected||disposeModel)return;
    disposeModel=mountPreview(modelCanvas,'wau',model);
    if(patternId)applyPattern(patternId);
    if(colorSelected)applyColor(color);
    refreshModel();
  }
  function attachModel(host){
    const section=document.createElement('div');
    section.className='wau-frame-model';
    const label=document.createElement('div');
    label.className='wau-view-label';label.textContent='DESIGN 01 · Wau Frame 01';
    section.append(label,modelCanvas,modelHint);host.append(section);
    if(model){
      try{
        mountModel();refreshModel();
        modelHint.textContent='Drag or use arrow keys to rotate the frame.';
      }catch(error){
        modelHint.textContent='3D model unavailable. Try reloading the activity.';
        console.warn('Could not render Wau Frame 01:',error);
      }
      return;
    }
    modelHint.textContent='Loading Wau Frame 01…';
    if(modelLoad)return;
    modelLoad=loadExhibitGLB('hi3d-wauFrame01.glb').then(loadedModel=>{
      if(disposed){disposePreviewModel(loadedModel);return;}
      model=loadedModel;
      mountModel();
      modelHint.textContent='Drag or use arrow keys to rotate the frame.';
    }).catch(error=>{
      modelLoad=null;
      if(!disposed){
        modelHint.textContent='Could not load Wau Frame 01. The activity can still be closed safely.';
        console.warn('Could not load Wau Frame 01:',error);
      }
    });
  }

  function showDesign(){
    game.innerHTML=`${stepLabel(1,'Choose a Wau design')}<p class="wau-help">This is the first design. Rotate it to inspect the shape, then continue.</p><div id="wau-model-host"></div><div class="bar"><button class="primary" id="next">Use Design 01 →</button></div>`;
    attachModel(game.querySelector('#wau-model-host'));
    game.querySelector('#next').onclick=showColor;
  }
  function showPattern(){
    game.innerHTML=`${stepLabel(3,'Choose a pattern')}<p class="wau-help">Choose a decorative pattern to apply over your selected color.</p><div id="wau-model-host"></div><div class="wau-patterns" role="group" aria-label="Wau patterns">${patterns.map(pattern=>`<button type="button" class="wau-pattern" data-pattern="${pattern.id}" aria-pressed="${pattern.id===patternId}"><span aria-hidden="true">${pattern.icon}</span><strong>${pattern.name}</strong></button>`).join('')}</div><div class="bar"><button class="quiet" id="back">← Choose color</button><button class="primary" id="preview-wau" ${patternId?'':'disabled'}>Preview your wau →</button></div><div class="feedback" role="status">${patternId?`${patterns.find(pattern=>pattern.id===patternId).name} pattern selected.`:'Choose a pattern.'}</div>`;
    attachModel(game.querySelector('#wau-model-host'));
    for(const button of game.querySelectorAll('[data-pattern]'))button.onclick=()=>{
      for(const option of game.querySelectorAll('[data-pattern]'))option.setAttribute('aria-pressed',String(option===button));
      applyPattern(button.dataset.pattern);
    };
    game.querySelector('#back').onclick=showColor;
    game.querySelector('#preview-wau').onclick=showPreview;
  }
  function showColor(){
    game.innerHTML=`${stepLabel(2,'Choose a color')}<p class="wau-help">Choose a color first. The 3D preview updates immediately.</p><div id="wau-model-host"></div><div class="bar wau-palette" aria-label="Paint colors">${palette()}</div><div class="bar"><button class="quiet" id="back">← Choose design</button><button class="primary" id="next-color" ${colorSelected?'':'disabled'}>Choose a pattern →</button></div><div class="feedback" role="status">${colorSelected?'Choose another color or continue to patterns.':'Choose a color to begin.'}</div>`;
    attachModel(game.querySelector('#wau-model-host'));
    for(const swatch of game.querySelectorAll('.swatch'))swatch.setAttribute('aria-pressed',String(colorSelected&&swatch.dataset.color===color));
    updatePalette(game,applyColor);
    game.querySelector('#back').onclick=showDesign;
    game.querySelector('#next-color').onclick=showPattern;
  }
  function showPreview(){
    game.innerHTML=`${stepLabel(4,'Preview your wau')}<p class="wau-help">Your Wau Frame 01 is shown with the ${patterns.find(pattern=>pattern.id===patternId).name} pattern and selected color.</p><div id="wau-model-host"></div><div class="bar"><button class="quiet" id="back">← Change pattern</button><button class="primary" id="finish">Finish design →</button></div>`;
    attachModel(game.querySelector('#wau-model-host'));
    game.querySelector('#back').onclick=showPattern;
    game.querySelector('#finish').onclick=showComplete;
  }
  function showComplete(){
    game.innerHTML=`${stepLabel(5,'Complete your wau')}<p class="wau-help">Your Wau Frame 01 is ready.</p><div id="wau-model-host"></div><div class="bar"><button class="quiet" id="back">← Preview again</button><button class="primary" id="okay" ${finished?'disabled':''}>OK</button></div><div id="wau-award" role="status" aria-live="polite">${finished?activityBadgeMarkup('wau-artist.png','Wau Artist badge','Tahniah! Your wau is complete. You earned the Wau Artist badge and passport badge.'):''}</div>`;
    attachModel(game.querySelector('#wau-model-host'));
    game.querySelector('#back').onclick=showPreview;
    game.querySelector('#okay').onclick=()=>{
      if(finished)return;
      finished=true;stamp('wau');
      game.querySelector('#okay').disabled=true;
      game.querySelector('#wau-award').innerHTML=activityBadgeMarkup('wau-artist.png','Wau Artist badge','Tahniah! Your wau is complete. You earned the Wau Artist badge and passport badge.');
    };
  }

  showDesign();
  return ()=>{
    disposed=true;
    if(disposeModel){disposeModel();disposeModel=null;model=null;}
    else if(model){disposePreviewModel(model);model=null;}
  };
}
