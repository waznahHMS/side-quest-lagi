"use client";
import {useEffect,type ReactNode} from "react";
import {useRouter} from "next/navigation";
import {useDemo} from "@/lib/demo-store";
import {home} from "@/lib/session";
import {Nav} from "./nav";
import {AuthForm} from "./auth-form";
export function Gate({role,children}:{role:"QUESTER"|"BOSS";children:ReactNode}){const {s,user,error}=useDemo(),r=useRouter();useEffect(()=>{if(!s)return;if(!user)r.replace("/login");else if(user.role!==role)r.replace(home(user.role))},[s,user,role,r]);if(error)return <main className="auth panel">{error}</main>;if(!s||!user||user.role!==role)return <main className="auth panel">Opening your quest board…</main>;return <><Nav role={role} theme={user.theme} name={user.name}/><main className="shell">{children}</main></>}
export function Entry({signup=false}:{signup?:boolean}){const {s,user,error}=useDemo(),r=useRouter();useEffect(()=>{if(s&&user)r.replace(home(user.role))},[s,user,r]);if(error)return <main className="auth panel">{error}</main>;if(!s||user)return <main className="auth panel">Opening Side Quest Lagi…</main>;return <AuthForm signup={signup}/>}
