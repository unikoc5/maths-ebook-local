import { hasBoard, openBoard } from '../../engine/widgets/s1-planes.js';
const section='C';
export const hasGraphic=id=>hasBoard(section,id);
export const mountGraphic=(id,root)=>openBoard(section,id,root);
