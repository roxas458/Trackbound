export type Snapshot={type:'snapshot';tick:number;distance:number;coins:number;lives:number;players:{id:string;x:number;y:number;slide:number}[];obstacles:{id:number;lane:number;kind:number;z:number}[]};
export class Network {
 socket:WebSocket;seq=0;id='';ping=0;private timer:number;
 constructor(url:string,room:string,onSnapshot:(s:Snapshot)=>void,onStatus:(s:string)=>void){
 this.socket=new WebSocket(url);this.socket.onopen=()=>this.socket.send(JSON.stringify({type:'join',room}));
 this.socket.onmessage=e=>{const m=JSON.parse(e.data);if(m.type==='joined'){this.id=m.id;onStatus('Room '+room);}if(m.type==='roster')onStatus('Players: '+m.players.length+'/4');if(m.type==='snapshot')onSnapshot(m);if(m.type==='error')onStatus(m.message);if(m.type==='pong')this.ping=Math.round(performance.now()-m.sent);};
 this.socket.onerror=()=>onStatus('Connection failed');this.socket.onclose=()=>{clearInterval(this.timer);onStatus('Disconnected');};
 this.timer=window.setInterval(()=>{if(this.socket.readyState===1)this.socket.send(JSON.stringify({type:'ping',sent:performance.now()}));},2000);
 }
 input(action:string){if(this.socket.readyState===1)this.socket.send(JSON.stringify({type:'input',seq:++this.seq,action}));}
 close(){clearInterval(this.timer);this.socket.close();}
}
