const newYear='https://www.mkn.gov.my/web/ms/2024/02/13/menjelang-hari-ke-15-tahun-baru-cina/';

export const stop={...{id:'lion', name:'Lion Dance', place:'Lantern Courtyard', icon:'◈', accent:'#f0a58f', x:-10,z:8, host:'Jia Wei',signX:-12,signZ:8},intro:'Jia Wei, a Malaysian Chinese host, invites you to look at the lion costume, red lanterns and ang pau before the performance.'};

export const exhibits={
  lion:{name:'Lion dance costume',kind:'PERFORMANCE',description:'Performers coordinate their movements beneath a lion costume. In Malaysia, lion dance is seen at Chinese New Year and at other celebratory events. This model shows a stylized costume.',source:['Department of National Culture and Arts','https://pemetaanbudaya.jkkn.gov.my/senibudaya/detail/1250'],action:'Watch in the courtyard'},
  lantern:{name:'Red lantern',kind:'FESTIVAL DECORATION',description:'A ribbed, tasselled lantern from the village’s Chinese New Year display. The red lanterns mark the entrance to Jia Wei’s courtyard.',source:['National Security Council',newYear]},
  angpau:{name:'Ang pau',kind:'FESTIVAL GIFT',description:'An ang pau is a red envelope that holds money. Giving one, for example at Chinese New Year, is a way to share good wishes.',source:['National Security Council',newYear]},
};

export const points=[
  {id:'lion',name:'Lion costume',x:-13,y:2.52,z:6.44,stop:'lion'},
  {id:'lantern',name:'Lantern',x:-10.97,y:2.65,z:4.64,stop:'lion'},
  {id:'angpau',name:'Ang pau',x:-16.15,y:1.78,z:12.06,stop:'lion'},
];
