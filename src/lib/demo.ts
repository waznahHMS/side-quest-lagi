import {markets,type Market} from "./markets";
export type Quest={id:string;market:Market;title:string;owner:string;ownerId:string;location:string;category:string;description:string;skills:string;amount:number;hours:number;date:string;xp:number;slots:number};
export type Stage="applied"|"accepted"|"active"|"submitted"|"completed"|"declined";
export type Application={id:string;questerId:string;questId:string;stage:Stage;paid:boolean;completedAt?:string;note?:string};
export type State={quests:Quest[];applications:Application[];saved:string[]};
export const categories=["Events","Retail","Creative","Technology","Education","Administration","Logistics","Hospitality"];
export function initialState():State {return {quests:(Object.keys(markets) as Market[]).flatMap(m=>[
 {title:"Event Support Assistant",category:"Events",skills:"Communication, teamwork",description:"Help a fictional community event with registration and guest guidance.",hours:5,xp:50},
 {title:"Social Content Designer",category:"Creative",skills:"Design, social media",description:"Prepare social media assets for a fictional local shop.",hours:4,xp:75},
 {title:"Weekend Retail Assistant",category:"Retail",skills:"Customer service, organization",description:"Support stock organization and customer service at a fictional shop.",hours:6,xp:50}
 ].map((q,i)=>({...q,id:m+"-"+i,market:m,ownerId:"demo-owner",owner:"Demo "+["Events Studio","Creative Collective","Retail Co."][i],location:i===1?"Remote":markets[m].locations[i===2?1:0],amount:markets[m].rates[i],date:"",slots:1}))),applications:[],saved:[]};}
export const rank=(xp:number)=>xp>=3000?"Quest Master":xp>=1500?"Veteran":xp>=750?"Specialist":xp>=300?"Adventurer":xp>=100?"Explorer":"Rookie";
