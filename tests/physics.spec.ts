import {test,expect} from '@playwright/test';
import {stepMotion,jumpMotion,roofSupport} from '../src/physics';
import {nextRow} from '../src/generation';
test('jump returns to ground',()=>{const m={height:0,velocity:0,grounded:true};expect(jumpMotion(m)).toBe(true);expect(jumpMotion(m)).toBe(false);for(let i=0;i<240;i++)stepMotion(m,1/120,0);expect(m.height).toBe(0);expect(m.grounded).toBe(true);});
test('descending player lands on train',()=>{const m={height:3.1,velocity:-2,grounded:false};stepMotion(m,.05,roofSupport(m.height,m.velocity,true));expect(m.height).toBe(3);expect(m.grounded).toBe(true);});
test('generated rows retain a safe lane',()=>{for(let i=0;i<1000;i++){const row=nextRow();expect(row[0].lane).not.toBe(row[1].lane);expect(row[1].kind).toBe(2);}});
