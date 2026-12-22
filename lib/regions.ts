// First-level administrative choices; coordinates are approximate administrative-seat or island centers, not boundaries.
export type Region={name:string;center:[number,number]};
export type Market={name:string;flag:string;currency:string;timezone:string;zoom:number;regions:Region[]};
export const markets:Record<string,Market> = {
  "IN": {
    "name": "India",
    "flag": "🇮🇳",
    "currency": "INR",
    "timezone": "Asia/Kolkata",
    "zoom": 5,
    "regions": [
      {
        "name": "Andhra Pradesh",
        "center": [
          16.51,
          80.52
        ]
      },
      {
        "name": "Arunachal Pradesh",
        "center": [
          27.1,
          93.62
        ]
      },
      {
        "name": "Assam",
        "center": [
          26.14,
          91.74
        ]
      },
      {
        "name": "Bihar",
        "center": [
          25.61,
          85.14
        ]
      },
      {
        "name": "Chhattisgarh",
        "center": [
          21.25,
          81.63
        ]
      },
      {
        "name": "Goa",
        "center": [
          15.49,
          73.83
        ]
      },
      {
        "name": "Gujarat",
        "center": [
          23.22,
          72.64
        ]
      },
      {
        "name": "Haryana",
        "center": [
          30.73,
          76.78
        ]
      },
      {
        "name": "Himachal Pradesh",
        "center": [
          31.1,
          77.17
        ]
      },
      {
        "name": "Jharkhand",
        "center": [
          23.34,
          85.31
        ]
      },
      {
        "name": "Karnataka",
        "center": [
          12.97,
          77.59
        ]
      },
      {
        "name": "Kerala",
        "center": [
          8.52,
          76.94
        ]
      },
      {
        "name": "Madhya Pradesh",
        "center": [
          23.26,
          77.41
        ]
      },
      {
        "name": "Maharashtra",
        "center": [
          19.08,
          72.88
        ]
      },
      {
        "name": "Manipur",
        "center": [
          24.82,
          93.94
        ]
      },
      {
        "name": "Meghalaya",
        "center": [
          25.57,
          91.88
        ]
      },
      {
        "name": "Mizoram",
        "center": [
          23.73,
          92.72
        ]
      },
      {
        "name": "Nagaland",
        "center": [
          25.67,
          94.11
        ]
      },
      {
        "name": "Odisha",
        "center": [
          20.3,
          85.82
        ]
      },
      {
        "name": "Punjab",
        "center": [
          30.73,
          76.78
        ]
      },
      {
        "name": "Rajasthan",
        "center": [
          26.91,
          75.79
        ]
      },
      {
        "name": "Sikkim",
        "center": [
          27.34,
          88.61
        ]
      },
      {
        "name": "Tamil Nadu",
        "center": [
          13.08,
          80.27
        ]
      },
      {
        "name": "Telangana",
        "center": [
          17.39,
          78.49
        ]
      },
      {
        "name": "Tripura",
        "center": [
          23.83,
          91.28
        ]
      },
      {
        "name": "Uttar Pradesh",
        "center": [
          26.85,
          80.95
        ]
      },
      {
        "name": "Uttarakhand",
        "center": [
          30.32,
          78.03
        ]
      },
      {
        "name": "West Bengal",
        "center": [
          22.57,
          88.36
        ]
      },
      {
        "name": "Andaman and Nicobar Islands",
        "center": [
          11.62,
          92.73
        ]
      },
      {
        "name": "Chandigarh",
        "center": [
          30.73,
          76.78
        ]
      },
      {
        "name": "Dadra and Nagar Haveli and Daman and Diu",
        "center": [
          20.41,
          72.83
        ]
      },
      {
        "name": "Delhi",
        "center": [
          28.61,
          77.21
        ]
      },
      {
        "name": "Jammu and Kashmir",
        "center": [
          34.08,
          74.79
        ]
      },
      {
        "name": "Ladakh",
        "center": [
          34.15,
          77.58
        ]
      },
      {
        "name": "Lakshadweep",
        "center": [
          10.57,
          72.64
        ]
      },
      {
        "name": "Puducherry",
        "center": [
          11.94,
          79.81
        ]
      }
    ]
  },
  "BD": {
    "name": "Bangladesh",
    "flag": "🇧🇩",
    "currency": "BDT",
    "timezone": "Asia/Dhaka",
    "zoom": 7,
    "regions": [
      {
        "name": "Barishal",
        "center": [
          22.7,
          90.37
        ]
      },
      {
        "name": "Chattogram",
        "center": [
          22.36,
          91.78
        ]
      },
      {
        "name": "Dhaka",
        "center": [
          23.81,
          90.41
        ]
      },
      {
        "name": "Khulna",
        "center": [
          22.82,
          89.55
        ]
      },
      {
        "name": "Mymensingh",
        "center": [
          24.75,
          90.4
        ]
      },
      {
        "name": "Rajshahi",
        "center": [
          24.37,
          88.6
        ]
      },
      {
        "name": "Rangpur",
        "center": [
          25.74,
          89.25
        ]
      },
      {
        "name": "Sylhet",
        "center": [
          24.89,
          91.87
        ]
      }
    ]
  },
  "NP": {
    "name": "Nepal",
    "flag": "🇳🇵",
    "currency": "NPR",
    "timezone": "Asia/Kathmandu",
    "zoom": 7,
    "regions": [
      {
        "name": "Koshi",
        "center": [
          26.45,
          87.27
        ]
      },
      {
        "name": "Madhesh",
        "center": [
          26.73,
          85.92
        ]
      },
      {
        "name": "Bagmati",
        "center": [
          27.72,
          85.32
        ]
      },
      {
        "name": "Gandaki",
        "center": [
          28.21,
          83.99
        ]
      },
      {
        "name": "Lumbini",
        "center": [
          27.69,
          83.43
        ]
      },
      {
        "name": "Karnali",
        "center": [
          28.6,
          81.63
        ]
      },
      {
        "name": "Sudurpashchim",
        "center": [
          28.68,
          80.6
        ]
      }
    ]
  },
  "BT": {
    "name": "Bhutan",
    "flag": "🇧🇹",
    "currency": "BTN",
    "timezone": "Asia/Thimphu",
    "zoom": 8,
    "regions": [
      {
        "name": "Bumthang",
        "center": [
          27.55,
          90.75
        ]
      },
      {
        "name": "Chhukha",
        "center": [
          27.03,
          89.86
        ]
      },
      {
        "name": "Dagana",
        "center": [
          27.1,
          89.88
        ]
      },
      {
        "name": "Gasa",
        "center": [
          27.9,
          89.73
        ]
      },
      {
        "name": "Haa",
        "center": [
          27.39,
          89.28
        ]
      },
      {
        "name": "Lhuentse",
        "center": [
          27.67,
          91.18
        ]
      },
      {
        "name": "Mongar",
        "center": [
          27.27,
          91.24
        ]
      },
      {
        "name": "Paro",
        "center": [
          27.43,
          89.42
        ]
      },
      {
        "name": "Pemagatshel",
        "center": [
          27.02,
          91.4
        ]
      },
      {
        "name": "Punakha",
        "center": [
          27.59,
          89.87
        ]
      },
      {
        "name": "Samdrup Jongkhar",
        "center": [
          26.8,
          91.51
        ]
      },
      {
        "name": "Samtse",
        "center": [
          27.03,
          89.08
        ]
      },
      {
        "name": "Sarpang",
        "center": [
          26.86,
          90.27
        ]
      },
      {
        "name": "Thimphu",
        "center": [
          27.47,
          89.64
        ]
      },
      {
        "name": "Trashigang",
        "center": [
          27.33,
          91.55
        ]
      },
      {
        "name": "Trashi Yangtse",
        "center": [
          27.61,
          91.5
        ]
      },
      {
        "name": "Trongsa",
        "center": [
          27.5,
          90.5
        ]
      },
      {
        "name": "Tsirang",
        "center": [
          27.02,
          90.12
        ]
      },
      {
        "name": "Wangdue Phodrang",
        "center": [
          27.49,
          89.9
        ]
      },
      {
        "name": "Zhemgang",
        "center": [
          27.22,
          90.66
        ]
      }
    ]
  },
  "AF": {
    "name": "Afghanistan",
    "flag": "🇦🇫",
    "currency": "AFN",
    "timezone": "Asia/Kabul",
    "zoom": 6,
    "regions": [
      {
        "name": "Badakhshan",
        "center": [
          37.12,
          70.58
        ]
      },
      {
        "name": "Badghis",
        "center": [
          34.99,
          63.13
        ]
      },
      {
        "name": "Baghlan",
        "center": [
          35.94,
          68.71
        ]
      },
      {
        "name": "Balkh",
        "center": [
          36.71,
          67.11
        ]
      },
      {
        "name": "Bamyan",
        "center": [
          34.82,
          67.83
        ]
      },
      {
        "name": "Daykundi",
        "center": [
          33.72,
          66.13
        ]
      },
      {
        "name": "Farah",
        "center": [
          32.37,
          62.12
        ]
      },
      {
        "name": "Faryab",
        "center": [
          35.92,
          64.77
        ]
      },
      {
        "name": "Ghazni",
        "center": [
          33.55,
          68.42
        ]
      },
      {
        "name": "Ghor",
        "center": [
          34.52,
          65.25
        ]
      },
      {
        "name": "Helmand",
        "center": [
          31.58,
          64.36
        ]
      },
      {
        "name": "Herat",
        "center": [
          34.35,
          62.2
        ]
      },
      {
        "name": "Jowzjan",
        "center": [
          36.66,
          65.75
        ]
      },
      {
        "name": "Kabul",
        "center": [
          34.56,
          69.21
        ]
      },
      {
        "name": "Kandahar",
        "center": [
          31.63,
          65.71
        ]
      },
      {
        "name": "Kapisa",
        "center": [
          35.01,
          69.32
        ]
      },
      {
        "name": "Khost",
        "center": [
          33.34,
          69.92
        ]
      },
      {
        "name": "Kunar",
        "center": [
          34.87,
          71.15
        ]
      },
      {
        "name": "Kunduz",
        "center": [
          36.73,
          68.86
        ]
      },
      {
        "name": "Laghman",
        "center": [
          34.66,
          70.19
        ]
      },
      {
        "name": "Logar",
        "center": [
          33.99,
          69.02
        ]
      },
      {
        "name": "Nangarhar",
        "center": [
          34.43,
          70.45
        ]
      },
      {
        "name": "Nimruz",
        "center": [
          30.96,
          61.86
        ]
      },
      {
        "name": "Nuristan",
        "center": [
          35.42,
          70.92
        ]
      },
      {
        "name": "Paktika",
        "center": [
          33.13,
          68.4
        ]
      },
      {
        "name": "Paktya",
        "center": [
          33.6,
          69.22
        ]
      },
      {
        "name": "Panjshir",
        "center": [
          35.31,
          69.5
        ]
      },
      {
        "name": "Parwan",
        "center": [
          35.01,
          69.17
        ]
      },
      {
        "name": "Samangan",
        "center": [
          36.26,
          68.02
        ]
      },
      {
        "name": "Sar-e Pol",
        "center": [
          36.22,
          65.93
        ]
      },
      {
        "name": "Takhar",
        "center": [
          36.74,
          69.53
        ]
      },
      {
        "name": "Uruzgan",
        "center": [
          32.63,
          65.86
        ]
      },
      {
        "name": "Wardak",
        "center": [
          34.39,
          68.87
        ]
      },
      {
        "name": "Zabul",
        "center": [
          32.11,
          66.91
        ]
      }
    ]
  },
  "LK": {
    "name": "Sri Lanka",
    "flag": "🇱🇰",
    "currency": "LKR",
    "timezone": "Asia/Colombo",
    "zoom": 7,
    "regions": [
      {
        "name": "Central",
        "center": [
          7.29,
          80.63
        ]
      },
      {
        "name": "Eastern",
        "center": [
          7.73,
          81.69
        ]
      },
      {
        "name": "North Central",
        "center": [
          8.31,
          80.4
        ]
      },
      {
        "name": "Northern",
        "center": [
          9.66,
          80.02
        ]
      },
      {
        "name": "North Western",
        "center": [
          7.48,
          80.36
        ]
      },
      {
        "name": "Sabaragamuwa",
        "center": [
          6.68,
          80.4
        ]
      },
      {
        "name": "Southern",
        "center": [
          6.03,
          80.22
        ]
      },
      {
        "name": "Uva",
        "center": [
          6.99,
          81.06
        ]
      },
      {
        "name": "Western",
        "center": [
          6.93,
          79.86
        ]
      }
    ]
  },
  "MV": {
    "name": "Maldives",
    "flag": "🇲🇻",
    "currency": "MVR",
    "timezone": "Indian/Maldives",
    "zoom": 6,
    "regions": [
      {
        "name": "Alifu Alifu",
        "center": [
          4.27,
          72.96
        ]
      },
      {
        "name": "Alifu Dhaalu",
        "center": [
          3.65,
          72.81
        ]
      },
      {
        "name": "Baa",
        "center": [
          5.1,
          73.07
        ]
      },
      {
        "name": "Dhaalu",
        "center": [
          2.67,
          72.89
        ]
      },
      {
        "name": "Faafu",
        "center": [
          3.06,
          72.96
        ]
      },
      {
        "name": "Gaafu Alifu",
        "center": [
          0.76,
          73.43
        ]
      },
      {
        "name": "Gaafu Dhaalu",
        "center": [
          0.53,
          72.99
        ]
      },
      {
        "name": "Gnaviyani",
        "center": [
          -0.29,
          73.43
        ]
      },
      {
        "name": "Haa Alifu",
        "center": [
          6.84,
          73.08
        ]
      },
      {
        "name": "Haa Dhaalu",
        "center": [
          6.62,
          73.07
        ]
      },
      {
        "name": "Kaafu",
        "center": [
          4.48,
          73.52
        ]
      },
      {
        "name": "Laamu",
        "center": [
          1.82,
          73.41
        ]
      },
      {
        "name": "Lhaviyani",
        "center": [
          5.4,
          73.47
        ]
      },
      {
        "name": "Meemu",
        "center": [
          2.92,
          73.55
        ]
      },
      {
        "name": "Noonu",
        "center": [
          5.83,
          73.33
        ]
      },
      {
        "name": "Raa",
        "center": [
          5.67,
          72.93
        ]
      },
      {
        "name": "Seenu",
        "center": [
          -0.69,
          73.15
        ]
      },
      {
        "name": "Shaviyani",
        "center": [
          6.12,
          73.25
        ]
      },
      {
        "name": "Thaa",
        "center": [
          2.31,
          73.35
        ]
      },
      {
        "name": "Vaavu",
        "center": [
          3.5,
          73.43
        ]
      },
      {
        "name": "Malé",
        "center": [
          4.18,
          73.51
        ]
      }
    ]
  },
  "BN": {
    "name": "Brunei",
    "flag": "🇧🇳",
    "currency": "BND",
    "timezone": "Asia/Brunei",
    "zoom": 9,
    "regions": [
      {
        "name": "Brunei-Muara",
        "center": [
          4.9,
          114.94
        ]
      },
      {
        "name": "Belait",
        "center": [
          4.58,
          114.19
        ]
      },
      {
        "name": "Tutong",
        "center": [
          4.8,
          114.65
        ]
      },
      {
        "name": "Temburong",
        "center": [
          4.71,
          115.07
        ]
      }
    ]
  },
  "PK": {
    "name": "Pakistan",
    "flag": "🇵🇰",
    "currency": "PKR",
    "timezone": "Asia/Karachi",
    "zoom": 5,
    "regions": [
      {
        "name": "Balochistan",
        "center": [
          30.18,
          66.99
        ]
      },
      {
        "name": "Khyber Pakhtunkhwa",
        "center": [
          34.02,
          71.58
        ]
      },
      {
        "name": "Punjab",
        "center": [
          31.52,
          74.36
        ]
      },
      {
        "name": "Sindh",
        "center": [
          24.86,
          67.01
        ]
      },
      {
        "name": "Islamabad Capital Territory",
        "center": [
          33.69,
          73.05
        ]
      },
      {
        "name": "Gilgit-Baltistan",
        "center": [
          35.92,
          74.31
        ]
      },
      {
        "name": "Azad Jammu and Kashmir",
        "center": [
          34.37,
          73.47
        ]
      }
    ]
  }
};
export const getMarket=(country:string)=>Object.hasOwn(markets,country)?markets[country]:undefined;
export const getRegion=(country:string,region:string)=>getMarket(country)?.regions.find(r=>r.name===region);
