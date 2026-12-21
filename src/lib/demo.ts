import {markets,localToIso,type Market} from "./markets";
export const crewOptions=[{value:"mixed",label:"Mixed crew"},{value:"all-male",label:"All-male crew"},{value:"all-female",label:"All-female crew"}] as const;
export type CrewType=typeof crewOptions[number]["value"];
export type CrewPreference=CrewType|"any";
export function isCrewType(value:unknown):value is CrewType{return crewOptions.some(c=>c.value===value);}
export function crewLabel(value:unknown){return crewOptions.find(c=>c.value===value)?.label??"Crew not specified";}
export function matchesCrew(q:Quest,p: CrewPreference){return p==="any"||q.crewType===p;}
export type Quest={id:string;market:Market;title:string;owner:string;ownerId:string;location:string;area:string;meeting:string;category:string;description:string;skills:string;amount:number;payTerms:string;lifting:number;hours:number;date:string;end:string;tasks:string[];crewType:CrewType|"unspecified";slots:number;permanentStaff:number};
export type Stage="applied"|"accepted"|"active"|"submitted"|"completed"|"declined"|"withdrawn";
export type WorkRecord={tasks:string[];note:string;status:"pending"|"correction"|"agreed";correction?:string};
export type Application={id:string;questerId:string;questId:string;stage:Stage;paid:boolean;completedAt?:string;record?:WorkRecord};
export type State={quests:Quest[];applications:Application[];saved:string[];clocks:Partial<Record<Market,number>>;crewPreferences:Record<string,CrewPreference>};
export const categories=["Events","Retail","Creative","Technology","Education","Administration","Logistics","Hospitality"];
export const DEMO_START=Date.parse("2026-12-21T00:00:00Z");
export const occupied=(s:Stage)=>["accepted","active","submitted","completed"].includes(s);
export function openings(q:Quest,apps:Application[]){return Math.max(0,q.slots-apps.filter(a=>a.questId===q.id&&occupied(a.stage)).length);}
export function overlaps(a:Quest,b:Quest){return Date.parse(a.date)<Date.parse(b.end)&&Date.parse(b.date)<Date.parse(a.end);}
export function initialState():State {return {quests:(Object.keys(markets) as Market[]).flatMap(m=>[
 {title:"Market crew",category:"Events",skills:"Customer service, teamwork",description:"Set up the stall, pack orders and assist customers. Move six crates up to 8 kg each; a trolley is available.",tasks:["Prepare stall before opening","Pack customer orders","Check each order against its receipt","Assist customers"],hours:7,slots:2,lifting:8},
 {title:"Social Content Designer",category:"Creative",skills:"Design, social media",description:"Prepare social media assets for a fictional local shop.",tasks:["Prepare visual assets","Review copy","Deliver files"],hours:4,slots:1,lifting:0},
 {title:"Weekend Retail Assistant",category:"Retail",skills:"Customer service, organization",description:"Support stock organization and customer service at a fictional shop.",tasks:["Organize stock","Assist customers"],hours:6,slots:1,lifting:5}
 ].map((q,i)=>({...q,id:m+"-"+i,market:m,crewType:crewOptions[i].value,permanentStaff:i===0?2:1,ownerId:"demo-owner",owner:i===0?"Tide Studio (demo)":"Demo "+["Events Studio","Creative Collective","Retail Co."][i],location:i===1?"Remote":markets[m].locations[i===2?1:0],area:i===0?(m==="BN"?"Gadong":markets[m].locations[0]):i===1?"Remote":markets[m].locations[1],meeting:i===0?"Demo market, booth A (fictional)":i===1?"Demo virtual meeting":"Demo shop entrance",amount:m==="BN"&&i===0?45:markets[m].rates[i],payTerms:"Cash at the end of the shift (demo)",date:localToIso(m,"2026-12-26T09:00"),end:localToIso(m,i===0?"2026-12-26T16:00":i===1?"2026-12-26T13:00":"2026-12-26T15:00")}))),applications:(Object.keys(markets) as Market[]).map(m=>({id:m+"-prebooked",questId:m+"-0",questerId:"demo-booked",stage:"active",paid:false})),saved:[],clocks:{},crewPreferences:{}};}

// Preserve existing demo progress; only original fictional fixtures have known crew descriptions.
export function migrateState(raw:State):State{const known=initialState().quests;return {...raw,crewPreferences:raw.crewPreferences??{},quests:raw.quests.map(q=>{const {xp:legacyXp,...rest}=q as Quest&{xp?:number};return {...rest,crewType:isCrewType(q.crewType)?q.crewType:known.find(seed=>seed.id===q.id)?.crewType??"unspecified"};})};}
export function earnings(applications:Application[],quests:Quest[]){const sum=(list:Application[])=>list.reduce((n,a)=>n+(quests.find(q=>q.id===a.questId)?.amount??0),0);const completed=applications.filter(a=>a.stage==="completed"&&a.record?.status==="agreed");return {received:sum(completed.filter(a=>a.paid)),awaiting:sum(completed.filter(a=>!a.paid)),booked:sum(applications.filter(a=>["accepted","active","submitted"].includes(a.stage)))};}
