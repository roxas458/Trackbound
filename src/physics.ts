export function overlaps(ax:number,az:number,bx:number,bz:number,halfWidth:number,halfLength:number){return Math.abs(ax-bx)<halfWidth+.4&&Math.abs(az-bz)<halfLength+.3;}
export function clearsBarrier(kind:number,height:number,sliding:boolean){return kind===1?height>.85:kind===3?sliding:false;}
