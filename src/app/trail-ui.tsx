import {Compass,Flag,Check,MapPin,Wallet,BriefcaseBusiness,ShoppingBag,Palette,Code2,BookOpen,ClipboardList,Package,Utensils} from "lucide-react";
import {type Stage} from "@/lib/demo";
export function PocketMoneyCard({received,currency}:{received:string;currency:string}){
 return <div className="rank-card pocket-money-card"><div className="flex items-center gap-3"><div className="rank-emblem"><Wallet size={27} strokeWidth={1.7}/></div><div><p className="text-xs text-parchment/80">Pocket money</p><p className="font-semibold text-gold">{currency} · demo</p></div></div><p className="mt-4 text-3xl font-bold tabular-nums">{received}</p><p className="mt-2 text-xs text-parchment/80">Received · recorded by your Quest Owner</p></div>
}
const categoryIcons:Record<string,typeof Compass>={Events:Flag,Retail:ShoppingBag,Creative:Palette,Technology:Code2,Education:BookOpen,Administration:ClipboardList,Logistics:Package,Hospitality:Utensils};
export function QuestIcon({category}:{category:string}){const Icon=categoryIcons[category]??BriefcaseBusiness;return <div className="quest-icon"><Icon size={24} strokeWidth={1.6}/></div>}
const steps=[["applied","Applied"],["accepted","Accepted"],["active","Confirmed"],["submitted","Submitted"],["completed","Agreed"]] as const;
export function QuestTrail({stage}:{stage:Stage}){
 const index=steps.findIndex(s=>s[0]===stage);
 if(index<0)return null;
 return <ol aria-label="Quest progress" className="quest-trail">{steps.map(([id,label],i)=><li className={i<index?"passed":i===index?"current":""} key={id} aria-current={i===index?"step":undefined}><span className="trail-node">{i<index||stage==="completed"&&i===index?<Check size={13}/>:i===index?<MapPin size={13}/>:<span/>}</span><span>{label}</span></li>)}</ol>
}
