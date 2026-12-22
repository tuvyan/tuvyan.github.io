/* RC15: optional, allowlisted campaign attribution. No cookies, storage, analytics calls or personal IDs. */
(()=>{
'use strict';
const channels={facebook:'Facebook',instagram:'Instagram',tiktok:'TikTok',youtube:'YouTube',linkedin:'LinkedIn',whatsapp:'WhatsApp'};
const params=new URLSearchParams(location.search), source=params.get('utm_source');
const valid=Object.prototype.hasOwnProperty.call(channels,source);
const campaign=valid&&params.get('utm_campaign')==='eloquvia_launch'?'eloquvia_launch':'';
const raw=params.get('utm_content')||'';
const post=campaign&&/^post_(0[1-9]|1[0-6])_(tip|value|price)$/.test(raw)?raw:'';
const label=valid?channels[source]:'';
const referral=label?'\n\nI found your tutorial page via '+label+(post?' (campaign: '+post+').':'.'):'';
function apply(url){
 if(!valid)return url;
 const u=new URL(url,location.href);
 if(u.origin!==location.origin||u.pathname!=='/tutorials/'&&u.pathname!=='/tutorials/index.html')return url;
 u.searchParams.set('utm_source',source);
 if(campaign)u.searchParams.set('utm_campaign',campaign);
 if(post)u.searchParams.set('utm_content',post);
 return u.href;
}
window.TuvyanCampaign=Object.freeze({referral, label, post, apply});
if(valid)document.querySelectorAll('a[href]').forEach(a=>{const next=apply(a.href);if(next!==a.href)a.href=next;});
})();
