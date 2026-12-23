"use client";
import {LegalLink} from "./legal-dialog";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {Compass,Flame,Map,Medal,UserRound,Settings,LogOut,LayoutDashboard,Plus,Users,Orbit} from "lucide-react";
import {useAction,Theme} from "./client";
export function Brand(){return <Link href="/" className="brand"><span className="bg-lime-400 text-slate-900 rounded-lg p-2"><Orbit size={23}/></span> Side Quest Lagi<span className="mono text-xs">®</span></Link>}
const q=[["Open Quests","/quester/open-quests",Compass],["Limited","/quester/limited-quests",Flame],["Map","/quester/map",Map],["Rewards","/quester/rewards",Medal],["My Profile","/quester/profile",UserRound],["Settings","/quester/settings",Settings]] as const;
const b=[["Dashboard","/boss/dashboard",LayoutDashboard],["Post Quest","/boss/post-quest",Plus],["Applicants","/boss/applicants",Users],["Profile","/boss/profile",UserRound],["Settings","/boss/settings",Settings]] as const;
export function Nav({role,theme,name}:{role:"QUESTER"|"BOSS";theme:string;name:string}){const path=usePathname();const a=useAction();return <><Theme mode={theme}/><nav className="nav" aria-label="Main navigation"><Brand/><div className="navlinks">{(role==="QUESTER"?q:b).map(([label,href,Icon])=><Link className={"navlink "+(path===href?"active":"")} href={href} key={href}><Icon size={16}/>{label}</Link>)}</div><span className={"pill "+(role==="BOSS"?"purple":"lime")} title={name}>{role==="QUESTER"?"Quester":"Boss"}</span><button className="icon-button" aria-label="Logout" title="Logout" onClick={()=>a.run({action:"logout"})} disabled={a.busy}><LogOut size={21}/></button></nav>{a.toast}</>}
export function Footer(){return <footer className="footer"><strong>Side Quest Lagi · Browser simulation</strong>{[["Terms","terms"],["Privacy","privacy"],["Safety","safety"],["Cookie settings","cookies"],["Contact","contact"]].map(([label,slug])=><LegalLink key={slug} slug={slug}>{label}</LegalLink>)}<span>Fictional listings · Local browser storage · No real transfers</span></footer>}
