export class World {
 constructor(){this.players=new Map();this.obstacles=[];this.tick=0;this.distance=0;this.coins=0;this.lives=6;this.spawn=0;this.nextId=0;}
 join(id){this.players.set(id,{id,lane:1,x:0,y:0,vy:0,slide:0,shield:0,magnet:0,inv:1,seq:0});}
 input(id,action,seq){const p=this.players.get(id);if(!p||seq<=p.seq)return;p.seq=seq;if(action==='left')p.lane=Math.max(0,p.lane-1);if(action==='right')p.lane=Math.min(2,p.lane+1);if(action==='jump'&&p.y===0&&!p.slide)p.vy=12.8;if(action==='slide'&&p.y===0)p.slide=.8;}
 step(dt=1/30){if(!this.lives)return;this.tick++;const speed=15+Math.min(20,this.distance/100);this.distance+=speed*dt;this.spawn-=dt;
 if(this.spawn<=0){this.spawn=2.5;const lane=Math.floor(Math.random()*3);for(const [l,kind] of [[lane,Math.floor(Math.random()*6)],[(lane+1)%3,2]])this.obstacles.push({id:++this.nextId,lane:l,kind,z:-100,hit:new Set()});}
 for(const p of this.players.values()){p.x+=((p.lane-1)*4-p.x)*Math.min(1,dt*12);p.vy-=22*dt;p.y=Math.max(0,p.y+p.vy*dt);if(!p.y)p.vy=0;for(const k of ['slide','shield','magnet','inv'])p[k]=Math.max(0,p[k]-dt);}
 for(const o of this.obstacles){o.z+=speed*dt*(o.kind===0?1.25:1);for(const p of this.players.values()){if(Math.abs(p.x-(o.lane-1)*4)>1.5||Math.abs(o.z)>(o.kind===0?3.5:.7))continue;if(o.kind===2||o.kind===4||o.kind===5){if(p.y>1.2)continue;if(o.kind===2)this.coins++;if(o.kind===4)p.shield=15;if(o.kind===5)p.magnet=12;o.dead=true;break;}if(!p.inv&&!o.hit.has(p.id)&&!(o.kind===1&&p.y>.85)&&!(o.kind===3&&p.slide)&&!(o.kind===0&&p.y>=3)){if(p.shield)p.shield=0;else this.lives=Math.max(0,this.lives-1);p.inv=2;o.hit.add(p.id);}}}this.obstacles=this.obstacles.filter(o=>!o.dead&&o.z<18);}
 snapshot(){return {type:'snapshot',tick:this.tick,distance:this.distance,coins:this.coins,lives:this.lives,players:[...this.players.values()],obstacles:this.obstacles.map(({hit,...o})=>o)};}
}
