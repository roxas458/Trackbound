import {test,expect} from '@playwright/test';
// @ts-ignore JavaScript server module
import {World} from '../server/world.mjs';
test('four independent authoritative players',()=>{const w=new World();for(const id of ['a','b','c','d'])w.join(id);w.input('a','left',1);w.input('b','right',1);w.input('c','jump',1);w.input('d','slide',1);w.step();const s=w.snapshot();expect(s.players.map((p:any)=>p.lane)).toEqual([0,2,1,1]);expect(s.players[2].y).toBeGreaterThan(0);expect(s.players[3].slide).toBeGreaterThan(0);expect(s.obstacles.length).toBe(2);});
test('stale input ignored',()=>{const w=new World();w.join('a');w.input('a','left',2);w.input('a','right',1);expect(w.snapshot().players[0].lane).toBe(0);});
