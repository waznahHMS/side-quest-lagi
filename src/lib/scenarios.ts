import {initialState,DEMO_START,type State,type Application,type Stage,type WorkRecord} from "./demo";
import type {Market} from "./markets";
export const scenarios=[
 {id:"discover",name:"Discover and apply",role:"demo-quester",tab:"board",hint:"Apply for Market crew. Then use Switch demo role to approve as the owner."},
 {id:"approve",name:"Approve the final opening",role:"demo-owner",tab:"applications",hint:"Approve Demo Quester. Market crew becomes full; try issuing a record early to see the safeguard."},
 {id:"withdraw",name:"Withdraw and reopen a slot",role:"demo-quester",tab:"log",hint:"Withdraw your accepted booking. Switch to Demo Replacement and apply for the reopened slot."},
 {id:"overlap",name:"Prevent double booking",role:"demo-owner",tab:"applications",hint:"Approve Demo Booked Worker for Social Content Designer. The overlapping Market crew assignment blocks approval."},
 {id:"replacement",name:"Approve a replacement",role:"demo-owner",tab:"applications",hint:"Approve Demo Replacement for the reopened Market crew slot, then switch to that worker to confirm."},
 {id:"finish",name:"Submit completed work",role:"demo-quester",tab:"log",hint:"The demo clock is at shift end. Submit completion, then switch to the owner to document observed work."},
 {id:"verify",name:"Verify observed work",role:"demo-owner",tab:"applications",hint:"Select observed tasks and add a specific observation. Send the work record for review."},
 {id:"review",name:"Review or request correction",role:"demo-quester",tab:"log",hint:"Accept the proposed record or request a correction. Acceptance earns XP and unlocks the download."},
 {id:"revise",name:"Resolve a correction",role:"demo-owner",tab:"applications",hint:"Review the worker's correction request, adjust the observed tasks and send the record again."},
 {id:"record",name:"Download your work record",role:"demo-quester",tab:"log",hint:"Download the agreed fictional work record. Switch to the owner to record simulated payment."}
] as const;
export type ScenarioId=typeof scenarios[number]["id"];
export function scenarioState(state:State,market:Market,id:ScenarioId):State{
 const seed=initialState(), fixtures=seed.quests.filter(q=>q.market===market), crew=fixtures[0], ids=new Set(fixtures.map(q=>q.id));
 const apps=seed.applications.filter(a=>ids.has(a.questId));
 const add=(questerId:string,stage:Stage,questId=crew.id,record?:WorkRecord)=>apps.push({id:market+"-scene-"+questerId+"-"+questId,questerId,questId,stage,paid:false,...(record?{record}:{}),...(stage==="completed"?{completedAt:crew.end}:{})});
 const record:WorkRecord={tasks:crew.tasks.slice(0,3),note:"Prepared the stall, packed customer orders and checked receipts during the shift.",status:"pending"};
 let clock=DEMO_START;
 switch(id){
 case "approve":add("demo-quester","applied");break;
 case "withdraw":add("demo-quester","accepted");break;
 case "overlap":add("demo-booked","applied",fixtures[1].id);break;
 case "replacement":add("demo-quester","withdrawn");add("demo-replacement","applied");break;
 case "finish":clock=Date.parse(crew.end);add("demo-quester","active");break;
 case "verify":clock=Date.parse(crew.end);add("demo-quester","submitted");break;
 case "review":clock=Date.parse(crew.end);add("demo-quester","submitted",crew.id,record);break;
 case "revise":clock=Date.parse(crew.end);add("demo-quester","submitted",crew.id,{...record,status:"correction",correction:"I packed orders but did not check receipts. Please remove that task."});break;
 case "record":clock=Date.parse(crew.end);add("demo-quester","completed",crew.id,{...record,status:"agreed"});break;
 }
 return {...state,quests:[...state.quests.filter(q=>!ids.has(q.id)),...fixtures],applications:[...state.applications.filter(a=>!ids.has(a.questId)),...apps],saved:state.saved.filter(k=>!fixtures.some(q=>k.endsWith(":"+q.id))),clocks:{...state.clocks,[market]:clock}};
}
