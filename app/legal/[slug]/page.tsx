import Link from "next/link";
import {notFound} from "next/navigation";

import {Brand} from "@/components/nav";
import {legal} from "@/lib/legal";
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!Object.hasOwn(legal,slug))notFound();const p=legal[slug];return <main className="shell stack max-w-3xl"><Brand/><section className="panel stack"><h1>{p.title}</h1><p className="eyebrow">Demo policy · Version 1.0</p>{p.body.map((s,i)=><p key={i}>{s}</p>)}<Link href="/" className="btn w-fit">Back to application</Link>{slug==="cookies"&&<p>Open your role dashboard settings to manage consent.</p>}</section></main>}
