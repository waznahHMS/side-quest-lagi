"use client";
import {useState,type FormEvent} from "react";
import type {Quest,WorkRecord} from "@/lib/demo";
export default function RecordForm({quest,record,onSubmit}:{quest:Quest;record?:WorkRecord;onSubmit:(tasks:string[],note:string)=>void}){
 const [tasks,setTasks]=useState<string[]>(record?.tasks||quest.tasks),[note,setNote]=useState(record?.note||"");
 function submit(e:FormEvent){e.preventDefault();if(tasks.length&&note.trim())onSubmit(tasks,note.trim());}
 return <form className="mt-4 w-full rounded-xl border border-pine/15 bg-parchment p-4" onSubmit={submit}><h4 className="font-bold">Document observed work</h4>{record?.correction&&<p className="mt-2 rounded bg-white p-2 text-sm text-pine">Correction requested: {record.correction}</p>}<p className="mt-2 text-xs">Select only tasks you observed the worker complete.</p>{quest.tasks.map(t=><label key={t} className="mt-2 flex items-center gap-2 text-sm"><input type="checkbox" checked={tasks.includes(t)} onChange={e=>setTasks(s=>e.target.checked?[...s,t]:s.filter(x=>x!==t))}/>{t}</label>)}<label className="mt-3 block text-sm">Specific observation<textarea required maxLength={500} value={note} onChange={e=>setNote(e.target.value)} className="field mt-1" placeholder="Prepared the stall, packed orders and checked receipts."/></label><button type="submit" disabled={!tasks.length||!note.trim()} className="btn mt-3">Send for Quester review</button></form>
}
