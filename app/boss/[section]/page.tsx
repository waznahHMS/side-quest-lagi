"use client";
import {useParams} from "next/navigation";
import {useDemo,bossQuests,bossApps,bossPayouts} from "@/lib/demo-store";
import {BossDashboard,PostQuest,Applicants} from "@/components/boss";
import {Profile} from "@/components/profile";
import {Preferences} from "@/components/settings";
export default function Page(){
 const {s,user:u}=useDemo(),{section}=useParams<{section:string}>();if(!s||!u||u.role!=="BOSS")return null;
 if(section==="dashboard")return <BossDashboard quests={bossQuests(s,u)} applications={bossApps(s,u)} payouts={bossPayouts(s,u)}/>;
 if(section==="post-quest")return <PostQuest country={u.country} region={u.region}/>;
 if(section==="applicants")return <Applicants applications={bossApps(s,u)}/>;
 if(section==="profile")return <Profile user={u}/>;
 if(section==="settings")return <Preferences user={u} payouts={bossPayouts(s,u)}/>;
 return <div className="panel">This Boss page does not exist.</div>;
}
