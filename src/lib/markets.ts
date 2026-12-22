export const markets = {
 BN:{name:"Brunei",currency:"BND",locale:"en-BN",timezone:"Asia/Brunei",locations:["Brunei-Muara","Tutong","Belait","Temburong","Remote"],rates:[40,65,48]},
 PK:{name:"Pakistan",currency:"PKR",locale:"en-PK",timezone:"Asia/Karachi",locations:["Karachi","Lahore","Islamabad","Rawalpindi","Peshawar","Quetta","Remote"],rates:[3000,4500,2400]},
 BD:{name:"Bangladesh",currency:"BDT",locale:"en-BD",timezone:"Asia/Dhaka",locations:["Dhaka","Chattogram","Sylhet","Rajshahi","Remote"],rates:[1200,2200,1000]},
 NP:{name:"Nepal",currency:"NPR",locale:"en-NP",timezone:"Asia/Kathmandu",locations:["Kathmandu","Pokhara","Biratnagar","Remote"],rates:[1500,2200,1200]},
 BT:{name:"Bhutan",currency:"BTN",locale:"en-BT",timezone:"Asia/Thimphu",locations:["Thimphu","Paro","Punakha","Remote"],rates:[1000,1600,800]},
 AF:{name:"Afghanistan",currency:"AFN",locale:"fa-AF",timezone:"Asia/Kabul",locations:["Kabul","Herat","Balkh","Remote"],rates:[500,800,400]},
 LK:{name:"Sri Lanka",currency:"LKR",locale:"en-LK",timezone:"Asia/Colombo",locations:["Colombo","Kandy","Galle","Remote"],rates:[2500,3800,2000]},
 MV:{name:"Maldives",currency:"MVR",locale:"en-MV",timezone:"Indian/Maldives",locations:["Malé","Addu","Fuvahmulah","Remote"],rates:[300,500,250]},
 IN:{name:"India",currency:"INR",locale:"en-IN",timezone:"Asia/Kolkata",locations:["New Delhi","Mumbai","Bengaluru","Hyderabad","Kolkata","Remote"],rates:[1000,1800,900]}
} as const;
export type Market = keyof typeof markets;
export function money(m:Market,amount:number) {return new Intl.NumberFormat(markets[m].locale,{style:"currency",currency:markets[m].currency,currencyDisplay:"code",maximumFractionDigits:2}).format(amount);}
export function localDate(m:Market,iso:string){if(!iso)return "Flexible";return new Intl.DateTimeFormat(markets[m].locale,{dateStyle:"medium",timeStyle:"short",timeZone:markets[m].timezone}).format(new Date(iso));}
export function localToIso(m:Market,value:string){const offsets={BN:"+08:00",PK:"+05:00",BD:"+06:00",IN:"+05:30",NP:"+05:45",BT:"+06:00",AF:"+04:30",LK:"+05:30",MV:"+05:00"};return value?new Date(value+offsets[m]).toISOString():"";}
