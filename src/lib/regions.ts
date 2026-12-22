import type {Market} from "./markets";
export const regions:Record<Market,string[]> = {
 BN:["Brunei-Muara","Belait","Tutong","Temburong"],
 PK:["Balochistan","Khyber Pakhtunkhwa","Punjab","Sindh","Islamabad Capital Territory","Gilgit-Baltistan","Azad Jammu and Kashmir"],
 IN:"Andhra Pradesh|Arunachal Pradesh|Assam|Bihar|Chhattisgarh|Goa|Gujarat|Haryana|Himachal Pradesh|Jharkhand|Karnataka|Kerala|Madhya Pradesh|Maharashtra|Manipur|Meghalaya|Mizoram|Nagaland|Odisha|Punjab|Rajasthan|Sikkim|Tamil Nadu|Telangana|Tripura|Uttar Pradesh|Uttarakhand|West Bengal|Andaman and Nicobar Islands|Chandigarh|Dadra and Nagar Haveli and Daman and Diu|Delhi|Jammu and Kashmir|Ladakh|Lakshadweep|Puducherry".split("|"),
 BD:"Barishal|Chattogram|Dhaka|Khulna|Mymensingh|Rajshahi|Rangpur|Sylhet".split("|"),
 NP:"Koshi|Madhesh|Bagmati|Gandaki|Lumbini|Karnali|Sudurpashchim".split("|"),
 BT:"Bumthang|Chhukha|Dagana|Gasa|Haa|Lhuentse|Mongar|Paro|Pemagatshel|Punakha|Samdrup Jongkhar|Samtse|Sarpang|Thimphu|Trashigang|Trashi Yangtse|Trongsa|Tsirang|Wangdue Phodrang|Zhemgang".split("|"),
 AF:"Badakhshan|Badghis|Baghlan|Balkh|Bamyan|Daykundi|Farah|Faryab|Ghazni|Ghor|Helmand|Herat|Jowzjan|Kabul|Kandahar|Kapisa|Khost|Kunar|Kunduz|Laghman|Logar|Nangarhar|Nimruz|Nuristan|Paktika|Paktya|Panjshir|Parwan|Samangan|Sar-e Pol|Takhar|Uruzgan|Wardak|Zabul".split("|"),
 LK:"Central|Eastern|North Central|Northern|North Western|Sabaragamuwa|Southern|Uva|Western".split("|"),
 MV:"Alifu Alifu|Alifu Dhaalu|Baa|Dhaalu|Faafu|Gaafu Alifu|Gaafu Dhaalu|Gnaviyani|Haa Alifu|Haa Dhaalu|Kaafu|Laamu|Lhaviyani|Meemu|Noonu|Raa|Seenu|Shaviyani|Thaa|Vaavu|Malé".split("|")
};
export const skillTags=["Event Crew","F&B","Admin","Tutoring","Photography","Logistics","Tech Support","First Aid","Graphic Design","Translation","Hospitality","Warehouse"];
export const availabilityTags=["Weekdays","Weekends","Mornings","Afternoons","Evenings"];
export const coords:Record<Market,[number,number][]> = {BN:[[4.9,114.94],[4.8,114.65],[4.59,114.18],[4.7,115.07]],PK:[[24.86,67.01],[31.52,74.36],[33.69,73.05],[33.60,73.05],[34.01,71.58],[30.18,66.99]],IN:[[28.61,77.21],[19.08,72.88],[12.97,77.59],[17.39,78.49],[22.57,88.36]],BD:[[23.81,90.41],[22.36,91.80],[24.89,91.87],[24.37,88.60]],NP:[[27.72,85.32],[28.21,83.99],[26.45,87.27]],BT:[[27.47,89.64],[27.43,89.42],[27.59,89.87]],AF:[[34.53,69.17],[34.35,62.20],[36.71,67.10]],LK:[[6.93,79.85],[7.29,80.63],[6.03,80.22]],MV:[[4.17,73.51],[-.65,73.15],[-.30,73.43]]};

const cityRegions:Record<Market,string[]>={BN:["Brunei-Muara","Tutong","Belait","Temburong"],PK:["Sindh","Punjab","Islamabad Capital Territory","Punjab","Khyber Pakhtunkhwa","Balochistan"],IN:["Delhi","Maharashtra","Karnataka","Telangana","West Bengal"],BD:["Dhaka","Chattogram","Sylhet","Rajshahi"],NP:["Bagmati","Gandaki","Koshi"],BT:["Thimphu","Paro","Punakha"],AF:["Kabul","Herat","Balkh"],LK:["Western","Central","Southern"],MV:["Malé","Seenu","Gnaviyani"]};
export function cityRegion(m:Market,city:string){return cityRegions[m][coords[m].findIndex((_p,i)=>marketsForRegion[m][i]===city)]||""}
const marketsForRegion:Record<Market,string[]>={BN:["Brunei-Muara","Tutong","Belait","Temburong"],PK:["Karachi","Lahore","Islamabad","Rawalpindi","Peshawar","Quetta"],IN:["New Delhi","Mumbai","Bengaluru","Hyderabad","Kolkata"],BD:["Dhaka","Chattogram","Sylhet","Rajshahi"],NP:["Kathmandu","Pokhara","Biratnagar"],BT:["Thimphu","Paro","Punakha"],AF:["Kabul","Herat","Balkh"],LK:["Colombo","Kandy","Galle"],MV:["Malé","Addu","Fuvahmulah"]};
