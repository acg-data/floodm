// These IDs are used on the current Flood Mitigators service campaign page.
const PIXEL='1380813787057500';
const GOOGLE='AW-583776088';
const LEAD='AW-583776088/wkvLCKfw4vAcENjurpYC';
const LEAD_BY_PATH:Record<string,{send_to:string;value?:number;currency?:string}|undefined>={
 '/yard-drainage':{send_to:'AW-583776088/qexICIOnqvEZENjurpYC'},
 '/excavation':{send_to:'AW-583776088/LrtuCNSbqcQdENjurpYC',value:1.0,currency:'USD'},
 '/retaining-walls':{send_to:'AW-583776088/JR6vCKCpqcQdENjurpYC',value:1.0,currency:'USD'},
};
type TrackerWindow=Window&{fbq?:any;_fbq?:any;dataLayer?:unknown[];gtag?:(...args:unknown[])=>void;fmTrackingReady?:boolean};
const w=()=>window as TrackerWindow;
const production=()=>location.hostname==='floodmitigators.com'||location.hostname==='www.floodmitigators.com';
export function initializeAdTracking(){
 if(!production()||w().fmTrackingReady||navigator.doNotTrack==='1'||(navigator as Navigator&{globalPrivacyControl?:boolean}).globalPrivacyControl)return;
 const safe=new Set(['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id','gclid','gbraid','wbraid','fbclid','book','svc']);
 if([...new URLSearchParams(location.search).keys()].some(k=>!safe.has(k)))return;
 w().dataLayer=w().dataLayer||[];
 w().gtag=function(){w().dataLayer!.push(arguments);};
 w().gtag!('js',new Date());w().gtag!('config',GOOGLE,{allow_enhanced_conversions:false});
 const google=document.createElement('script');google.async=true;google.src=`https://www.googletagmanager.com/gtag/js?id=${GOOGLE}`;document.head.append(google);
 const pixel:any=function(...args:unknown[]){if(pixel.callMethod)pixel.callMethod(...args);else pixel.queue.push(args);};pixel.queue=[];pixel.push=pixel;pixel.loaded=true;pixel.version='2.0';
 w().fbq=pixel;w()._fbq=pixel;pixel('set','autoConfig',false,PIXEL);pixel('init',PIXEL);pixel('trackSingle',PIXEL,'PageView');
 const meta=document.createElement('script');meta.async=true;meta.src='https://connect.facebook.net/en_US/fbevents.js';document.head.append(meta);
 w().fmTrackingReady=true;
}
export function trackLeadReceipt(receipt:{accepted?:boolean;leadId?:string;testMode?:boolean},service:string){
 if(!receipt.accepted||!receipt.leadId||receipt.testMode||!production())return;
 let sent=false;try{sent=sessionStorage.getItem('fm-conversion:'+receipt.leadId)==='1';}catch{}
 if(sent)return;initializeAdTracking();if(!w().fmTrackingReady)return;
 const slug=service.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,80);
 w().dataLayer!.push({event:'fm_lead_submit',service:slug,lead_id:receipt.leadId});
 w().gtag!('event','generate_lead',{service:slug});
 const conversion=LEAD_BY_PATH[location.pathname.replace(/\/$/,'')]??{send_to:LEAD};
 w().gtag!('event','conversion',{...conversion,transaction_id:receipt.leadId});
 w().fbq('trackSingle',PIXEL,'Lead',{content_name:slug},{eventID:receipt.leadId});
 try{sessionStorage.setItem('fm-conversion:'+receipt.leadId,'1');}catch{}
}
