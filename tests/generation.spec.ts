import {test,expect} from '@playwright/test';
import {nextRow,rowInterval,routeReachable} from '../src/generation';
test('generated sequences have reachable row lanes',()=>{for(const speed of [15,25,35]){const rows=Array.from({length:1000},()=>nextRow());expect(routeReachable(rows,rowInterval(speed))).toBe(true);}});
test('validator rejects fully blocked row',()=>{expect(routeReachable([[{lane:0,kind:0},{lane:1,kind:0},{lane:2,kind:0}]],1.5)).toBe(false);});
