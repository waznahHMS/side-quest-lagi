export const genderOptions=["Prefer not to say","Woman","Man","Non-binary","Self-described"] as const;
export const ageRanges=["Prefer not to say","18–24","25–34","35–44","45–54","55–64","65+"] as const;
export const contactMethods=["WhatsApp","Email","Call","SMS"] as const;
export const emptyQuesterDetails={
 preferredName:"",usePreferredName:false,gender:"Prefer not to say" as typeof genderOptions[number],ageRange:"Prefer not to say" as typeof ageRanges[number],contactEmail:"",contactPhone:"",contactMethod:"Email" as typeof contactMethods[number],emergencyName:"",emergencyRelationship:"",emergencyPhone:"",deletionScheduledAt:null as string|null
};
export const demoQuesterDetails={...emptyQuesterDetails,preferredName:"Quest",usePreferredName:true,ageRange:"18–24" as const,contactEmail:"quester@example.invalid",contactPhone:"+000 000 0001",contactMethod:"WhatsApp" as const,emergencyName:"Demo Emergency Contact",emergencyRelationship:"Family",emergencyPhone:"+000 000 0002"};
export const gracePeriodMs=30*24*60*60*1000;
