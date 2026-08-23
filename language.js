const translations = {

en:{
home:"Home",
skills:"Skills",
about:"About",
publications:"Publications",
experience:"Experience",
achievements:"Achievements",
gallery:"Gallery",
assistant:"AI Assistant",
contact:"Contact",
download:"Download CV",
name:"Rajesh Kumar, Ph.D, SMIEEE",
role:"AI/ML Engineer & Researcher",
publicationsCount:"📄 Publications 25+",
intro:"Specializing in computer vision, deep learning, and AI-driven engineering solutions. PhD in Computer Science (University of Palermo); currently building and researching applied AI/ML systems at the Image and Vision Lab, DISCO, University of Milano-Bicocca.",
viewPublications:"View Publications"
},


it:{
home:"Casa",
skills:"Competenze",
about:"Informazioni",
publications:"Pubblicazioni",
experience:"Esperienza",
achievements:"Risultati",
gallery:"Galleria",
assistant:"Assistente AI",
contact:"Contatti",
download:"Scarica CV",
name:"Rajesh Kumar, Ph.D, SMIEEE",
role:"Ingegnere AI e Ricercatore",
publicationsCount:"📄 Pubblicazioni 25+",
intro:"Specializzato in computer vision, deep learning e soluzioni ingegneristiche basate sull'intelligenza artificiale. Dottorato in Informatica presso l'Università di Palermo.",
viewPublications:"Visualizza Pubblicazioni"
},


de:{
home:"Startseite",
skills:"Fähigkeiten",
about:"Über mich",
publications:"Publikationen",
experience:"Erfahrung",
achievements:"Erfolge",
gallery:"Galerie",
assistant:"KI-Assistent",
contact:"Kontakt",
download:"Lebenslauf herunterladen",
name:"Rajesh Kumar, Ph.D, SMIEEE",
role:"KI-Ingenieur und Forscher",
publicationsCount:"📄 25+ Publikationen",
intro:"Spezialist für Computer Vision, Deep Learning und KI-basierte technische Lösungen.",
viewPublications:"Publikationen ansehen"
},


ur:{
home:"ہوم",
skills:"مہارتیں",
about:"میرے بارے میں",
publications:"اشاعتیں",
experience:"تجربہ",
achievements:"کامیابیاں",
gallery:"گیلری",
assistant:"اے آئی معاون",
contact:"رابطہ",
download:"سی وی ڈاؤن لوڈ کریں",
name:"راجیش کمار، پی ایچ ڈی، SMIEEE",
role:"اے آئی / ایم ایل انجینئر اور محقق",
publicationsCount:"📄 25 سے زیادہ اشاعتیں",
intro:"کمپیوٹر وژن، ڈیپ لرننگ اور مصنوعی ذہانت پر مبنی انجینئرنگ حل میں مہارت۔ کمپیوٹر سائنس میں پی ایچ ڈی۔",
viewPublications:"اشاعتیں دیکھیں"
},


hi:{
home:"होम",
skills:"कौशल",
about:"मेरे बारे में",
publications:"प्रकाशन",
experience:"अनुभव",
achievements:"उपलब्धियां",
gallery:"गैलरी",
assistant:"एआई सहायक",
contact:"संपर्क",
download:"सीवी डाउनलोड करें",
name:"राजेश कुमार, पीएचडी, SMIEEE",
role:"एआई/एमएल इंजीनियर और शोधकर्ता",
publicationsCount:"📄 25+ प्रकाशन",
intro:"कंप्यूटर विज़न, डीप लर्निंग और एआई आधारित इंजीनियरिंग समाधानों में विशेषज्ञ। कंप्यूटर साइंस में पीएचडी।",
viewPublications:"प्रकाशन देखें"
}

};



function changeLanguage(lang){

document.querySelectorAll("[data-lang]").forEach(element=>{

let key = element.getAttribute("data-lang");

if(translations[lang][key]){

element.innerHTML = translations[lang][key];

}

});


// Urdu right-to-left
if(lang==="ur"){

document.documentElement.dir="rtl";

}

else{

document.documentElement.dir="ltr";

}


// Change language button text
document.getElementById("langBtn").innerHTML =
"🌐 "+lang.toUpperCase();

}