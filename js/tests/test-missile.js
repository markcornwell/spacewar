// test-missile.js
//
import { check } from './check.js'
import { SHIP_SCALE, WEDGE, WEDGE_FLAME} from '../parm.js'
//import { Vector } from '../mat2d.js'
import { Missile, missile_hits_star } from '../missile.js'
import { Ship } from '../ship.js'
import { Shape } from '../shape.js'
import { space } from '../draw.js'

console.log( "test-missle.js" );

check("00",0,0);

const star = {x: 10, y: 20, radius: 5};
const hitsStar = (x, y, dx, dy) => missile_hits_star({x, y, dx, dy}, star, 2);
check("stationary inside", hitsStar(10, 20, 0, 0), true);
check("stationary outside", hitsStar(16, 20, 0, 0), false);
check("starts on boundary", hitsStar(13, 24, 1, 1), true);
check("reaches boundary", hitsStar(10, 29, 0, -2), true);
check("crosses in one tick", hitsStar(0, 20, 10, 0), true);
check("near miss", hitsStar(0, 26, 10, 0), false);
check("stops short", hitsStar(0, 20, 2, 0), false);

const radius = SHIP_SCALE;


var ship2 = Ship(WEDGE, WEDGE_FLAME, space.x*(3/4), space.y*(1/2), 0 , -0.5, radius, -Math.PI/2);
var ship1 = Ship(WEDGE, WEDGE_FLAME, space.x*(1/4), space.y*(1/2), 0 ,  0.5, radius,  Math.PI/2);

check("10", radius, SHIP_SCALE);
check("11", WEDGE.pointList.length, 3);
check("12", WEDGE_FLAME.pointList.length, 2);
check("13", WEDGE.pointList[0].x, SHIP_SCALE);


check("21", ship2.dx, 0);
check("22", ship2.dy, -0.5);

check("31", Missile(ship1).x, Missile(ship1).x);
check("31", Missile(ship1).y, Missile(ship1).y);
