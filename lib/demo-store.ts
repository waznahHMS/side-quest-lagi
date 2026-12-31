"use client";
import {useEffect,useState} from "react";
import {z} from "zod";
import seed from "./demo-seed.json";
import {getMarket,getRegion,markets} from "./regions";
import {categories,crews} from "./constants";
import type {ProfileView,QuestView,CertView,PayoutView,ApplicationView} from "./view";
import {home} from "./session";
import {ageRanges,genderOptions,contactMethods,emptyQuesterDetails,demoQuesterDetails,gracePeriodMs} from "./profile-fields";
type User=ProfileView & {email:string;passwordDigest?:string;passwordSalt?:string;agreedTermsAt:string};
type Quest=QuestView & {bossId:string;agreedTermsAt:string;createdAt:string};
type App={id:string;questId:string;questerId:string;status:string;agreedSafetyAt:string;createdAt:string;acceptedAt:string|null;completedAt:string|null;certificate:CertView|null;payout:PayoutView|null};
export type State={users:User[];quests:Quest[];apps:App[];session:string|null};
const KEY="sql-editorial-demo-v3.1",EVENT="sql-demo-change";
const now=()=>new Date().toISOString();
const id=()=>crypto.randomUUID();
const dated=(n:number)=>new Date(n).toISOString();
function initial():State{
 const copy=JSON.parse(JSON.stringify(seed)) as State & {anchor:number};
 const offset=Date.now()-copy.anchor;
 for(const q of copy.quests){for(const k of ["startsAt","endsAt","expiresAt","createdAt","agreedTermsAt"] as const)q[k]=dated(new Date(q[k]).getTime()+offset);}
 for(const a of copy.apps){for(const k of ["createdAt","agreedSafetyAt","acceptedAt","completedAt"] as const){if(a[k])a[k]=dated(new Date(a[k]!).getTime()+offset)}if(a.certificate)a.certificate.issuedAt=dated(new Date(a.certificate.issuedAt).getTime()+offset);if(a.payout)a.payout.recordedAt=dated(new Date(a.payout.recordedAt).getTime()+offset);}
 copy.users=copy.users.map(u=>({...((u.demo&&u.role==="QUESTER")?demoQuesterDetails:emptyQuesterDetails),...u}));copy.session=null;return copy;
}
// Add the new catalog to existing browsers without replacing their saved records.
function mergeRegionalExpansion(s:State){
 const known=new Set(s.quests.map(q=>q.id));
 const missing=new Set(seed.quests.filter(q=>q.id.startsWith("seed-expansion-2026-")&&!known.has(q.id)).map(q=>q.id));
 if(!missing.size)return;
 const bosses=new Set(s.users.filter(u=>u.demo&&u.role==="BOSS").map(u=>u.id));
 const additions=initial().quests.filter(q=>missing.has(q.id)&&bosses.has(q.bossId));
 s.quests.push(...additions);
}
function purgeExpired(s:State){
 const expired=new Set(s.users.filter(u=>!u.demo&&u.deletionScheduledAt&&Date.parse(u.deletionScheduledAt)<=Date.now()).map(u=>u.id));
 if(expired.size){const owned=new Set(s.quests.filter(q=>expired.has(q.bossId)).map(q=>q.id));s.apps=s.apps.filter(a=>!expired.has(a.questerId)&&!owned.has(a.questId));s.quests=s.quests.filter(q=>!owned.has(q.id));s.users=s.users.filter(u=>!expired.has(u.id));for(const q of s.quests){if(q.status==="FILLED"&&Date.parse(q.expiresAt)>Date.now()&&s.apps.filter(a=>a.questId===q.id&&["ACCEPTED","COMPLETED"].includes(a.status)).length<q.slots)q.status="OPEN"}}
 if(s.session&&(!s.users.some(u=>u.id===s.session&&!u.deletionScheduledAt)))s.session=null;
}
export function read():State{
 const raw=localStorage.getItem(KEY);
 if(raw){try{const s=JSON.parse(raw);if(Array.isArray(s.users)&&Array.isArray(s.quests)&&Array.isArray(s.apps)){const state=s as State;state.users=state.users.map(u=>({...((u.demo&&u.role==="QUESTER")?demoQuesterDetails:emptyQuesterDetails),...u}));purgeExpired(state);mergeRegionalExpansion(state);const normalized=JSON.stringify(state);if(normalized!==raw){try{localStorage.setItem(KEY,normalized)}catch{/* Keep existing data intact if storage is full. */}}return state;}}catch{}}
 const s=initial();localStorage.setItem(KEY,JSON.stringify(s));return s;
}
function write(s:State){localStorage.setItem(KEY,JSON.stringify(s));window.dispatchEvent(new Event(EVENT));}
export function useDemo(){const [s,setS]=useState<State|null>(null);const [error,setError]=useState("");useEffect(()=>{const update=()=>{try{setS(read());setError("")}catch{setError("Browser storage is unavailable. Allow local storage to use this demo.")}};update();window.addEventListener(EVENT,update);window.addEventListener("storage",update);window.addEventListener("focus",update);const timer=window.setInterval(update,60000);return()=>{window.removeEventListener(EVENT,update);window.removeEventListener("storage",update);window.removeEventListener("focus",update);window.clearInterval(timer)}},[]);return {s,error,user:s?.users.find(u=>u.id===s.session)||null}}
const text=(max=200)=>z.string().trim().min(1).max(max);
const optional=(max=500)=>z.string().trim().max(max);
const url=z.string().max(1000).refine(v=>!v||/^https?:\/\//i.test(v)&&(()=>{try{return !!new URL(v).hostname}catch{return false}})(),"Use an http or https link");
const consent=z.literal(true);
export const signupIdentitySchema=z.object({
 name:z.string().trim().min(1,"Enter a fictional name.").max(100,"Name must be 100 characters or fewer."),
 email:z.string().trim().email("Enter a valid demo email.").max(254,"Email is too long.").refine(v=>v.toLowerCase().endsWith(".invalid"),"Use a fictional email ending in .invalid, such as player@example.invalid."),
 password:z.string().min(10,"Choose a demo password with at least 10 characters.").max(128,"Password must be 128 characters or fewer."),
 role:z.enum(["QUESTER","BOSS"])
});
const demoPhone=z.string().trim().max(32).refine(v=>!v||/^\+000(?:[ -]?\d){4,12}$/.test(v),"Use a fictional number starting with +000, e.g. +000 000 0001.");
const regionFields={country:text(2),region:text(100)};
function region(country:string,region:string){const m=getMarket(country);if(!m||!getRegion(country,region))throw Error("Select a valid country and region.");return m}
const dataURL=(v:string,kind:"image"|"pdf")=>!v||(v.length<1_500_000&&(kind==="image"?/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/: /^data:application\/pdf;base64,[A-Za-z0-9+/=]+$/).test(v));
async function digest(password:string,salt:string){const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+password));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,"0")).join("")}
export function projected(s:State,q:Quest):QuestView{const boss=s.users.find(u=>u.id===q.bossId);return {...q,boss:boss?{name:boss.name,organization:boss.organization,verified:boss.verified}:q.boss}}
export function visibleQuests(s:State,kind?:string){return s.quests.filter(q=>(!kind||kind===q.kind)&&q.status==="OPEN"&&s.users.some(u=>u.id===q.bossId&&!u.deletionScheduledAt)&&Date.parse(q.expiresAt)>Date.now()&&Date.parse(q.startsAt)>Date.now()).map(q=>projected(s,q))}
export function bossQuests(s:State,u:User){return s.quests.filter(q=>q.bossId===u.id).map(q=>projected(s,q))}
export function bossApps(s:State,u:User):ApplicationView[]{return s.apps.flatMap(a=>{const q=s.quests.find(q=>q.id===a.questId&&q.bossId===u.id),p=s.users.find(p=>p.id===a.questerId);return q&&p&&!p.deletionScheduledAt?[{id:a.id,status:a.status,quest:projected(s,q),quester:{name:p.name,preferredName:p.preferredName,usePreferredName:p.usePreferredName,contactMethod:p.contactMethod,contactEmail:a.status==="ACCEPTED"||a.status==="COMPLETED"?p.contactEmail:"",contactPhone:a.status==="ACCEPTED"||a.status==="COMPLETED"?p.contactPhone:"",bio:p.bio,skills:p.skills,availability:p.availability,cv:p.cv,cvName:p.cvName,verified:p.verified,country:p.country,region:p.region}}]:[]})}
export function rewards(s:State,u:User){const a=s.apps.filter(a=>a.questerId===u.id);return {certs:a.flatMap(a=>a.certificate?[a.certificate]:[]),payouts:a.flatMap(a=>a.payout?[a.payout]:[])}}
export function bossPayouts(s:State,u:User){return s.apps.filter(a=>s.quests.some(q=>q.id===a.questId&&q.bossId===u.id)).flatMap(a=>a.payout?[a.payout]:[])}
type Result={message:string;redirect?:string;data?:unknown};
export async function act(raw:Record<string,unknown>):Promise<Result>{
 const s=read(),u=s.users.find(u=>u.id===s.session),action=raw.action;
 const done=(message:string,redirect?:string)=>{write(s);return {message,redirect}};
 if(["demo","login","signup"].includes(String(action))&&u)throw Error("Sign out before changing accounts.");
 if(action==="demo"){const role=z.enum(["QUESTER","BOSS"]).parse(raw.role);const user=s.users.find(u=>u.demo&&u.role===role);if(!user)throw Error("Demo account unavailable.");s.session=user.id;return done("Welcome back!",home(role))}
 if(action==="login"){const p=z.object({email:z.string().email(),password:z.string().min(1).max(128)}).parse(raw);const account=s.users.find(x=>x.email===p.email.toLowerCase());if(!account||!account.passwordSalt||await digest(p.password,account.passwordSalt)!==account.passwordDigest)throw Error("Invalid email or demo password. Use the demo buttons for seeded accounts.");const recovering=!!account.deletionScheduledAt;account.deletionScheduledAt=null;s.session=account.id;return done(recovering?"Account restored. Scheduled deletion cancelled.":"Signed in.",home(account.role))}
 if(action==="signup"){const p=signupIdentitySchema.extend({...regionFields,consent}).parse(raw);const m=region(p.country,p.region);if(s.users.some(u=>u.email===p.email.toLowerCase()))throw Error("That email is already registered.");const salt=id();const user:User={...emptyQuesterDetails,id:id(),role:p.role,name:p.name,email:p.email.toLowerCase(),contactEmail:p.role==="QUESTER"?p.email.toLowerCase():"",passwordSalt:salt,passwordDigest:await digest(p.password,salt),organization:"",country:p.country,region:p.region,timezone:m.timezone,language:"en",theme:"system",verified:false,demo:false,openToQuests:p.role==="QUESTER",bio:"",avatar:null,cv:null,cvName:null,portfolio:"",linkedin:"",social:"",crewPreference:"MIXED",analytics:false,skills:[],availability:null,payoutAccount:null,agreedTermsAt:now()};s.users.push(user);s.session=user.id;return done("Account created!",home(user.role))}
 if(!u)throw Error("Please sign in.");
 if(action==="logout"){s.session=null;return done("Signed out.","/login")}
 if(action==="profile"){
 const p=z.object({...regionFields,name:text(100),organization:optional(100),bio:optional(1000),portfolio:url,linkedin:url,social:url,openToQuests:z.boolean(),crewPreference:z.enum(crews),skills:z.array(z.object({category:z.enum(categories),track:z.enum(["MAIN","SIDE"])})).max(categories.length),availability:z.object({weekdays:z.boolean(),weekends:z.boolean(),mornings:z.boolean(),afternoons:z.boolean(),evenings:z.boolean()}),avatar:z.string().refine(v=>dataURL(v,"image")),cv:z.string().refine(v=>dataURL(v,"pdf")),cvName:optional(150)}).parse(raw);region(p.country,p.region);if(new Set(p.skills.map(s=>s.category)).size!==p.skills.length||p.skills.filter(s=>s.track==="MAIN").length>1)throw Error("Choose at most one main skill and no duplicates.");
 if(u.role==="QUESTER"){
 const details=z.object({preferredName:optional(100),usePreferredName:z.boolean(),gender:z.enum(genderOptions),ageRange:z.enum(ageRanges),contactEmail:z.string().trim().max(254).refine(v=>!v||z.string().email().safeParse(v).success&&v.toLowerCase().endsWith(".invalid"),"Use a fictional contact email ending in .invalid."),contactPhone:demoPhone,contactMethod:z.enum(contactMethods),emergencyName:optional(100),emergencyRelationship:optional(100),emergencyPhone:demoPhone}).parse(raw);
 if(details.usePreferredName&&!details.preferredName)throw Error("Enter a preferred name or turn off the nickname preference.");
 if(details.contactMethod==="Email"&&!details.contactEmail&&details.contactPhone)throw Error("Add a demo email or choose a phone contact method.");
 if(details.contactMethod!=="Email"&&!details.contactPhone)throw Error("Add a fictional phone number for your selected contact method.");
 if([details.emergencyName,details.emergencyRelationship,details.emergencyPhone].some(Boolean)&&![details.emergencyName,details.emergencyRelationship,details.emergencyPhone].every(Boolean))throw Error("Complete all three emergency contact fields or leave them blank.");
 Object.assign(u,details);
 }
 Object.assign(u,p,{avatar:p.avatar||null,cv:u.role==="QUESTER"?p.cv||null:null,cvName:u.role==="QUESTER"?p.cvName||null:null,openToQuests:u.role==="QUESTER"&&p.openToQuests});return done("Profile saved!")
 }
 if(action==="preferences"){const p=z.object({theme:z.enum(["light","dark","system"]),language:z.enum(["en","ms","ur","hi","bn","ne","dz","fa","ps","si","ta","dv"]),timezone:z.string(),analytics:z.boolean()}).parse(raw);if(!Object.values(markets).some(m=>m.timezone===p.timezone))throw Error("Invalid timezone.");Object.assign(u,p);return done("Preferences saved!")}
 if(action==="bank"){if(u.role!=="QUESTER")throw Error("Forbidden.");u.payoutAccount=z.object({bankName:text(100),holder:text(100),number:z.string().regex(/^DEMO-[A-Z0-9-]{3,40}$/,"Use fictional DEMO- account numbers only.")}).parse(raw);return done("Payout bank details updated!")}
 if(action==="post"){if(u.role!=="BOSS")throw Error("Forbidden.");const p=z.object({...regionFields,title:text(100),category:z.enum(categories),description:text(2000),location:text(150),latitude:z.coerce.number().min(-90).max(90),longitude:z.coerce.number().min(-180).max(180),reward:z.coerce.number().positive().max(1000000),kind:z.enum(["OPEN","LIMITED_1DAY"]),crew:z.enum(crews),slots:z.coerce.number().int().min(1).max(100),startHours:z.coerce.number().min(1).max(720),duration:z.coerce.number().min(1).max(12),consent}).parse(raw);const m=region(p.country,p.region),n=Date.now(),start=n+p.startHours*3600000;if(p.kind==="LIMITED_1DAY"&&p.startHours>48)throw Error("Limited quests must start within 48 hours.");s.quests.unshift({id:id(),bossId:u.id,title:p.title,category:p.category,description:p.description,country:p.country,region:p.region,location:p.location,latitude:p.latitude,longitude:p.longitude,currency:m.currency,reward:Math.round(p.reward*100),kind:p.kind,status:"OPEN",crew:p.crew,slots:p.slots,startsAt:dated(start),endsAt:dated(start+p.duration*3600000),expiresAt:dated(Math.min(start,n+(p.kind==="LIMITED_1DAY"?86400000:604800000))),agreedTermsAt:now(),createdAt:now(),boss:{name:u.name,organization:u.organization,verified:u.verified}});return done("Quest published!","/boss/dashboard")}
 if(action==="apply"){if(u.role!=="QUESTER")throw Error("Forbidden.");const p=z.object({id:text(),consent}).parse(raw);const q=s.quests.find(q=>q.id===p.id);if(!q||!s.users.some(b=>b.id===q.bossId&&!b.deletionScheduledAt)||q.status!=="OPEN"||Date.parse(q.expiresAt)<=Date.now()||Date.parse(q.startsAt)<=Date.now())throw Error("This quest is no longer available.");if(s.apps.some(a=>a.questerId===u.id&&a.questId===q.id))throw Error("You already applied.");s.apps.unshift({id:id(),questId:q.id,questerId:u.id,status:"APPLIED",agreedSafetyAt:now(),createdAt:now(),acceptedAt:null,completedAt:null,certificate:null,payout:null});return done("Application submitted!")}
 if(action==="accept"||action==="reject"||action==="complete"){
 if(u.role!=="BOSS")throw Error("Forbidden.");const a=s.apps.find(a=>a.id===raw.id),q=s.quests.find(q=>q.id===a?.questId&&q.bossId===u.id),p=s.users.find(p=>p.id===a?.questerId);if(!a||!q||!p||p.deletionScheduledAt)throw Error("Application is unavailable.");
 if(action==="accept"){if(a.status!=="APPLIED"||q.status!=="OPEN"||Date.parse(q.expiresAt)<=Date.now())throw Error("Application cannot be accepted.");const filled=s.apps.filter(a=>a.questId===q.id&&["ACCEPTED","COMPLETED"].includes(a.status)).length;if(filled>=q.slots)throw Error("No vacancies remain.");a.status="ACCEPTED";a.acceptedAt=now();if(filled+1===q.slots)q.status="FILLED";return done("Applicant accepted!")}
 if(action==="reject"){if(a.status!=="APPLIED")throw Error("Application is no longer pending.");a.status="REJECTED";return done("Application declined.")}
 if(a.status!=="ACCEPTED")throw Error("Only accepted quests can be completed.");a.status="COMPLETED";a.completedAt=now();a.certificate={id:id(),code:"SQL-"+id().slice(0,12).toUpperCase(),track:p.skills.some(s=>s.category===q.category&&s.track==="MAIN")?"MAIN":"SIDE",title:q.title,category:q.category,recipient:p.name,signature:u.organization||u.name,reward:q.reward,currency:q.currency,issuedAt:now()};a.payout={id:id(),amount:q.reward,currency:q.currency,reference:"DEMO-"+id().slice(0,12).toUpperCase(),recordedAt:now()};if(q.status==="FILLED"&&!s.apps.some(a=>a.questId===q.id&&a.status==="ACCEPTED"))q.status="COMPLETED";return done("Certificate issued! Simulated payout recorded.")
 }
 if(action==="export"){const {passwordDigest,passwordSalt,...profile}=u;return {message:"Data exported.",data:{profile,quests:s.quests.filter(q=>q.bossId===u.id),applications:s.apps.filter(a=>a.questerId===u.id||s.quests.some(q=>q.bossId===u.id&&q.id===a.questId))}}}
 if(action==="delete"){if(raw.confirmation!=="DELETE")throw Error("Type DELETE to confirm.");if(u.demo)throw Error("Shared demo accounts cannot be deleted. Create a disposable fictional account.");u.deletionScheduledAt=dated(Date.now()+gracePeriodMs);s.session=null;return done("Account inactive. Sign in within 30 days to restore it.","/login")}
 if(action==="reset"){const fresh=initial();fresh.session=null;write(fresh);return {message:"Demo reset.",redirect:"/login"}}
 throw Error("Unknown action.")
}
