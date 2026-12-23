export type Spawn={lane:number,kind:number};
export function nextRow(random:()=>number=Math.random):Spawn[]{const safe=Math.floor(random()*3);const lane=(safe+1+Math.floor(random()*2))%3;const kind=random()<.25?6:Math.floor(random()*6);return [{lane,kind},{lane:safe,kind:2}];}
