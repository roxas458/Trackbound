export const PROTOCOL_VERSION=1;
export type Input={type:'input';sequence:number;lane:0|1|2;jump:boolean;slide:boolean};
export type ClientMessage=Input|{type:'join';room:string;version:number}|{type:'leave'};
export type PlayerSnapshot={id:string;lane:number;height:number;velocity:number;grounded:boolean};
export type ServerMessage={type:'welcome';id:string;room:string;version:number}|{type:'snapshot';tick:number;players:PlayerSnapshot[];distance:number;coins:number;lives:number}|{type:'error';message:string};
export function validInput(v:unknown):v is Input {if(!v||typeof v!=='object')return false;const x=v as Partial<Input>;return x.type==='input'&&Number.isSafeInteger(x.sequence)&&Number(x.sequence)>=0&&(x.lane===0||x.lane===1||x.lane===2)&&typeof x.jump==='boolean'&&typeof x.slide==='boolean';}
