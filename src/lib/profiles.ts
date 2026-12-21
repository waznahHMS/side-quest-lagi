import type {Account} from "./auth";
import type {Market} from "./markets";
export type Profile={displayName:string;homeMarket:Market;area:string;bio:string;skills:string[];languages:string;availability:string;experience:string;businessName:string;industry:string;teamSize:string;workplace:string;contact:"in-app"|"email"|"phone"};
export function defaultProfile(a:Account,market:Market):Profile{
 const demo=a.id.startsWith("demo-"),owner=a.role==="owner";
 return {displayName:a.name,homeMarket:market,area:"",bio:demo?(owner?"Fictional community-focused host offering flexible, paid assignments.":"Demo student exploring flexible paid work and building practical experience."):"",skills:demo&&!owner?["Customer service","Organization","Data entry"]:[],languages:demo&&!owner?"English": "",availability:demo&&!owner?"Weekends and semester breaks":"",experience:demo&&!owner?"Interested in event support and retail; learning through short assignments.":"",businessName:owner?(demo?"Demo Community Collective":a.name):"",industry:demo&&owner?"Events and community services":"",teamSize:demo&&owner?"2–10":"",workplace:demo&&owner?"Public venues, host on site, agreed task lists and payment terms.":"",contact:"in-app"};
}
export function profileFor(a:Account,market:Market,profiles:Record<string,Profile>={}){return profiles[a.id]??defaultProfile(a,market);}
export function profileProgress(p:Profile,role:Account["role"]){const fields=role==="quester"?[p.displayName,p.area,p.bio,p.skills.length,p.languages,p.availability,p.experience]:[p.displayName,p.businessName,p.area,p.bio,p.industry,p.teamSize,p.workplace];return Math.round(fields.filter(v=>typeof v==="string"?v.trim():v).length/fields.length*100);}
