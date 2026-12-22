"use client";
import { useParams } from "next/navigation";
import {useDemo,visibleQuests,rewards} from "@/lib/demo-store";
import { Board } from "@/components/board";
import { Profile } from "@/components/profile";
import { Preferences } from "@/components/settings";
import { Rewards } from "@/components/rewards";
import { money,when } from "@/lib/constants";
export default function Page(){
 const {s,user:u}=useDemo(),{section}=useParams<{section:string}>();if(!s||!u||u.role!=="QUESTER")return null;
 if(["open-quests","limited-quests","map"].includes(section)){
 const quests=visibleQuests(s,section==="map"?undefined:section==="limited-quests"?"LIMITED_1DAY":"OPEN");
 const apps=s.apps.filter(a=>a.questerId===u.id);
 return <Board key={section} quests={quests} country={u.country} region={u.region} timezone={u.timezone} applied={apps.map(a=>a.questId)} mode={section==="map"?"map":section==="limited-quests"?"limited":"open"}/>;
 }
 if(section==="profile")return <Profile user={u}/>;
 if(section==="settings")return <Preferences user={u} payouts={rewards(s,u).payouts}/>;
 if(section==="rewards"){
 const data=rewards(s,u),apps=s.apps.filter(a=>a.questerId===u.id);
 return <><Rewards {...data} timezone={u.timezone} mainSkill={u.skills.find(s=>s.track==="MAIN")?.category||""}/><section className="panel stack"><h2>My applications</h2><div className="table-scroll"><table><thead><tr><th>Quest</th><th>Shift</th><th>Reward</th><th>Status</th></tr></thead><tbody>{apps.map(a=>{const q=s.quests.find(q=>q.id===a.questId);return q&&<tr key={a.id}><td>{q.title}</td><td>{when(q.startsAt,u.timezone)}</td><td>{money(q.reward,q.currency)}</td><td>{a.status}</td></tr>})}</tbody></table></div>{!apps.length&&<p>No applications yet.</p>}</section></>;
 }
 return <div className="panel">This quester page does not exist.</div>
}
