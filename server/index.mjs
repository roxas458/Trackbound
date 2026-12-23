import {WebSocketServer,WebSocket} from 'ws';
import {randomUUID} from 'node:crypto';
const rooms=new Map();
const server=new WebSocketServer({port:Number(process.env.PORT||8080),maxPayload:4096});
function broadcast(room,message){const data=JSON.stringify(message);for(const socket of room.values())if(socket.readyState===WebSocket.OPEN)socket.send(data);}
server.on('connection',socket=>{
 const id=randomUUID();let code=null;let last=0;
 const leave=()=>{if(!code)return;const room=rooms.get(code);room?.delete(id);if(room?.size)broadcast(room,{type:'leave',id});else rooms.delete(code);code=null;};
 socket.on('error',()=>leave());
 socket.on('close',leave);
 socket.on('message',raw=>{
 let m;try{m=JSON.parse(raw.toString());}catch{return;}
 if(!m||typeof m!=='object')return;
 if(m.type==='join'&&!code&&typeof m.room==='string'&&/^[A-Z0-9]{4,12}$/.test(m.room)){
 const room=rooms.get(m.room)||new Map();
 if(room.size>=4){socket.send(JSON.stringify({type:'error',message:'Room full'}));return;}
 code=m.room;rooms.set(code,room);room.set(id,socket);
 socket.send(JSON.stringify({type:'joined',id,room:code,players:[...room.keys()]}));broadcast(room,{type:'roster',players:[...room.keys()]});
 }else if(m.type==='input'&&code&&Number.isInteger(m.seq)&&m.seq>last&&['left','right','jump','slide'].includes(m.action)){
 last=m.seq;broadcast(rooms.get(code),{type:'input',id,seq:last,action:m.action});
 }
 });
});
console.log('Trackbound multiplayer listening');
