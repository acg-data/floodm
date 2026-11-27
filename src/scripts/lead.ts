// Sends a form submission to the configured endpoint, or — when none is set —
// opens the visitor's email app with the request filled in, so nothing is lost.
export type LeadResult = 'sent' | 'mailto' | 'failed';
import { isSpanish } from './locale';
import { initializeAdTracking, trackLeadReceipt } from './ad-tracking';

const attributionKeys=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id','gclid','gbraid','wbraid','fbclid'];
export function captureAttribution(){
  const params=new URLSearchParams(location.search);
  const current=Object.fromEntries(attributionKeys.filter(k=>params.has(k)).map(k=>[k,params.get(k)!.slice(0,250)]));
  try{if(!sessionStorage.getItem('fm-landing'))sessionStorage.setItem('fm-landing',location.origin+location.pathname);if(Object.keys(current).length)sessionStorage.setItem('fm-attribution',JSON.stringify(current));}catch{}
  initializeAdTracking();
}

export function leadConfig() {
  const d = document.body.dataset;
  return { endpoint: d.leadEndpoint ?? '', email: d.leadEmail ?? '', phone: d.phone ?? '', tel: d.tel ?? '' };
}

export async function sendLead(kind: string, data: Record<string, string>): Promise<LeadResult> {
  const { endpoint, email } = leadConfig();
  if (endpoint) {
    try {
      captureAttribution();
      let attribution={},landingPage=location.origin+location.pathname;
      try{attribution=JSON.parse(sessionStorage.getItem('fm-attribution')||'{}');landingPage=sessionStorage.getItem('fm-landing')||landingPage;}catch{}
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ kind, page: location.origin+location.pathname, ...data, contactConsent:true, submissionId:data.submissionId||crypto.randomUUID(), attribution,landingPage }),
      });
      const receipt=await res.json();
      if(!res.ok||receipt.ok!==true||receipt.accepted!==true||!receipt.leadId)return 'failed';
      trackLeadReceipt(receipt,data.service||data.request||kind);
      return 'sent';
    } catch {
      return 'failed';
    }
  }
  const spanishLabels: Record<string, string> = { name: 'Nombre', email: 'Correo electrónico', phone: 'Teléfono', address: 'Dirección', request: 'Solicitud', issue: 'Problema', service: 'Servicio', notes: 'Comentarios' };
  const body = Object.entries(data)
    .map(([k, v]) => `${isSpanish() ? (spanishLabels[k] || k) : k.charAt(0).toUpperCase() + k.slice(1)}: ${v || '—'}`)
    .join('\n');
  location.href = `mailto:${email}?subject=${encodeURIComponent(kind + (data.address ? ` — ${data.address}` : ''))}&body=${encodeURIComponent(body)}`;
  return 'mailto';
}

export function callLink() {
  const { phone, tel } = leadConfig();
  return `<a href="${tel}">${phone}</a>`;
}
