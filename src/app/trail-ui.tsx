import {Compass,Flag,Check,MapPin,Mountain,BriefcaseBusiness,ShoppingBag,Palette,Code2,BookOpen,ClipboardList,Package,Utensils} from "lucide-react";
import {rank,type Stage} from "@/lib/demo";
const milestones=[0,100,300,750,1500,3000];
export function RankCard({xp}:{xp:number}){
 const current=[...milestones].reverse().find(n=>xp>=n)??0, next=milestones.find(n=>n>xp);
 const pct=next?Math.round((xp-current)/(next-current)*100):100;
 return <div className="rank-card"><div className="flex items-center gap-3"><div className="rank-emblem"><Compass size={30} strokeWidth={1.7}/></div><div><p className="text-xs text-parchment/80">Your rank</p><p className="text-xl font-bold">{rank(xp)}</p></div></div><p className="mt-4 text-3xl font-bold tabular-nums">{xp} <span className="text-base text-gold">XP</span></p><div className="progress-track mt-3" role="progressbar" aria-label="Progress toward next rank" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}><div style={{width:pct+"%"}}/></div><p className="mt-2 text-xs text-parchment/80">{next?next-xp+" XP to "+rank(next):"Highest rank reached"}</p></div>
}
const categoryIcons:Record<string,typeof Compass>={Events:Flag,Retail:ShoppingBag,Creative:Palette,Technology:Code2,Education:BookOpen,Administration:ClipboardList,Logistics:Package,Hospitality:Utensils};
export function QuestIcon({category}:{category:string}){const Icon=categoryIcons[category]??BriefcaseBusiness;return <div className="quest-icon"><Icon size={24} strokeWidth={1.6}/></div>}
const steps=[["applied","Applied"],["accepted","Accepted"],["active","Confirmed"],["submitted","Submitted"],["completed","Agreed"]] as const;
export function QuestTrail({stage}:{stage:Stage}){
 const index=steps.findIndex(s=>s[0]===stage);
 if(index<0)return null;
 return <ol aria-label="Quest progress" className="quest-trail">{steps.map(([id,label],i)=><li className={i<index?"passed":i===index?"current":""} key={id} aria-current={i===index?"step":undefined}><span className="trail-node">{i<index||stage==="completed"&&i===index?<Check size={13}/>:i===index?<MapPin size={13}/>:<span/>}</span><span>{label}</span></li>)}</ol>
}
