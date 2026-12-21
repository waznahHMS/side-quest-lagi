export type Role="quester"|"owner";
export type Account={id:string;handle:string;name:string;role:Role;salt?:string;digest?:string};
export const demoAccounts:Account[]=[{id:"demo-quester",handle:"quester",name:"Demo Quester",role:"quester"},{id:"demo-replacement",handle:"replacement",name:"Demo Replacement",role:"quester"},{id:"demo-booked",handle:"booked",name:"Demo Booked Worker",role:"quester"},{id:"demo-owner",handle:"owner",name:"Demo Quest Owner",role:"owner"}];
export async function digestPin(salt:string,pin:string){const buffer=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+":"+pin));return Array.from(new Uint8Array(buffer)).map(x=>x.toString(16).padStart(2,"0")).join("");}
export async function verifyPin(account:Account,pin:string){return account.salt&&account.digest?await digestPin(account.salt,pin)===account.digest:demoAccounts.some(a=>a.id===account.id)&&pin==="1234";}
