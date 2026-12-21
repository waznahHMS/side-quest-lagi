"use client";
import {useState} from "react";
import {Route} from "lucide-react";
import {scenarios,type ScenarioId} from "@/lib/scenarios";
import {demoAccounts} from "@/lib/auth";
const roles=demoAccounts.map(a=>({id:a.id,name:a.role==="owner"?"Quest Owner":a.name.replace("Demo ","")}));
export default function DemoGuide({onScenario,onSwitch,active,compact=false}:{onScenario:(id:ScenarioId)=>void;onSwitch?:(id:string)=>void;active?:string;compact?:boolean}){
 const [selected,setSelected]=useState<ScenarioId>("discover");
 const s=scenarios.find(x=>x.id===selected)!;
 return <details className="demo-guide panel mb-5" open={compact?true:undefined}><summary className="cursor-pointer font-display text-lg font-bold"><Route size={18} className="inline mr-2 text-guild"/>Guided demo lab <span className="ml-1 text-xs font-normal text-slate">10 scenarios</span></summary><p className="mt-2 text-sm text-slate">Jump to a fictional starting point, or switch roles to continue the same workflow. Loading a scenario resets the built-in listings in this market.</p><div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end"><label className="block text-sm font-medium">Scenario<select className="field mt-1" value={selected} onChange={e=>setSelected(e.target.value as ScenarioId)}>{scenarios.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label><button type="button" className="btn" onClick={()=>onScenario(selected)}>Load scenario</button></div><p className="mt-3 rounded-xl bg-parchment p-3 text-sm"><strong>Try this:</strong> {s.hint}</p>{onSwitch&&<div className="mt-4"><p className="mb-2 text-xs font-bold">SWITCH DEMO ROLE · KEEP CURRENT PROGRESS</p><div className="flex flex-wrap gap-2">{roles.map(r=><button type="button" className={active===r.id?"btn":"secondary"} aria-pressed={active===r.id} key={r.id} onClick={()=>onSwitch(r.id)}>{r.name}</button>)}</div></div>}</details>;
}
