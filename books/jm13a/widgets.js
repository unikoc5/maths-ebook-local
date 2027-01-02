import {cancelLab} from '../../engine/widgets/jm13-cancel.js';
import {questions} from '../../engine/widgets/jm13-factors.js';
const code=id=>'a'+id.slice(1);
export function hasGraphic(id){return Object.hasOwn(questions,code(id))}
export function mountGraphic(id,root){if(hasGraphic(id))cancelLab(code(id),root)}
