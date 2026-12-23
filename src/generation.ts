export type Spawn={lane:number,kind:number};
export function nextRow(random:()=>number=Math.random):Spawn[]{const safe=Math.floor(random()*3);const lane=(safe+1+Math.floor(random()*2))%3;const kind=random()<.25?6:Math.floor(random()*6);return [{lane,kind},{lane:safe,kind:2}];}

export function rowInterval(speed:number){return Math.max(1.5, 1.25*(20+15)/speed+.65);}
export function obstacleSpeed(kind:number,speed:number){return speed*((kind===0||kind===6)?1.25:1);}
export function safeLanes(row:Spawn[]){return [0,1,2].filter(lane=>!row.some(o=>o.lane===lane&&[0,1,3,6].includes(o.kind)));}

export function routeReachable(rows:Spawn[][],secondsBetween:number){let reachable=[0,1,2];for(const row of rows){const allowed=safeLanes(row);reachable=allowed.filter(l=>reachable.some(p=>Math.abs(p-l)*.35<=secondsBetween));if(!reachable.length)return false;}return true;}
