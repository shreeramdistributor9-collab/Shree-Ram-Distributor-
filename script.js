const SITE={
 businessName:"YOUR BUSINESS NAME",
 phone:"+91 XXXXX XXXXX",
 whatsapp:"91XXXXXXXXXX",
 email:"your@email.com",
 address:"Your address, Shamli, Uttar Pradesh",
 mapsUrl:"https://maps.google.com/"
};

const fourW=[
 ["Exide AGMi","48 months","24 FOC + 24 Pro-rata","Car & SUV"],
 ["Exide EPIQ","77 months","42 FOC + 35 Pro-rata","Car & SUV"],
 ["Exide MATRIX","72 months","36 FOC + 36 Pro-rata","Car & SUV"],
 ["Exide MILEAGE","60 months","30 FOC + 30 Pro-rata","Car & SUV"],
 ["Exide EEZY","48 months","24 FOC + 24 Pro-rata","Car & SUV"],
 ["Exide DRIVE","36 months","18 FOC + 18 Pro-rata","Car, SUV, LCV, HCV"],
 ["Exide XPRESS","42 months","24 FOC + 18 Pro-rata","Car, SUV, LCV, SPV, HCV"],
 ["Exide JAI KISAN","42 months","24 FOC + 18 Pro-rata","Tractor"],
 ["Exide RIDE","24 months","12 FOC + 12 Pro-rata","Commercial vehicles"],
 ["Exide Conservo","24 months","FOC","Car & SUV"]
];

const twoW=[
 ["12XL2.5L-C","2.5 Ah"],["XLTZ4A","4 Ah"],["XLTZ5A","5 Ah"],["XLTZ6","5 Ah"],["12XL5L-B","5 Ah"],
 ["XLTZ7","6 Ah"],["12XL7B-B","7 Ah"],["XLTZ9","9 Ah"],["12XL9-B","9 Ah"],["XLTX14","12 Ah"],["12XL14L-A2","14 Ah"]
];

const threeW=[
 ["EKO32","32 Ah"],["EKO40L","35 Ah"],["EKO50L","50 Ah"],["EKO55L","55 Ah"],["EKO60L/R","60 Ah"]
];

const invRanges=[
 ["Exide EL Ultra","72 months*","54M FOC + 18M Pro-rata"],
 ["Exide Home InvaTubular","66 months*","48M FOC + 18M Pro-rata"],
 ["Exide Home InvaMaster","60 months*","36M FOC + 24M Pro-rata"],
 ["Exide Home InvaZen","48–60 months*","Depending on model"],
 ["Exide Home InvaMagic","48 months*","30M FOC + 18M Pro-rata"],
 ["PowerBox","18–36 months*","18M FOC + up to 18M extended"]
];

const invaTubular=[
 ["IT500","150 Ah","48+18","500 × 189 × 412","57.0 kg"],
 ["IT650","180 Ah","48+18","500 × 189 × 412","65.0 kg"],
 ["IT750","200 Ah","48+18","500 × 189 × 412","66.8 kg"],
 ["IT900","240 Ah","48+18","500 × 189 × 412","70.0 kg"],
 ["IT950","260 Ah","48+18","500 × 189 × 412","75.5 kg"]
];

const invaMaster=[
 ["IMST1000","Short Tubular","100 Ah","36+24","529 × 188 × 319"],
 ["IMST1500","Short Tubular","150 Ah","36+24","532 × 220 × 281"],
 ["IMTT1500","Tall Tubular","150 Ah","36+24","500 × 189 × 412"],
 ["IMTT1800","Tall Tubular","180 Ah","36+24","500 × 189 × 412"],
 ["IMTT2000","Tall Tubular","200 Ah","36+24","500 × 189 × 412"],
 ["IMTT2200","Tall Tubular","220 Ah","36+24","500 × 189 × 412"],
 ["IMTT2500","Tall Tubular","250 Ah","36+24","500 × 189 × 412"],
 ["IMTT3000","Tall Tubular","300 Ah","36+24","431 × 288 × 401"]
];

document.querySelectorAll("[data-business]").forEach(x=>x.textContent=SITE.businessName);
document.querySelectorAll("[data-phone]").forEach(x=>x.textContent=SITE.phone);
document.querySelectorAll("[data-email]").forEach(x=>x.textContent=SITE.email);
document.querySelectorAll("[data-address]").forEach(x=>x.textContent=SITE.address);
document.querySelectorAll("[data-map]").forEach(x=>x.href=SITE.mapsUrl);

const validWA=/^\d{10,15}$/.test(SITE.whatsapp);
function wa(msg){return validWA?`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`:"#"}
document.querySelectorAll("[data-wa]").forEach(a=>{
 a.href=wa(`Hello ${SITE.businessName}, I want to enquire about Exide batteries.`);
 if(!validWA)a.onclick=e=>{e.preventDefault();alert("Add your WhatsApp number in script.js first.");}
});

function enquire(product){
 if(!validWA){alert("Add your WhatsApp number in script.js first.");return}
 window.open(wa(`Hello ${SITE.businessName}, I want price and availability for ${product}. Please assist.`),"_blank","noopener");
}

document.getElementById("fourWTable").innerHTML=fourW.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><button class="enq-btn" onclick="enquire('${r[0]}')">Enquire →</button></td></tr>`).join("");
document.getElementById("twoWGrid").innerHTML=twoW.map(r=>`<div class="mini"><b>${r[0]}</b><span>${r[1]} • Xplore</span><button class="enq-btn" onclick="enquire('Exide Xplore ${r[0]}')">Price →</button></div>`).join("");
document.getElementById("threeWGrid").innerHTML=threeW.map(r=>`<div class="mini"><b>${r[0]}</b><span>${r[1]} • Exide EKO</span><button class="enq-btn" onclick="enquire('Exide EKO ${r[0]}')">Price →</button></div>`).join("");
document.getElementById("inverterRanges").innerHTML=invRanges.map(r=>`<div class="inv-card"><span>${r[1]}</span><h3>${r[0]}</h3><p>${r[2]}</p><button class="enq-btn" onclick="enquire('${r[0]}')">Check price & stock →</button></div>`).join("");
document.getElementById("invaTubularTable").innerHTML=invaTubular.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]} months</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join("");
document.getElementById("invaMasterTable").innerHTML=invaMaster.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]} months</td><td>${r[4]}</td></tr>`).join("");

document.getElementById("dealerForm").addEventListener("submit",e=>{
 e.preventDefault(); const f=new FormData(e.currentTarget);
 const msg=`Hello ${SITE.businessName},\nI have a dealer / bulk Exide battery enquiry.\n\nName: ${f.get("name")}\nBusiness: ${f.get("business")||"-"}\nCity: ${f.get("city")}\nPhone: ${f.get("phone")}\nRequirement: ${f.get("requirement")}\nDetails: ${f.get("details")||"-"}`;
 if(!validWA){alert("Add your WhatsApp number in script.js first.");return}
 window.open(wa(msg),"_blank","noopener");
});

document.getElementById("menuBtn").onclick=()=>document.getElementById("navLinks").classList.toggle("open");
window.enquire=enquire;
