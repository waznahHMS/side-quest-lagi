"use client";
import {useEffect,useId,useRef,useState,type ReactNode} from "react";
import {createPortal} from "react-dom";
import {X,FileText} from "lucide-react";
import {legal} from "@/lib/legal";

export function LegalLink({slug,children,className="legal-link"}:{slug:string;children:ReactNode;className?:string}){
 const [open,setOpen]=useState(false);
 const trigger=useRef<HTMLButtonElement>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const heading=useId();
 const policy=legal[slug];
 useEffect(()=>{
  if(!open)return;
  const node=dialog.current;
  if(!node)return;
  node.showModal();
  return()=>{if(node.open)node.close();trigger.current?.focus({preventScroll:true})};
 },[open]);
 if(!policy)return null;
 const close=()=>setOpen(false);
 return <>
  <button ref={trigger} type="button" className={className} aria-haspopup="dialog" aria-expanded={open} onClick={e=>{e.preventDefault();e.stopPropagation();setOpen(true)}}>{children}</button>
  {open&&createPortal(
   <dialog ref={dialog} className="legal-dialog" aria-labelledby={heading}
    onCancel={e=>{e.preventDefault();e.stopPropagation();close()}}
    onKeyDown={e=>{if(e.key==="Escape")e.stopPropagation()}}
    onClick={e=>{e.stopPropagation();if(e.target===e.currentTarget)close()}}>
    <section className="legal-content panel stack">
     <div className="flex items-start justify-between gap-4">
      <div><div className="eyebrow flex items-center gap-2 mb-2"><FileText size={15}/> Demo policy · Version 1.0</div><h2 id={heading}>{policy.title}</h2></div>
      <button type="button" className="icon-button" aria-label="Close policy" onClick={close}><X/></button>
     </div>
     {policy.body.map((paragraph,i)=><p key={i}>{paragraph}</p>)}
     {slug==="cookies"&&<p>Open your role dashboard settings to manage consent.</p>}
     <button type="button" className="btn primary w-fit" onClick={close}>Close & return</button>
    </section>
   </dialog>,document.body)}
 </>;
}
