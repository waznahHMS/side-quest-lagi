export const categories=["Event Crew","F&B","Admin","Tutoring","Photography","Logistics","Tech Support","First Aid","Graphic Design","Translation","Hospitality","Warehouse","Animal Care"] as const;
export const schedule=["weekdays","weekends","mornings","afternoons","evenings"] as const;
export const crews=["MIXED","ALL_MALE","ALL_FEMALE"] as const;
export const crewLabel={MIXED:"Mixed crew",ALL_MALE:"All-male crew",ALL_FEMALE:"All-female crew"};
export const money=(n:number,c:string)=>new Intl.NumberFormat("en",{style:"currency",currency:c,currencyDisplay:"code"}).format(n/100);
export const when=(d:string|Date,tz:string)=>new Intl.DateTimeFormat("en",{dateStyle:"medium",timeStyle:"short",timeZone:tz}).format(new Date(d));
