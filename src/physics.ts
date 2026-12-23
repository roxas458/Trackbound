export function overlaps(ax:number,az:number,bx:number,bz:number,halfWidth:number,halfLength:number){return Math.abs(ax-bx)<halfWidth+.4&&Math.abs(az-bz)<halfLength+.3;}
export function clearsBarrier(kind:number,height:number,sliding:boolean){return kind===1?height>.85:kind===3?sliding:false;}

export type Motion={height:number,velocity:number,grounded:boolean};
export function stepMotion(m:Motion,dt:number,support:number){const old=m.height;if(m.grounded&&Math.abs(old-support)<.01){m.height=support;return;}m.grounded=false;m.velocity-=22*dt;m.height+=m.velocity*dt;if(m.velocity<=0&&old>=support-.001&&m.height<=support){m.height=support;m.velocity=0;m.grounded=true;}if(m.height<=0){m.height=0;m.velocity=0;m.grounded=true;}}
export function jumpMotion(m:Motion){if(!m.grounded)return false;m.velocity=12.8;m.grounded=false;return true;}
export function roofSupport(height:number,velocity:number,overTrain:boolean){return overTrain&&height>=3&&velocity<=0?3:0;}
