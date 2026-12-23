"use client";
import {useEffect,useState,type ReactNode} from "react";
import {act} from "@/lib/demo-store";
import {ZodError} from "zod";
import {useRouter} from "next/navigation";
import {X,CheckCircle2,AlertCircle} from "lucide-react";
export type Payload=Record<string,unknown>;
export function useAction(){
 const router=useRouter();const [busy,setBusy]=useState(false);const [notice,setNotice]=useState<{message:string;error:boolean}|null>(null);
 useEffect(()=>{if(!notice)return;const t=setTimeout(()=>setNotice(null),4500);return()=>clearTimeout(t)},[notice]);
 async function run(data:Payload){
 if(busy)return false;setBusy(true);
 try{const r=await act(data);
 setNotice({message:r.message,error:false});
 if(r.data){const blob=new Blob([JSON.stringify(r.data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="side-quest-lagi-data.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 if(r.redirect){router.push(r.redirect)}return true;
 }catch(e){setNotice({message:e instanceof ZodError?e.issues[0]?.message??"Please check your information.":e instanceof Error?e.message:"Request failed",error:true});return false}finally{setBusy(false)}
 }
 return {run,busy,toast:notice&&<div role="status" className="toast">{notice.error?<AlertCircle size={21}/>:<CheckCircle2 size={21}/>}<span>{notice.message}</span><button type="button" aria-label="Dismiss" onClick={()=>setNotice(null)}><X size={18}/></button></div>};
}
export function Modal({title,children,close,drawer=false}:{title:string;children:ReactNode;close:()=>void;drawer?:boolean}){
 useEffect(()=>{const prev=document.body.style.overflow;document.body.style.overflow="hidden";function key(e:KeyboardEvent){if(e.key==="Escape"&&!document.querySelector("dialog[open]"))close()}window.addEventListener("keydown",key);return()=>{document.body.style.overflow=prev;window.removeEventListener("keydown",key)}},[close]);
 return <div className={"overlay "+(drawer?"drawer":"")} onClick={close}><section role="dialog" aria-modal="true" aria-label={title} className="panel modal" onClick={e=>e.stopPropagation()}><div className="flex justify-between items-start gap-4"><h2>{title}</h2><button className="icon-button" onClick={close} aria-label="Close"><X/></button></div>{children}</section></div>
}
export function Theme({mode}:{mode:string}){
 useEffect(()=>{const media=matchMedia("(prefers-color-scheme: dark)");const apply=()=>document.documentElement.classList.toggle("dark",mode==="dark"||(mode==="system"&&media.matches));apply();media.addEventListener("change",apply);return()=>media.removeEventListener("change",apply)},[mode]);return null;
}
export function Countdown({expires}:{expires:string}){
 const [seconds,setSeconds]=useState<number|null>(null);
 useEffect(()=>{const tick=()=>setSeconds(Math.max(0,Math.floor((new Date(expires).getTime()-Date.now())/1000)));tick();const t=setInterval(tick,1000);return()=>clearInterval(t)},[expires]);
 const pad=(n:number)=>String(n).padStart(2,"0");
 return <span className="mono">{seconds===null?"--:--:--":seconds===0?"Expired":pad(Math.floor(seconds/3600))+":"+pad(Math.floor(seconds%3600/60))+":"+pad(seconds%60)}</span>
}
