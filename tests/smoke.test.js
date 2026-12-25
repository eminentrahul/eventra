import test from 'node:test'; import assert from 'node:assert';
import {signJwt,verifyJwt} from '../services/shared/http.js';
test('jwt roundtrip + tamper rejection',()=>{const t=signJwt({sub:'1',role:'admin'},'s');assert.equal(verifyJwt(t,'s').role,'admin');assert.equal(verifyJwt(t+'x','s'),null);});
