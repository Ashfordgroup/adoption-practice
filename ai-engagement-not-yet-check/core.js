export const GATES=[
{id:'owner',label:'A named person owns the result',fix:'Name one owner who can approve changes and stop the pilot.'},
{id:'baseline',label:'You can describe the current result in plain numbers or examples',fix:'Record a small before-picture: volume, time, errors, or sampled examples.'},
{id:'data',label:'The client has permission to use the data involved',fix:'Pause until data permission and handling are clear in writing.'},
{id:'review',label:'A person reviews consequential output before it is used',fix:'Add a human review step for anything sent, filed, paid, or promised.'},
{id:'reversible',label:'The first pilot can be switched off without breaking daily work',fix:'Shrink the pilot to a side-by-side test with the old process still available.'},
{id:'stop',label:'You agreed in advance what would make you stop or change course',fix:'Write a stop rule before starting: date, evidence to inspect, and who decides.'}];
export function evaluate(answers={}){
 const missing=GATES.filter(g=>answers[g.id]!==true);
 if(!missing.length) return {verdict:'Scope one small pilot',missing:[],next:'Write the boundary: one workflow, one owner, one review step, one stop date. Leave everything else out.'};
 const hard=missing.filter(g=>['data','review'].includes(g.id));
 if(hard.length) return {verdict:'Not yet',missing,next:hard[0].fix};
 return {verdict:'Fix the boundary first',missing,next:missing[0].fix};
}
