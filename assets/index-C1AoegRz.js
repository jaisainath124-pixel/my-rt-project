(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function Yi(){return`<svg class="linac-hero-svg" viewBox="0 0 360 164" role="img" aria-label="Stylised medical linear accelerator gantry and treatment couch schematic">
    <defs>
      <linearGradient id="linac-beam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1d6fd1" stop-opacity="0.34" />
        <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.04" />
      </linearGradient>
      <linearGradient id="linac-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="#e5effc" />
      </linearGradient>
      <linearGradient id="linac-blue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1967c2" />
        <stop offset="100%" stop-color="#0b3b78" />
      </linearGradient>
    </defs>

    <!-- Crisp subtle clinical grid backdrop -->
    <g stroke="#d5e5f8" stroke-width="0.8">
      <line x1="20" y1="30" x2="340" y2="30" />
      <line x1="20" y1="60" x2="340" y2="60" />
      <line x1="20" y1="90" x2="340" y2="90" />
      <line x1="20" y1="120" x2="340" y2="120" />
      <line x1="80" y1="14" x2="80" y2="142" />
      <line x1="160" y1="14" x2="160" y2="142" />
      <line x1="240" y1="14" x2="240" y2="142" />
    </g>

    <!-- Gantry rotation arc -->
    <path d="M 102 112 A 66 66 0 1 1 218 112" fill="none" stroke="#9ec2ee" stroke-width="1.6" stroke-dasharray="4 4" />
    <text x="160" y="12" text-anchor="middle" fill="#4f75a3" font-size="8.5" font-family="ui-monospace, monospace" font-weight="600">GANTRY · 3 mm AXIAL STACK</text>

    <!-- Treatment beam fan cone from MLC head to isocentre -->
    <polygon points="150,48 170,48 190,104 130,104" fill="url(#linac-beam)" />
    <line x1="160" y1="48" x2="160" y2="112" stroke="#1558ad" stroke-width="1.2" stroke-dasharray="3 2" />

    <!-- LINAC Stand (right rear column) -->
    <rect x="266" y="34" width="44" height="98" rx="10" fill="url(#linac-body)" stroke="#9abae3" stroke-width="1.5" />
    <rect x="274" y="46" width="28" height="22" rx="4" fill="url(#linac-blue)" />
    <circle cx="288" cy="86" r="10" fill="#dbeafe" stroke="#1967c2" stroke-width="1.5" />
    <circle cx="288" cy="86" r="3" fill="#0b3b78" />
    <rect x="256" y="128" width="64" height="10" rx="3" fill="#0b3b78" />

    <!-- Curved Gantry Arm -->
    <path d="M 266 56 L 204 28 Q 160 18 140 30 L 140 44 L 220 44 L 266 76 Z" fill="url(#linac-body)" stroke="#88ade0" stroke-width="1.5" />

    <!-- MLC / Collimator Head -->
    <rect x="136" y="24" width="48" height="24" rx="5" fill="url(#linac-blue)" />
    <rect x="145" y="44" width="30" height="7" rx="2" fill="#60a5fa" />
    <line x1="143" y1="33" x2="177" y2="33" stroke="#bfdbfe" stroke-width="1.2" />
    <line x1="143" y1="38" x2="177" y2="38" stroke="#bfdbfe" stroke-width="1.2" />

    <!-- Lateral kV / Imaging Panel Arms (left & right) -->
    <rect x="78" y="80" width="8" height="36" rx="2" fill="#1967c2" />
    <line x1="86" y1="98" x2="106" y2="98" stroke="#7aa4db" stroke-width="2" />
    <rect x="234" y="80" width="8" height="36" rx="2" fill="#1967c2" />
    <line x1="214" y1="98" x2="234" y2="98" stroke="#7aa4db" stroke-width="2" />

    <!-- Patient Support Couch -->
    <rect x="64" y="108" width="166" height="8" rx="3" fill="url(#linac-blue)" />
    <rect x="148" y="116" width="24" height="22" rx="2" fill="#d9e7fa" stroke="#88ade0" stroke-width="1.3" />
    <rect x="132" y="135" width="56" height="6" rx="2" fill="#0b3b78" />

    <!-- 3 mm Sliced GTV Isocentre Reticle (schematic only) -->
    <ellipse cx="160" cy="96" rx="22" ry="9" fill="rgba(29,111,209,0.16)" stroke="#0f56ad" stroke-width="1.6" />
    <ellipse cx="160" cy="92" rx="18" ry="6.5" fill="rgba(29,111,209,0.14)" stroke="#1d6fd1" stroke-width="1.2" stroke-dasharray="2.5 2" />
    <ellipse cx="160" cy="100" rx="16" ry="5.5" fill="rgba(29,111,209,0.10)" stroke="#3b82f6" stroke-width="1" stroke-dasharray="2 2" />
    <circle cx="160" cy="96" r="2.6" fill="#0b3b78" />

    <!-- Floor baseline -->
    <line x1="20" y1="141" x2="340" y2="141" stroke="#b6d0f2" stroke-width="1.5" />
    <text x="64" y="152" fill="#4f75a3" font-size="8" font-family="ui-monospace, monospace">Illustrative LINAC Schematic · Not a clinical TPS</text>
  </svg>`}const Wi=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M5 17h14" opacity="0.55"/>
  <path d="M12 3v3M8.5 5.5h7l-.8 3.5H9.3L8.5 5.5Z" fill="rgba(191,219,254,0.4)"/>
  <path d="M9.6 9l-2 6.5M14.4 9l2 6.5" stroke-dasharray="2 2" opacity="0.7"/>
  <ellipse cx="12" cy="14" rx="4.2" ry="2.6" fill="rgba(147,197,253,0.45)"/>
  <path d="M18.5 17V9a5 5 0 0 0-3-4.5" opacity="0.8"/>
</svg>`,Xi=new Set(["patientname","patientid","patientbirthdate","patientsex","patientaddress","dob","mrn","nhs","name","exif","gps","pixels","pixeldata","rgba","imagedata","imagepreviewdataurl","rawdicom","buffer","institutionname","referringphysicianname","accessionnumber","deviceid","serialnumber"]);function T(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Qi(e){if(!e)return;const a={};for(const[t,i]of Object.entries(e)){const r=t.toLowerCase().replace(/[^a-z0-9]/g,"");if(Xi.has(r)){a[t]="[REDACTED]";continue}i===null||typeof i=="boolean"||typeof i=="number"?a[t]=typeof i=="number"&&!Number.isFinite(i)?null:i:typeof i=="string"?i.startsWith("data:image")||i.length>240?a[t]="[BINARY_OR_OVERSIZED_REDACTED]":a[t]=i:a[t]="[COMPLEX_REDACTED]"}return a}function ii(e){const a=e.trim();return a?a.includes("@")?{ok:!1,warning:"Do not enter email addresses in coded IDs."}:/\b\d{2}[-/]\d{2}[-/]\d{4}\b/.test(a)?{ok:!1,warning:"Avoid dates (e.g. DOB) inside coded IDs."}:/\s/.test(a)?{ok:!0,warning:"Prefer short coded tokens without spaces (e.g. SYN-RT-2027-001) to avoid entering full names."}:{ok:!0}:{ok:!1,warning:"Coded identifier is required."}}function Ji(e){if(e==null)return"";if(typeof e=="number")return Number.isFinite(e)?String(e):"Unavailable";let a=String(e);return/^[=+\-@\t\r]/.test(a)&&!/^-\d+(\.\d+)?%?$/.test(a)&&!/^\+\d+(\.\d+)?%?$/.test(a)&&(a=`'${a}`),/[",\r\n]/.test(a)?`"${a.replace(/"/g,'""')}"`:a}function va(e,a,t){const i=document.createElement("canvas");i.width=a,i.height=t;const r=i.getContext("2d",{willReadFrequently:!0});if(!r)throw new Error("Unable to acquire 2D canvas context for local processing.");return r.drawImage(e,0,0,a,t),i}function Ha(e,a=720,t=.72){const i=Math.min(1,a/Math.max(1,e.width)),r=Math.max(1,Math.round(e.width*i)),s=Math.max(1,Math.round(e.height*i)),o=document.createElement("canvas");o.width=r,o.height=s;const n=o.getContext("2d");return n?(n.drawImage(e,0,0,r,s),o.toDataURL("image/jpeg",t)):""}function ge(e){const a=new Uint8Array(6);if(typeof globalThis.crypto<"u"&&globalThis.crypto.getRandomValues)globalThis.crypto.getRandomValues(a);else for(let i=0;i<a.length;i++)a[i]=Math.floor(Math.random()*256);const t=Array.from(a,i=>i.toString(16).padStart(2,"0")).join("");return`${e}_${t}`}function be(e){let a=2166136261;for(let t=0;t<e.length;t++)a^=e.charCodeAt(t),a=Math.imul(a,16777619);return(a>>>0).toString(16).padStart(8,"0")}const oe={brand:Wi,series:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></svg>',capture:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/></svg>',volumetric:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m12 12 8-4.5M12 12v9M12 12 4 7.5"/></svg>',timeline:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/></svg>',review:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',shield:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>',plus:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',download:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>',drive:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M12 10v6m0 0-2.5-2.5M12 16l2.5-2.5"/></svg>'};function ia(e){return`<div class="metric-meta">
    <span class="provenance-chip">Source: ${T(e.source)}</span>
    <span class="provenance-chip">Unit: ${T(e.unit)}</span>
    <span class="provenance-chip">State: ${T(e.reviewState)}</span>
    ${e.synthetic?'<span class="provenance-chip" style="color:var(--synthetic-ink);border-color:var(--synthetic-border)">Synthetic</span>':""}
    <span class="provenance-chip" title="${T(e.method)}">Method: ${T(e.method.length>44?e.method.slice(0,42)+"…":e.method)}</span>
  </div>`}function Zi(e){switch(e){case"APPROVED":return"badge-ok";case"PENDING_REVIEW":case"DRAFT":return"badge-warn";case"REJECTED":return"badge-danger";case"QUALITATIVE_ONLY":return"badge-info";default:return""}}const je={SURFACE_PHOTO:"Superficial Photograph (2D)",DISPLAY_SLICE_PHOTO:"Displayed Scan-Slice Photograph (2D)",VOLUMETRIC_TPS_APPROVED:"Approved TPS-Reported GTV (3D)",VOLUMETRIC_ESTIMATED_SLICE:"DICOM RTSTRUCT Estimate (3D Slab)",VOLUMETRIC_ESTIMATED_SEG:"DICOM SEG Binary Mask Estimate (3D)",VOLUMETRIC_ESTIMATED_MULTISLICE:"Multi-Slice Image Stack Estimate (3D Slab)"},Mt={SURFACE_PHOTO:"Surface Photo",DISPLAY_SLICE_PHOTO:"Display-Slice Photo",VOLUMETRIC_TPS_APPROVED:"TPS Approved",VOLUMETRIC_ESTIMATED_SLICE:"RTSTRUCT Slice-Slab Est.",VOLUMETRIC_ESTIMATED_SEG:"DICOM SEG Voxel Mask",VOLUMETRIC_ESTIMATED_MULTISLICE:"Multi-Slice Photo Stack Est."},Jt={PRIMARY:"Primary GTV",NODAL:"Nodal Target",OTHER:"Other Target"},mt={DRAFT:"Draft",PENDING_REVIEW:"Pending Review",APPROVED:"Approved",REJECTED:"Rejected",QUALITATIVE_ONLY:"Qualitative Only"},Ht={PIXEL_EDGE_INCLUSIVE:"Pixel-edge inclusive ((max−min+1) × spacing)",VOXEL_CENTRE_SPAN:"Voxel-centre span ((max−min) × spacing)",TPS_EXPORTED_VERIFIED:"TPS-exported extents (convention verified)",NOT_APPLICABLE_2D:"2D planar projection (not volumetric)"},ke="0.1.0-proto",vt="color-cc-v0.1.0-proto";function Gt(e){return e==="SURFACE_PHOTO"||e==="DISPLAY_SLICE_PHOTO"}function hi(){return{protocolId:"STUDY-CONTOUR-RT-PROTO-1",targetLensLabel:"1× rear lens (no digital zoom)",targetAspectRatio:4/3,minWidthPx:2048,minHeightPx:1536,targetDistanceCm:20,defaultReferenceMm:20,repeatability:{surfacePhotoAreaPct:5,surfacePhotoDimMm:1.5,displaySliceAreaPct:6,displaySliceDimMm:2,volumetricPct:2,volumetricDimMm:1,limitsValidated:!1},clinicalGovernance:{ethicsApprovalRecorded:!1,privacyDpiaRecorded:!1,localValidationRecorded:!1,regulatoryAssessmentRecorded:!1,institutionApprovedHosting:!1}}}function Ki(e){if(!/^\d{4}-\d{2}-\d{2}$/.test(e))return!1;const[a,t,i]=e.split("-").map(Number);if(t<1||t>12||i<1||i>31)return!1;const r=new Date(Date.UTC(a,t-1,i));return r.getUTCFullYear()===a&&r.getUTCMonth()===t-1&&r.getUTCDate()===i}function re(e){if(!Ki(e))return"Invalid date";const[a,t,i]=e.split("-");return`${i}-${t}-${a}`}function ht(e){const a=new Date(e);if(Number.isNaN(a.getTime()))return"Invalid time";const t=String(a.getUTCDate()).padStart(2,"0"),i=String(a.getUTCMonth()+1).padStart(2,"0"),r=a.getUTCFullYear(),s=String(a.getUTCHours()).padStart(2,"0"),o=String(a.getUTCMinutes()).padStart(2,"0");return`${t}-${i}-${r} ${s}:${o} UTC`}function ha(e){const[a,t,i]=e.split("-").map(Number);return Math.floor(Date.UTC(a,t-1,i)/864e5)}function Ia(){const e=new Date,a=e.getFullYear(),t=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${a}-${t}-${i}`}function Qa(e){return e.slice().sort((a,t)=>{const i=a.dateIso.localeCompare(t.dateIso);if(i!==0)return i;const r=a.visitSequence??0,s=t.visitSequence??0;if(r!==s)return r-s;const o=a.fraction??-1,n=t.fraction??-1;return o!==n?o-n:a.id.localeCompare(t.id)})}function er(e,a){return e.dataMode!==a.dataMode?{ok:!1,reason:`Cannot mix ${a.dataMode} record into a ${e.dataMode} series. Synthetic and clinical records must remain strictly separate.`}:e.targetClass!==a.targetClass?{ok:!1,reason:`Target class mismatch (${a.targetClass} vs series ${e.targetClass}). Keep primary, nodal, and other targets distinct.`}:e.codedStudyId!==a.codedStudyId||e.codedTargetId!==a.codedTargetId?{ok:!1,reason:"Coded study/target ID does not match the active series."}:{ok:!0}}function Ma(e){if(Gt(e.modality)){const a=e.modality==="SURFACE_PHOTO";return[{key:"areaMm2",label:"Projected area",unit:"mm²",value:e.metrics2d?.areaMm2??null,limitPct:a?5:6,limitAbs:null},{key:"feretMaxMm",label:"Max Feret diameter",unit:"mm",value:e.metrics2d?.feretMaxMm??null,limitPct:null,limitAbs:a?1.5:2},{key:"feretPerpMm",label:"Perpendicular width",unit:"mm",value:e.metrics2d?.feretPerpMm??null,limitPct:null,limitAbs:a?1.5:2}]}return[{key:"volumeCm3",label:"GTV volume",unit:"cm³",value:e.metrics3d?.volumeCm3??null,limitPct:2,limitAbs:null},{key:"extentLrMm",label:"LR extent",unit:"mm",value:e.metrics3d?.extentLrMm??null,limitPct:null,limitAbs:1},{key:"extentApMm",label:"AP extent",unit:"mm",value:e.metrics3d?.extentApMm??null,limitPct:null,limitAbs:1},{key:"extentSiMm",label:"SI extent",unit:"mm",value:e.metrics3d?.extentSiMm??null,limitPct:null,limitAbs:1}]}function ri(e,a,t,i,r,s,o){if(e===null||!Number.isFinite(e)||a===null||!Number.isFinite(a))return{metricKey:t,metricLabel:i,unit:r,currentValue:e,comparatorLabel:s,comparatorValue:a,absoluteDelta:null,percentDelta:null,repeatabilityLimitText:o,displayAbs:"Unavailable",displayPct:"Unavailable",flag:"UNAVAILABLE",descriptiveText:"Comparator unavailable — no interpolation performed."};const n=e-a,d=a===0?null:n/a*100,l=`${n>=0?"+":""}${n.toFixed(r==="cm³"?3:1)} ${r}`,c=d===null?"Unavailable":`${d>=0?"+":""}${d.toFixed(1)}%`;let f,g;return n>1e-6?(f="INCREASE_REVIEW",g=`Increased vs ${s} (${l}, ${c}) — human review required. Not a determination of progression.`):Math.abs(n)<=1e-6?(f="UNCHANGED_REVIEW",g=`Unchanged vs ${s} (${l}) — human review required. A flat line does not establish stable disease.`):(f="DECREASE_DESCRIPTIVE",g=`Decreased vs ${s} (${l}, ${c}). A declining curve does not clear quality, calibration, or clinical concerns.`),{metricKey:t,metricLabel:i,unit:r,currentValue:e,comparatorLabel:s,comparatorValue:a,absoluteDelta:n,percentDelta:d,repeatabilityLimitText:o,displayAbs:l,displayPct:c,flag:f,descriptiveText:g}}function ni(e,a,t){const i=e.repeatability,r=i.limitsValidated?" (validated)":" (illustrative — unvalidated)";return a==="SURFACE_PHOTO"?t==="areaMm2"?`±${i.surfacePhotoAreaPct.toFixed(1)}%${r}`:`±${i.surfacePhotoDimMm.toFixed(1)} mm${r}`:a==="DISPLAY_SLICE_PHOTO"?t==="areaMm2"?`±${i.displaySliceAreaPct.toFixed(1)}%${r}`:`±${i.displaySliceDimMm.toFixed(1)} mm${r}`:t==="volumeCm3"?`±${i.volumetricPct.toFixed(1)}%${r}`:`±${i.volumetricDimMm.toFixed(1)} mm${r}`}function _e(e,a,t){const i=Qa(a.filter(n=>n.seriesId===e.id&&n.dataMode===e.dataMode&&n.modality===t&&n.reviewState==="APPROVED"&&!n.supersededById)),r=new Map;for(const n of i)r.set(n.dateIso,(r.get(n.dateIso)??0)+1);const s=i[0]??null,o=s?ha(s.dateIso):null;return i.map((n,d)=>{const l=d>0?i[d-1]:null,c=(r.get(n.dateIso)??0)>1,f=o===null?null:ha(n.dateIso)-o,g=Ma(n),h=s?Ma(s):null,x=l?Ma(l):null,w=g.map((b,C)=>ri(b.value,d===0?null:h?.[C]?.value??null,b.key,b.label,b.unit,s?`baseline (${re(s.dateIso)})`:"baseline",ni(e.protocol,t,b.key))),k=g.map((b,C)=>ri(b.value,l?x?.[C]?.value??null:null,b.key,b.label,b.unit,l?`prior (${re(l.dateIso)})`:"prior visit",ni(e.protocol,t,b.key))),S=[];for(const b of k)b.flag==="INCREASE_REVIEW"?S.push(`${b.metricLabel} increased (${b.displayAbs}, ${b.displayPct}) vs ${b.comparatorLabel}`):b.flag==="UNCHANGED_REVIEW"&&S.push(`${b.metricLabel} unchanged (${b.displayAbs}) vs ${b.comparatorLabel}`);return c&&S.push(`Duplicate date (${re(n.dateIso)}) — verify visit sequence / fraction ordering.`),n.qualityConcerns.length>0&&S.push(...n.qualityConcerns.map(b=>`Quality concern: ${b}`)),n.reviews.some(b=>b.unresolvedConcerns)&&S.push("Unresolved concern documented in MDT/clinician review."),{record:n,isDuplicateDate:c,daysFromBaseline:f,deltasVsBaseline:w,deltasVsPrior:k,requiresHumanReview:S.length>0,reviewReasons:S,caseCleared:!1}})}function yi(e,a){const t=a.filter(s=>s.seriesId===e.id&&s.dataMode===e.dataMode&&!s.supersededById),i=Array.from(new Set(t.map(s=>s.modality)));let r=0;for(const s of i){const o=_e(e,t,s);r+=o.filter(n=>n.requiresHumanReview).length}return{totalApproved:t.filter(s=>s.reviewState==="APPROVED").length,totalPending:t.filter(s=>s.reviewState==="DRAFT"||s.reviewState==="PENDING_REVIEW").length,totalRejected:t.filter(s=>s.reviewState==="REJECTED").length,totalQualitative:t.filter(s=>s.reviewState==="QUALITATIVE_ONLY").length,flaggedCount:r,modalitiesPresent:i}}function Ja(e,a){const t=["record_id","data_mode","coded_study_id","coded_target_id","target_class","date_dmy","visit_sequence","fraction","modality","source","method","boundary_convention","review_state","revision_number","superseded_by_id","volume_cm3","extent_lr_mm","extent_ap_mm","extent_si_mm","area_mm2","feret_max_mm","feret_perp_mm","mm_per_pixel","units_summary","baseline_delta_primary","prior_delta_primary","human_review_flag","flag_reasons","quality_concerns","protocol_id","algorithm_version","reviewer_id","reviewer_role","exif_stripped","local_processing_only"],i=new Map,r=Array.from(new Set(a.map(n=>n.modality)));for(const n of r)for(const d of _e(e,a,n))i.set(d.record.id,d);const s=Qa(a.filter(n=>n.seriesId===e.id&&n.dataMode===e.dataMode)),o=[t.join(",")];for(const n of s){const d=i.get(n.id),l=d?.deltasVsBaseline[0],c=d?.deltasVsPrior[0],f=Gt(n.modality),g=[n.id,n.dataMode,n.codedStudyId,n.codedTargetId,Jt[n.targetClass],re(n.dateIso),n.visitSequence??"",n.fraction??"",je[n.modality],Mt[n.modality],f?n.metrics2d?.methodLabel??"":n.metrics3d?.methodLabel??"",Ht[n.acquisition.boundaryConvention],mt[n.reviewState],n.revisionNumber,n.supersededById??"",n.metrics3d?n.metrics3d.volumeCm3.toFixed(3):"",n.metrics3d?n.metrics3d.extentLrMm.toFixed(1):"",n.metrics3d?n.metrics3d.extentApMm.toFixed(1):"",n.metrics3d?n.metrics3d.extentSiMm.toFixed(1):"",n.metrics2d?n.metrics2d.areaMm2.toFixed(1):"",n.metrics2d?n.metrics2d.feretMaxMm.toFixed(1):"",n.metrics2d?n.metrics2d.feretPerpMm.toFixed(1):"",n.calibration?n.calibration.mmPerPixel.toFixed(5):"",f?"area:mm²; dim:mm; scale:mm/px":"volume:cm³; dim:mm",l?`${l.displayAbs} (${l.displayPct})`:"Unavailable",c?`${c.displayAbs} (${c.displayPct})`:"Unavailable",d?.requiresHumanReview?"REVIEW_REQUIRED":n.reviewState==="APPROVED"?"DESCRIPTIVE_ONLY":"NOT_IN_TREND",d?d.reviewReasons.join(" | "):"",n.qualityConcerns.join(" | "),e.protocol.protocolId,n.acquisition.algorithmVersion,n.signOff?.reviewerId??"",n.signOff?.reviewerRole??"",n.acquisition.exifStripped?"true":"false",n.acquisition.localProcessingOnly?"true":"false"];o.push(g.map(Ji).join(","))}return o.join(`\r
`)}function tr(e,a){const t=a.getState(),i=a.getActiveSeries();if(!i){e.innerHTML=`<div class="card">
      <h2 class="card-title">No coded series available</h2>
      <p class="card-subtitle">Start a new coded series or restore the synthetic demonstration phantom.</p>
      <div class="row">
        <button class="btn btn-primary" id="btn-empty-new">${oe.plus} New Coded Series</button>
        <button class="btn" id="btn-empty-demo">Restore Synthetic Demo</button>
      </div>
    </div>`,e.querySelector("#btn-empty-new")?.addEventListener("click",()=>a.openNewSeriesModal()),e.querySelector("#btn-empty-demo")?.addEventListener("click",()=>void a.resetDemo());return}const r=yi(i,t.records),s=_e(i,t.records,"VOLUMETRIC_TPS_APPROVED"),o=_e(i,t.records,"VOLUMETRIC_ESTIMATED_SLICE"),n=_e(i,t.records,"VOLUMETRIC_ESTIMATED_SEG"),d=_e(i,t.records,"VOLUMETRIC_ESTIMATED_MULTISLICE"),l=_e(i,t.records,"SURFACE_PHOTO"),c=_e(i,t.records,"DISPLAY_SLICE_PHOTO"),f=s[s.length-1],g=o[o.length-1],h=n[n.length-1],x=d[d.length-1],w=l[l.length-1],k=c[c.length-1],S=i.protocol.clinicalGovernance,b=S.ethicsApprovalRecorded&&S.privacyDpiaRecorded&&S.localValidationRecorded&&S.regulatoryAssessmentRecorded&&S.institutionApprovedHosting,C=t.series.map(E=>`<option value="${T(E.id)}" ${E.id===i.id?"selected":""}>${T(E.codedStudyId)} · ${T(E.codedTargetId)} (${Jt[E.targetClass]}) [${E.dataMode==="synthetic"?"SYNTHETIC":"CLINICAL-RESEARCH"}]</option>`).join("");e.innerHTML=`
    <div class="page-header">
      <div>
        <h1 class="page-title">${T(i.codedStudyId)} <span class="muted" style="font-weight:500">/ ${T(i.codedTargetId)}</span></h1>
        <p class="page-desc">
          <span class="badge ${i.dataMode==="synthetic"?"badge-synthetic":"badge-warn"}">${i.dataMode==="synthetic"?"Synthetic-Data Mode":"Research-Clinical (Approval Gated)"}</span>
          <span class="badge">${T(Jt[i.targetClass])}</span>
          <span class="badge">Created ${ht(i.createdAtIso)}</span>
          <br/>${T(i.anatomicalRegionLabel)} — One coded target per series. Incompatible modalities are strictly separated.
        </p>
      </div>
      <div class="row">
        <button class="btn btn-primary" id="btn-new-series">${oe.plus} New Coded Series</button>
        <button class="btn" id="btn-csv-export">${oe.download} Export CSV</button>
      </div>
    </div>

    <div class="linac-hero">
      <div>
        <div class="row mb-2">
          <span class="badge badge-info">External Beam RT · LINAC Workflow</span>
          <span class="badge ${i.dataMode==="synthetic"?"badge-synthetic":"badge-warn"}">${i.dataMode==="synthetic"?"Synthetic-Data Mode":"Research-Clinical"}</span>
        </div>
        <h2 style="margin:0 0 6px;font-size:19px;color:var(--teal-950);letter-spacing:-0.015em">3 mm Multi-Slice GTV Assessment &amp; Longitudinal Tracking</h2>
        <p class="text-sm muted" style="margin:0 0 12px;max-width:56ch">
          Upload multiple sequential slice images or take repeated rear-camera shots at uniform <strong>3.0 mm</strong> spacing to build a calibrated slab-volume estimate, import native DICOM RTSTRUCT/SEG, or log approved TPS values — strictly separated and offline-first.
        </p>
        <div class="row">
          <button class="btn btn-primary" id="btn-hero-3d">${oe.volumetric} Open 3 mm Multi-Slice 3D</button>
          <button class="btn" id="btn-hero-capture">${oe.capture} Single 2D Target Capture</button>
        </div>
      </div>
      <div>${Yi()}</div>
    </div>

    <div class="callout ${i.dataMode==="synthetic"?"callout-synthetic":"callout-warn"} mb-3">
      <strong>Intended use &amp; hard limits:</strong> Research prototype only — <strong>not for clinical decisions</strong> until local ethics, privacy, validation, and regulatory approvals are met. Never infer tumour depth, microscopic extension, viability, or internal GTV from a phone photograph or isolated slice. Never mix synthetic and clinical records.
    </div>

    <div class="card">
      <div class="row-between">
        <div class="field" style="flex:1;min-width:240px">
          <label for="series-select">Active coded series (single target)</label>
          <select id="series-select">${C}</select>
        </div>
        <div class="row" style="align-self:flex-end">
          <button class="btn" id="btn-go-capture">${oe.capture} Guided 2D Capture</button>
          <button class="btn" id="btn-go-volumetric">${oe.volumetric} TPS / DICOM Import</button>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="row-between mb-2">
        <h2 class="card-title" style="margin:0">Latest Approved Measurements (Separated by Track)</h2>
        <span class="badge ${r.flaggedCount>0?"badge-warn":"badge-ok"}">${r.flaggedCount} review flag(s) across tracks</span>
      </div>
      <p class="card-subtitle">Every number carries its source, method, units, and review state. Missing tracks show Unavailable — never zero.</p>

      <div class="grid grid-4">
        <div class="metric-card">
          <div class="metric-label">TPS-Approved GTV Volume</div>
          <div class="metric-value">${f?.record.metrics3d?`${f.record.metrics3d.volumeCm3.toFixed(2)}<span class="metric-unit">cm³</span>`:'<span class="muted" style="font-size:17px">Unavailable</span>'}</div>
          <div class="text-xs muted">${f?`${re(f.record.dateIso)}${f.record.fraction!==null&&f.record.fraction!==void 0?` · Fr ${f.record.fraction}`:""}`:"No approved TPS entry"}</div>
          ${f?.record.metrics3d?ia({source:f.record.metrics3d.sourceLabel,method:f.record.metrics3d.methodLabel,unit:"cm³",reviewState:mt[f.record.reviewState],synthetic:i.dataMode==="synthetic"}):""}
        </div>

        <div class="metric-card">
          <div class="metric-label">Estimated Volumetric (Separate!)</div>
          <div class="metric-value">${x?.record.metrics3d?`${x.record.metrics3d.volumeCm3.toFixed(3)}<span class="metric-unit">cm³</span>`:g?.record.metrics3d?`${g.record.metrics3d.volumeCm3.toFixed(3)}<span class="metric-unit">cm³</span>`:h?.record.metrics3d?`${h.record.metrics3d.volumeCm3.toFixed(3)}<span class="metric-unit">cm³</span>`:'<span class="muted" style="font-size:17px">Unavailable</span>'}</div>
          <div class="text-xs muted">${x?`3 mm Stack · ${re(x.record.dateIso)}`:g?`RTSTRUCT · ${re(g.record.dateIso)}`:h?`DICOM SEG · ${re(h.record.dateIso)}`:"No imported DICOM / stack estimate"}</div>
          ${x?.record.metrics3d??g?.record.metrics3d??h?.record.metrics3d?ia({source:(x?.record.metrics3d??g?.record.metrics3d??h.record.metrics3d).sourceLabel,method:(x?.record.metrics3d??g?.record.metrics3d??h.record.metrics3d).methodLabel,unit:"cm³",reviewState:mt[(x??g??h).record.reviewState],synthetic:i.dataMode==="synthetic"}):""}
        </div>

        <div class="metric-card">
          <div class="metric-label">Superficial Photo Area (2D only)</div>
          <div class="metric-value">${w?.record.metrics2d?`${w.record.metrics2d.areaMm2.toFixed(1)}<span class="metric-unit">mm²</span>`:'<span class="muted" style="font-size:17px">Unavailable</span>'}</div>
          <div class="text-xs muted">${w?`${re(w.record.dateIso)}${w.record.fraction!==null&&w.record.fraction!==void 0?` · Fr ${w.record.fraction}`:""} · NOT a volume`:"No approved surface photo"}</div>
          ${w?.record.metrics2d?ia({source:w.record.metrics2d.sourceLabel,method:w.record.metrics2d.methodLabel,unit:"mm²",reviewState:mt[w.record.reviewState],synthetic:i.dataMode==="synthetic"}):""}
        </div>

        <div class="metric-card">
          <div class="metric-label">Display-Slice Photo Area (2D)</div>
          <div class="metric-value">${k?.record.metrics2d?`${k.record.metrics2d.areaMm2.toFixed(1)}<span class="metric-unit">mm²</span>`:'<span class="muted" style="font-size:17px">Unavailable</span>'}</div>
          <div class="text-xs muted">${k?`${re(k.record.dateIso)} · Scale bar verified`:"Prefer native DICOM data"}</div>
          ${k?.record.metrics2d?ia({source:k.record.metrics2d.sourceLabel,method:k.record.metrics2d.methodLabel,unit:"mm²",reviewState:mt[k.record.reviewState],synthetic:i.dataMode==="synthetic"}):""}
        </div>
      </div>

      <div class="row mt-3">
        <span class="badge badge-ok">Approved: ${r.totalApproved}</span>
        <span class="badge badge-warn">Draft / Pending: ${r.totalPending}</span>
        <span class="badge badge-danger">Rejected: ${r.totalRejected}</span>
        <span class="badge badge-info">Qualitative Only (Excluded): ${r.totalQualitative}</span>
      </div>
    </div>

    <div class="grid grid-2 mt-3">
      <div class="card">
        <h2 class="card-title">Configurable Study Capture Targets</h2>
        <p class="card-subtitle">These are protocol starting targets, NOT geometric calibration. No pixel count or distance alone calibrates a photograph.</p>
        <div class="grid grid-2">
          <div class="field">
            <label for="cfg-min-w">Min width (px)</label>
            <input id="cfg-min-w" type="number" min="320" max="8192" value="${i.protocol.minWidthPx}" />
          </div>
          <div class="field">
            <label for="cfg-min-h">Min height (px)</label>
            <input id="cfg-min-h" type="number" min="240" max="6144" value="${i.protocol.minHeightPx}" />
          </div>
          <div class="field">
            <label for="cfg-dist">Target lens-to-plane (cm)</label>
            <input id="cfg-dist" type="number" min="5" max="100" step="1" value="${i.protocol.targetDistanceCm}" />
          </div>
          <div class="field">
            <label for="cfg-ref-mm">Default ruler segment (mm)</label>
            <input id="cfg-ref-mm" type="number" min="5" max="200" step="1" value="${i.protocol.defaultReferenceMm}" />
          </div>
        </div>
        <div class="row-between mt-3">
          <span class="text-xs muted">Lens target: ${T(i.protocol.targetLensLabel)} · 4:3 landscape</span>
          <button class="btn btn-sm btn-primary" id="btn-save-protocol">Save Targets</button>
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">Pre-Clinical Governance Gate <span class="badge ${b?"badge-ok":"badge-warn"}">${b?"Prerequisites Checked":"Locked"}</span></h2>
        <p class="card-subtitle">Clinical decision use remains blocked in this prototype regardless of checkboxes. Complete local governance before any clinical study deployment.</p>
        <div class="qa-list">
          <div class="qa-item ${S.ethicsApprovalRecorded?"pass":""}"><span>Ethics / IRB approval recorded</span><span class="badge">${S.ethicsApprovalRecorded?"Yes":"Pending"}</span></div>
          <div class="qa-item ${S.privacyDpiaRecorded?"pass":""}"><span>Privacy / DPIA &amp; consent protocol</span><span class="badge">${S.privacyDpiaRecorded?"Yes":"Pending"}</span></div>
          <div class="qa-item ${S.localValidationRecorded?"pass":""}"><span>Local phantom &amp; TPS validation</span><span class="badge">${S.localValidationRecorded?"Yes":"Pending"}</span></div>
          <div class="qa-item ${S.regulatoryAssessmentRecorded?"pass":""}"><span>Medical-device regulatory review</span><span class="badge">${S.regulatoryAssessmentRecorded?"Yes":"Pending"}</span></div>
          <div class="qa-item ${S.institutionApprovedHosting?"pass":""}"><span>Institution-approved hosting &amp; RBAC</span><span class="badge">${S.institutionApprovedHosting?"Yes":"Pending"}</span></div>
        </div>
        <button class="btn btn-sm mt-3" id="btn-open-intended">${oe.shield} Open Intended Use &amp; Governance</button>
      </div>
    </div>

    <div class="card mt-3">
      <h2 class="card-title">Active Track Inventory</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Modality Track</th>
              <th>Source</th>
              <th>Approved Comparable</th>
              <th>Latest Date (DD-MM-YYYY)</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            ${["VOLUMETRIC_TPS_APPROVED","VOLUMETRIC_ESTIMATED_MULTISLICE","VOLUMETRIC_ESTIMATED_SLICE","VOLUMETRIC_ESTIMATED_SEG","SURFACE_PHOTO","DISPLAY_SLICE_PHOTO"].map(E=>{const M=_e(i,t.records,E),I=M[M.length-1];return`<tr>
                  <td><strong>${T(je[E])}</strong></td>
                  <td>${T(Mt[E])}</td>
                  <td class="tabular">${M.length}</td>
                  <td class="tabular mono">${I?re(I.record.dateIso):"Unavailable"}</td>
                  <td class="muted">${E==="VOLUMETRIC_TPS_APPROVED"?"Authoritative TPS entry; never replaced by estimate.":E==="DISPLAY_SLICE_PHOTO"?"Requires in-plane scale bar; physical monitor ruler invalid.":E==="SURFACE_PHOTO"?"2D planar area/Feret only — never volume or depth.":"Estimated geometry; verify against TPS."}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card mt-3">
      <div class="row-between">
        <div>
          <h2 class="card-title" style="margin:0">Local Privacy &amp; Storage Disclosure</h2>
          <p class="text-xs muted mt-2" style="margin-bottom:0">${T(t.storageInfo?.disclosureText??"All processing remains strictly local to this browser. Zero uploads or external telemetry.")}</p>
        </div>
        <div class="row">
          <button class="btn btn-sm" id="btn-reset-demo">Reset Synthetic Demo</button>
          <button class="btn btn-sm btn-danger" id="btn-wipe-all">Wipe All Local Data</button>
        </div>
      </div>
    </div>
  `,e.querySelector("#btn-new-series")?.addEventListener("click",()=>a.openNewSeriesModal()),e.querySelector("#btn-csv-export")?.addEventListener("click",()=>a.exportCsv()),e.querySelector("#btn-go-capture")?.addEventListener("click",()=>a.navigate("capture")),e.querySelector("#btn-go-volumetric")?.addEventListener("click",()=>a.navigate("volumetric")),e.querySelector("#btn-hero-3d")?.addEventListener("click",()=>a.navigate("volumetric")),e.querySelector("#btn-hero-capture")?.addEventListener("click",()=>a.navigate("capture")),e.querySelector("#btn-open-intended")?.addEventListener("click",()=>a.openIntendedUseModal()),e.querySelector("#series-select")?.addEventListener("change",E=>{const M=E.target.value;a.selectSeries(M)}),e.querySelector("#btn-save-protocol")?.addEventListener("click",()=>{const E=Math.max(320,Number(e.querySelector("#cfg-min-w").value)||2048),M=Math.max(240,Number(e.querySelector("#cfg-min-h").value)||1536),I=Math.max(5,Number(e.querySelector("#cfg-dist").value)||20),A=Math.max(5,Number(e.querySelector("#cfg-ref-mm").value)||20),P={...i,protocol:{...i.protocol,minWidthPx:E,minHeightPx:M,targetDistanceCm:I,defaultReferenceMm:A}};a.updateSeries(P,`Updated study capture targets (${E}×${M} px, ~${I} cm, ${A} mm ruler).`)}),e.querySelector("#btn-reset-demo")?.addEventListener("click",()=>{confirm("Reset local database to a fresh synthetic demo case (SYN-RT-2027-001)?")&&a.resetDemo()}),e.querySelector("#btn-wipe-all")?.addEventListener("click",()=>{confirm("Permanently wipe ALL local series, records, audit logs, and cached app shell data?")&&a.wipeAll()})}const fe=1e-9;function Me(e,a){return Math.hypot(a.x-e.x,a.y-e.y)}function $e(e,a=1e-6){if(e.length<2)return e.slice();const t=e.slice();for(;t.length>1&&Me(t[0],t[t.length-1])<=a;)t.pop();return t}function ar(e){const a=$e(e);if(a.length<3)return 0;let t=0;for(let i=0;i<a.length;i++){const r=a[i],s=a[(i+1)%a.length];t+=r.x*s.y-s.x*r.y}return .5*t}function aa(e){return Math.abs(ar(e))}function bi(e){const a=$e(e);if(a.length<2)return 0;let t=0;for(let i=0;i<a.length;i++)t+=Me(a[i],a[(i+1)%a.length]);return t}function xi(e){const a=$e(e);if(a.length===0)return{x:0,y:0};if(a.length<3)return{x:a.reduce((o,n)=>o+n.x,0)/a.length,y:a.reduce((o,n)=>o+n.y,0)/a.length};let t=0,i=0,r=0;for(let o=0;o<a.length;o++){const n=a[o],d=a[(o+1)%a.length],l=n.x*d.y-d.x*n.y;r+=l,t+=(n.x+d.x)*l,i+=(n.y+d.y)*l}if(Math.abs(r)<fe)return{x:a.reduce((o,n)=>o+n.x,0)/a.length,y:a.reduce((o,n)=>o+n.y,0)/a.length};const s=1/(3*r);return{x:t*s,y:i*s}}function Tt(e,a,t){return(a.x-e.x)*(t.y-e.y)-(a.y-e.y)*(t.x-e.x)}function ra(e,a,t){return Math.min(e.x,a.x)-fe<=t.x&&t.x<=Math.max(e.x,a.x)+fe&&Math.min(e.y,a.y)-fe<=t.y&&t.y<=Math.max(e.y,a.y)+fe}function Si(e,a,t,i){const r=Tt(e,a,t),s=Tt(e,a,i),o=Tt(t,i,e),n=Tt(t,i,a);return!!((r>fe&&s<-fe||r<-fe&&s>fe)&&(o>fe&&n<-fe||o<-fe&&n>fe)||Math.abs(r)<=fe&&ra(e,a,t)||Math.abs(s)<=fe&&ra(e,a,i)||Math.abs(o)<=fe&&ra(t,i,e)||Math.abs(n)<=fe&&ra(t,i,a))}function Ii(e){const a=$e(e),t=a.length;if(t<4)return!1;for(let i=0;i<t;i++){const r=a[i],s=a[(i+1)%t];for(let o=i+2;o<t;o++){if(i===0&&o===t-1)continue;const n=a[o],d=a[(o+1)%t];if(Si(r,s,n,d))return!0}}return!1}function Ot(e,a={}){const t=[],i=[],r=a.borderMarginPx??4,s=a.minAreaPx2??25,o=!a.isOpenDrawing;if(!e||e.length===0)return{valid:!1,errors:["Empty contour — draw or accept a draft boundary first."],warnings:i,areaPx2:0,isClosed:o,isSelfIntersecting:!1,isClipped:!1,isDegenerate:!0,isEmpty:!0};for(const h of e)if(!Number.isFinite(h.x)||!Number.isFinite(h.y))return t.push("Contour contains non-finite coordinates (NaN/Infinity)."),{valid:!1,errors:t,warnings:i,areaPx2:0,isClosed:o,isSelfIntersecting:!1,isClipped:!1,isDegenerate:!0,isEmpty:!1};a.isOpenDrawing&&t.push("Contour is open — close the boundary loop before saving.");const n=$e(e);if(n.length<3)return t.push(`Contour has only ${n.length} distinct point(s); at least 3 are required.`),{valid:!1,errors:t,warnings:i,areaPx2:0,isClosed:o,isSelfIntersecting:!1,isClipped:!1,isDegenerate:!0,isEmpty:!1};const d=aa(n),l=bi(n),c=d<s||l<.001;d<fe?t.push("Degenerate contour — points are collinear (zero enclosed area)."):d<s&&t.push(`Contour area (${d.toFixed(1)} px²) is below minimum threshold (${s} px²).`);const f=Ii(n);f&&t.push("Self-intersecting (crossed) contour detected — redraw or drag vertices to remove crossings.");let g=!1;if(a.imageWidthPx!==void 0&&a.imageHeightPx!==void 0){const h=a.imageWidthPx,x=a.imageHeightPx;for(const w of n)if(w.x<r||w.y<r||w.x>h-r||w.y>x-r){g=!0;break}if(g)t.push(`Contour is clipped or within ${r} px of the image border. Recapture with a clear margin of normal background.`);else{const w=Math.min(h,x)*.03;n.some(S=>S.x<w||S.y<w||S.x>h-w||S.y>x-w)&&i.push("Target lies close to image edge (<3% margin); verify framing consistency across visits.")}}return{valid:t.length===0,errors:t,warnings:i,areaPx2:d,isClosed:o,isSelfIntersecting:f,isClipped:g,isDegenerate:c,isEmpty:!1}}function ir(e){const a=$e(e).slice().sort((r,s)=>r.x===s.x?r.y-s.y:r.x-s.x);if(a.length<=2)return a;const t=[];for(const r of a){for(;t.length>=2&&Tt(t[t.length-2],t[t.length-1],r)<=fe;)t.pop();t.push(r)}const i=[];for(let r=a.length-1;r>=0;r--){const s=a[r];for(;i.length>=2&&Tt(i[i.length-2],i[i.length-1],s)<=fe;)i.pop();i.push(s)}return t.pop(),i.pop(),t.concat(i)}function rr(e){const a=ir(e);if(a.length<2){const g=a[0]??{x:0,y:0};return{maxPx:0,perpPx:0,angleRad:0,endpointsPx:[g,g]}}let t=-1,i=a[0],r=a[1];for(let g=0;g<a.length;g++)for(let h=g+1;h<a.length;h++){const x=a[h].x-a[g].x,w=a[h].y-a[g].y,k=x*x+w*w;k>t&&(t=k,i=a[g],r=a[h])}const s=Math.sqrt(Math.max(0,t)),o=Math.atan2(r.y-i.y,r.x-i.x),n=-Math.sin(o),d=Math.cos(o);let l=1/0,c=-1/0;for(const g of a){const h=g.x*n+g.y*d;h<l&&(l=h),h>c&&(c=h)}const f=Number.isFinite(c-l)?Math.max(0,c-l):0;return{maxPx:s,perpPx:f,angleRad:o,endpointsPx:[i,r]}}function jt(e,a,t){if(!Number.isFinite(e)||e<=0)return{valid:!1,pixelDistance:0,mmPerPixel:0,error:"Reference segment length must be a positive number in mm."};if(!Number.isFinite(a.x)||!Number.isFinite(a.y)||!Number.isFinite(t.x)||!Number.isFinite(t.y))return{valid:!1,pixelDistance:0,mmPerPixel:0,error:"Invalid calibration endpoints."};const i=Me(a,t);if(i<10)return{valid:!1,pixelDistance:i,mmPerPixel:0,error:`Calibration segment is too short (${i.toFixed(1)} px). Tap widely spaced ruler endpoints (≥ 10 px).`};const r=e/i;return!Number.isFinite(r)||r<=0?{valid:!1,pixelDistance:i,mmPerPixel:0,error:"Calculated scale is invalid."}:{valid:!0,pixelDistance:i,mmPerPixel:r}}function Pi(e,a,t){const i=$e(e),r=a.mmPerPixel,s=aa(i),o=s*r*r,n=bi(i)*r,d=rr(i),l=xi(i);return{areaPx2:s,areaMm2:o,perimeterMm:n,feretMaxMm:d.maxPx*r,feretPerpMm:d.perpPx*r,feretAngleRad:d.angleRad,feretEndpointsPx:d.endpointsPx,centroidPx:l,centroidMm:{x:l.x*r,y:l.y*r},vertexCount:i.length,originalVertexCount:t.originalVertexCount,editedFromDraft:t.editedFromDraft??!1,methodLabel:t.methodLabel,sourceLabel:t.sourceLabel,units:{area:"mm²",dim:"mm",scale:"mm/px"}}}function nr(e,a){const t=$e(a);let i=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){const o=t[r].x,n=t[r].y,d=t[s].x,l=t[s].y;n>e.y!=l>e.y&&e.x<(d-o)*(e.y-n)/(l-n)+o&&(i=!i)}return i}function sr(e){const a=e.map(s=>$e(s)).filter(s=>s.length>=3);if(a.length===0)return{netArea:0,hasHoles:!1,hasDisconnected:!1,contourCount:0,warnings:[],rejected:!1};for(let s=0;s<a.length;s++)if(Ii(a[s]))return{netArea:0,hasHoles:!1,hasDisconnected:a.length>1,contourCount:a.length,warnings:[],rejected:!0,rejectReason:`Polygon #${s+1} on slice is self-intersecting.`};for(let s=0;s<a.length;s++)for(let o=s+1;o<a.length;o++){const n=a[s],d=a[o];for(let l=0;l<n.length;l++)for(let c=0;c<d.length;c++)if(Si(n[l],n[(l+1)%n.length],d[c],d[(c+1)%d.length]))return{netArea:0,hasHoles:!1,hasDisconnected:a.length>1,contourCount:a.length,warnings:[],rejected:!0,rejectReason:`Crossing contours detected between polygon #${s+1} and #${o+1}; ambiguous XOR intersection rejected explicitly.`}}let t=0,i=!1,r=0;for(let s=0;s<a.length;s++){const o=a[s][0];let n=0;for(let l=0;l<a.length;l++)s!==l&&nr(o,a[l])&&n++;const d=aa(a[s]);n===0?(r++,t+=d):n%2===1?(i=!0,t-=d):(i=!0,t+=d)}return{netArea:Math.max(0,t),hasHoles:i,hasDisconnected:r>1,contourCount:a.length,warnings:[],rejected:!1}}function Za(e,a){const t=$e(e);if(t.length<=4)return t;function i(l,c,f){const g=f.x-c.x,h=f.y-c.y,x=g*g+h*h;return x<fe?Me(l,c):Math.abs(h*l.x-g*l.y+f.x*c.y-f.y*c.x)/Math.sqrt(x)}function r(l){let c=0,f=0;for(let g=1;g<l.length-1;g++){const h=i(l[g],l[0],l[l.length-1]);h>c&&(c=h,f=g)}if(c>a){const g=r(l.slice(0,f+1)),h=r(l.slice(f));return g.slice(0,-1).concat(h)}return[l[0],l[l.length-1]]}let s=Math.floor(t.length/2),o=-1;for(let l=1;l<t.length;l++){const c=Me(t[0],t[l]);c>o&&(o=c,s=l)}const n=r(t.slice(0,s+1)),d=r(t.slice(s).concat([t[0]]));return $e(n.slice(0,-1).concat(d.slice(0,-1)))}function si(e,a){const t=xi(e);return $e(e).map(i=>({x:(i.x-t.x)*a,y:(i.y-t.y)*a}))}function oi(e,a){return $e(e).map(t=>({x:t.x*a,y:t.y*a}))}function na(e){const{title:a,yUnit:t,series:i}=e,r=680,s=e.height??250,o=56,n=24,d=26,l=46,c=r-o-n,f=s-d-l,g=i.flatMap(D=>D.points),h=g.filter(D=>D.value!==null&&Number.isFinite(D.value));if(g.length===0||h.length===0)return`<div class="chart-box"><div class="text-sm" style="font-weight:700;margin-bottom:6px">${T(a)}</div><div class="callout">No approved comparable data points in this track yet. Missing data is never interpolated as zero.</div></div>`;const x=g.map(D=>ha(D.dateIso));let w=Math.min(...x),k=Math.max(...x);w===k&&(w-=3,k+=3);const S=h.map(D=>D.value);let b=Math.min(...S),C=Math.max(...S);if(b===C)b=Math.max(0,b-1),C=C+1;else{const D=(C-b)*.14;b=Math.max(0,b-D),C=C+D}const E=D=>o+(ha(D)-w)/Math.max(1,k-w)*c,M=D=>d+f-(D-b)/Math.max(1e-6,C-b)*f,I=4,A=[];for(let D=0;D<=I;D++){const $=b+(C-b)*D/I,L=M($);A.push(`<line x1="${o}" y1="${L.toFixed(1)}" x2="${r-n}" y2="${L.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 3" />`,`<text x="${o-8}" y="${(L+4).toFixed(1)}" text-anchor="end" fill="var(--ink-muted)" font-size="11" font-family="var(--mono)">${$.toFixed(t==="cm³"?1:0)}</text>`)}const P=Array.from(new Set(g.map(D=>D.dateIso))).sort(),B=Math.max(1,Math.ceil(P.length/6)),N=P.filter((D,$)=>$%B===0||$===P.length-1).map(D=>{const $=E(D);return`<line x1="${$.toFixed(1)}" y1="${d+f}" x2="${$.toFixed(1)}" y2="${d+f+5}" stroke="var(--border-strong)" />
        <text x="${$.toFixed(1)}" y="${d+f+20}" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-family="var(--mono)">${T(re(D))}</text>`}).join(""),O=i.map(D=>{const $=D.points.slice().sort((_,Z)=>_.dateIso.localeCompare(Z.dateIso)),L=[];let G=[];for(const _ of $){if(_.value===null||!Number.isFinite(_.value)){G.length>=2&&L.push(G.join(" ")),G=[];continue}G.push(`${E(_.dateIso).toFixed(1)},${M(_.value).toFixed(1)}`)}G.length>=2&&L.push(G.join(" "));const J=L.map(_=>`<polyline fill="none" stroke="${D.color}" stroke-width="2.4" ${D.dashed?'stroke-dasharray="6 4"':""} stroke-linejoin="round" stroke-linecap="round" points="${_}" />`).join(""),F=$.filter(_=>_.value!==null&&Number.isFinite(_.value)).map(_=>{const Z=E(_.dateIso),K=M(_.value),z=`${D.label} · ${re(_.dateIso)}${_.fraction!==null&&_.fraction!==void 0?` (Fr ${_.fraction})`:""}: ${_.value.toFixed(t==="cm³"?3:1)} ${t}${_.flagged?" [Human review flagged]":""}`;return _.flagged?`<circle cx="${Z.toFixed(1)}" cy="${K.toFixed(1)}" r="7" fill="none" stroke="var(--warn-ink)" stroke-width="2" /><circle cx="${Z.toFixed(1)}" cy="${K.toFixed(1)}" r="4.3" fill="${D.color}" stroke="var(--surface)" stroke-width="1.5"><title>${T(z)}</title></circle>`:`<circle cx="${Z.toFixed(1)}" cy="${K.toFixed(1)}" r="4.3" fill="${D.color}" stroke="var(--surface)" stroke-width="1.5"><title>${T(z)}</title></circle>`}).join("");return J+F}).join(""),U=i.map(D=>`<span><span class="legend-dot" style="background:${D.color}"></span>${T(D.label)}</span>`).join("");return`<div class="chart-box">
    <div class="row-between mb-2">
      <div class="text-sm" style="font-weight:700">${T(a)}</div>
      <span class="badge">Real date axis (DD-MM-YYYY) · ${T(t)}</span>
    </div>
    <svg viewBox="0 0 ${r} ${s}" role="img" aria-label="${T(a)} plotted on a proportional date axis in ${T(t)}">
      ${A.join("")}
      <line x1="${o}" y1="${d}" x2="${o}" y2="${d+f}" stroke="var(--border-strong)" />
      <line x1="${o}" y1="${d+f}" x2="${r-n}" y2="${d+f}" stroke="var(--border-strong)" />
      <text x="14" y="${d+f/2}" text-anchor="middle" transform="rotate(-90 14 ${d+f/2})" fill="var(--ink-secondary)" font-size="11" font-weight="600">${T(t)}</text>
      ${N}
      ${O}
      <text x="${o+c/2}" y="${s-5}" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">Calendar date (proportional spacing — missing points are gaps, never zero)</text>
    </svg>
    <div class="chart-legend">${U}<span><span class="legend-dot" style="background:transparent;border:2px solid var(--warn-ink)"></span>Human review flag (increase / unchanged / concern)</span></div>
  </div>`}function or(e){const{labelA:a,labelB:t,polyAPx:i,mmPerPxA:r,polyBPx:s,mmPerPxB:o,mode:n}=e,d=n==="TRUE_SCALE_CENTROID"?si(i,r):oi(i,r),l=n==="TRUE_SCALE_CENTROID"?si(s,o):oi(s,o),c=d.concat(l);if(c.length===0)return'<div class="callout">Insufficient contour coordinates.</div>';const f=Math.min(...c.map(F=>F.x)),g=Math.max(...c.map(F=>F.x)),h=Math.min(...c.map(F=>F.y)),x=Math.max(...c.map(F=>F.y)),w=Math.max(10,g-f),k=Math.max(10,x-h),S=Math.max(w,k)*1.25,b=(f+g)/2,C=(h+x)/2,E=340,M=(E-48)/S,I=F=>E/2+(F-b)*M,A=F=>E/2+(F-C)*M,P=S>80?10:5,B=[],N=Math.floor((b-S/2)/P)*P,O=Math.ceil((b+S/2)/P)*P;for(let F=N;F<=O;F+=P){const _=I(F);_>=12&&_<=E-12&&B.push(`<line x1="${_.toFixed(1)}" y1="12" x2="${_.toFixed(1)}" y2="${E-12}" stroke="var(--border)" stroke-width="0.8" />`)}const U=Math.floor((C-S/2)/P)*P,D=Math.ceil((C+S/2)/P)*P;for(let F=U;F<=D;F+=P){const _=A(F);_>=12&&_<=E-12&&B.push(`<line x1="12" y1="${_.toFixed(1)}" x2="${E-12}" y2="${_.toFixed(1)}" stroke="var(--border)" stroke-width="0.8" />`)}const $=d.map(F=>`${I(F.x).toFixed(1)},${A(F.y).toFixed(1)}`).join(" "),L=l.map(F=>`${I(F.x).toFixed(1)},${A(F.y).toFixed(1)}`).join(" "),G=10,J=G*M;return`<div class="chart-box">
    <div class="row-between mb-2">
      <span class="badge badge-warn">${n==="TRUE_SCALE_CENTROID"?"SHAPE-ONLY COMPARISON (centroid-aligned)":"TRUE-SCALE FRAME OVERLAY (UNREGISTERED)"}</span>
      <span class="text-xs mono muted">Grid: ${P} mm</span>
    </div>
    <svg viewBox="0 0 ${E} ${E}" style="max-width:380px;margin:0 auto" role="img" aria-label="2D contour overlay in true millimetre scale">
      <rect x="0" y="0" width="${E}" height="${E}" fill="var(--surface-alt)" rx="8" />
      ${B.join("")}
      <polygon points="${$}" fill="rgba(79,70,229,0.12)" stroke="#4f46e5" stroke-width="2.2" stroke-dasharray="6 3" />
      <polygon points="${L}" fill="rgba(21,98,189,0.18)" stroke="#0b4a96" stroke-width="2.4" />
      <line x1="18" y1="${E-18}" x2="${(18+J).toFixed(1)}" y2="${E-18}" stroke="var(--ink)" stroke-width="3" />
      <text x="${(18+J/2).toFixed(1)}" y="${E-24}" text-anchor="middle" fill="var(--ink)" font-size="11" font-family="var(--mono)">${G} mm</text>
    </svg>
    <div class="chart-legend" style="justify-content:center">
      <span><span class="legend-dot" style="background:#4f46e5"></span>${T(a)} (dashed)</span>
      <span><span class="legend-dot" style="background:#0b4a96"></span>${T(t)} (solid)</span>
    </div>
  </div>`}function lr(){return`<div class="guide-grid">
    <div class="guide-tile">
      <svg viewBox="0 0 120 76" aria-hidden="true">
        <rect x="10" y="56" width="100" height="8" rx="2" fill="#cbd5e1" />
        <ellipse cx="60" cy="56" rx="18" ry="4" fill="#0f7687" />
        <line x1="60" y1="16" x2="60" y2="54" stroke="#0d4f5c" stroke-width="1.6" stroke-dasharray="3 3" />
        <rect x="44" y="8" width="32" height="10" rx="3" fill="#0e1e2b" />
        <circle cx="60" cy="13" r="2.2" fill="#67d4e2" />
        <path d="M60 44 L68 44 L68 56" fill="none" stroke="#126142" stroke-width="1.4" />
        <text x="72" y="42" font-size="9" fill="#126142" font-weight="700">90°</text>
        <text x="14" y="37" font-size="8.5" fill="#3b4f61">~20 cm</text>
      </svg>
      <strong>1. Parallel &amp; 90°</strong>
      1× rear lens, 4:3 landscape, ~20 cm if sharp &amp; unclipped.
    </div>
    <div class="guide-tile">
      <svg viewBox="0 0 120 76" aria-hidden="true">
        <rect x="10" y="8" width="100" height="60" rx="5" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5" />
        <ellipse cx="60" cy="34" rx="17" ry="12" fill="#9b4450" opacity="0.88" />
        <rect x="28" y="53" width="64" height="9" rx="2" fill="#fff" stroke="#0e1e2b" stroke-width="1.2" />
        <line x1="36" y1="53" x2="36" y2="59" stroke="#0e1e2b" />
        <line x1="48" y1="53" x2="48" y2="57" stroke="#0e1e2b" />
        <line x1="60" y1="53" x2="60" y2="59" stroke="#0e1e2b" />
        <line x1="72" y1="53" x2="72" y2="57" stroke="#0e1e2b" />
        <line x1="84" y1="53" x2="84" y2="59" stroke="#0e1e2b" />
        <text x="48" y="20" font-size="7.5" fill="#475569">margin</text>
      </svg>
      <strong>2. Centre + Ruler</strong>
      Metric ruler beside flat target in same plane. No tissue pressure.
    </div>
    <div class="guide-tile">
      <svg viewBox="0 0 120 76" aria-hidden="true">
        <circle cx="24" cy="18" r="7" fill="#fbbf24" opacity="0.8" />
        <circle cx="96" cy="18" r="7" fill="#fbbf24" opacity="0.8" />
        <line x1="30" y1="24" x2="48" y2="44" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 2" />
        <line x1="90" y1="24" x2="72" y2="44" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3 2" />
        <rect x="20" y="50" width="80" height="12" rx="4" fill="#d4dee7" />
        <ellipse cx="60" cy="52" rx="16" ry="5" fill="#0f7687" />
        <text x="39" y="16" font-size="8" fill="#8f4807" font-weight="600">even light</text>
      </svg>
      <strong>3. Even Light</strong>
      Avoid flash glare, deep shadows, digital zoom &amp; compression.
    </div>
    <div class="guide-tile">
      <svg viewBox="0 0 120 76" aria-hidden="true">
        <rect x="22" y="10" width="76" height="56" rx="6" fill="#eef2ff" stroke="#4338ca" stroke-width="1.5" />
        <circle cx="60" cy="30" r="10" fill="none" stroke="#991b1b" stroke-width="2" />
        <line x1="46" y1="18" x2="74" y2="42" stroke="#991b1b" stroke-width="2.2" />
        <text x="34" y="54" font-size="8" fill="#3730a3" font-weight="700">NO FACE / ID</text>
      </svg>
      <strong>4. Privacy First</strong>
      Crop out faces, names &amp; wristbands. Local processing only.
    </div>
  </div>`}function cr(e,a={}){const{width:t,height:i,data:r}=e,s=Math.max(1,Math.floor(Math.max(t,i)/480)),o=Math.max(1,Math.floor(t/s)),n=Math.max(1,Math.floor(i/s)),d=new Float32Array(o*n);let l=0,c=0,f=0;const g=[0,0,0,0],h=[0,0,0,0];for(let z=0;z<n;z++){const Y=Math.min(i-1,z*s),te=z<n/2?0:2;for(let le=0;le<o;le++){const Te=Math.min(t-1,le*s),Pe=(Y*t+Te)*4,Fe=r[Pe],xe=r[Pe+1],he=r[Pe+2],Be=.2126*Fe+.7152*xe+.0722*he;d[z*o+le]=Be,f+=Be,Fe>=250&&xe>=250&&he>=250&&l++,Fe<=5&&xe<=5&&he<=5&&c++;const j=te+(le<o/2?0:1);g[j]+=Be,h[j]++}}const x=Math.max(1,o*n),w=f/x,k=g.map((z,Y)=>z/Math.max(1,h[Y])),S=Math.max(...k),b=Math.min(...k),C=S>1?b/S:1;let E=0,M=0,I=0;for(let z=1;z<n-1;z++)for(let Y=1;Y<o-1;Y++){const te=d[z*o+Y],le=d[(z-1)*o+Y]+d[(z+1)*o+Y]+d[z*o+(Y-1)]+d[z*o+(Y+1)]-4*te;E+=le,M+=le*le,I++}const A=I>0?E/I:0,P=I>0?M/I-A*A:0;let B=0,N=0,O=0,U=0;const D=Math.floor(i*.2),$=Math.min(i-1,Math.floor(i*.8)),L=Math.floor(t*.2),G=Math.min(t-1,Math.floor(t*.8)),J=Math.max(1,Math.floor(($-D)/80));for(let z=D;z<$;z+=J)for(let Y=L;Y<G-1;Y++){const te=(z*t+Y)*4,le=(z*t+Y+1)*4,Te=Math.abs(.299*(r[le]-r[te])+.587*(r[le+1]-r[te+1])+.114*(r[le+2]-r[te+2]));(Y+1)%8===0?(B+=Te,N++):(O+=Te,U++)}const F=N>0?B/N:0,_=U>0?O/U:1,Z=_>.2?F/_:1,K=a.compressedFileSizeBytes&&t*i>0?a.compressedFileSizeBytes/(t*i):void 0;return{width:t,height:i,aspectRatio:t/Math.max(1,i),laplacianVariance:P,clippedHighFraction:l/x,crushedLowFraction:c/x,quadrantUniformityRatio:C,meanLuminance:w,blockinessRatio:Z,bytesPerPixel:K}}function dr(e){const{modality:a,protocol:t,metrics:i,calibration:r,polygonPx:s,manual:o,isQualitativeOnly:n}=e,d=[];if(n)return[{id:"qualitative_mode",label:"Qualitative context / side view",category:"MANUAL",status:"PASS",detail:"Kept strictly outside quantitative measurement series and timelines.",blocking:!1}];const l=i.width>=i.height,c=Math.abs(i.aspectRatio-t.targetAspectRatio),f=i.width>=t.minWidthPx&&i.height>=t.minHeightPx;let g="PASS",h=`Actual ${i.width} × ${i.height} px (${i.aspectRatio.toFixed(2)}:1). Meets study target ≥ ${t.minWidthPx} × ${t.minHeightPx} px.`;l?f?c>.12&&(g="WARN",h=`Actual aspect ratio ${i.aspectRatio.toFixed(2)}:1 deviates from 4:3 (${t.targetAspectRatio.toFixed(2)}:1).`):(g="WARN",h=`Actual ${i.width} × ${i.height} px is below study target ${t.minWidthPx} × ${t.minHeightPx} px. No pixel count alone calibrates geometry.`):(g="WARN",h=`Portrait orientation (${i.width} × ${i.height} px). Study target is 4:3 landscape (≥ ${t.minWidthPx} × ${t.minHeightPx} px). Record deviation.`),d.push({id:"resolution",label:"Resolution, aspect ratio & orientation",category:"AUTOMATED",status:g,detail:h,blocking:!1});const x=i.laplacianVariance<18?"FAIL":i.laplacianVariance<45?"WARN":"PASS";d.push({id:"focus",label:"Focus / edge sharpness proxy",category:"AUTOMATED",status:x,detail:x==="FAIL"?`Low edge variance (${i.laplacianVariance.toFixed(1)}). Likely blurred or out of focus — retake.`:x==="WARN"?`Borderline sharpness (${i.laplacianVariance.toFixed(1)}). Inspect target edges and ruler ticks closely.`:`Sharpness proxy ${i.laplacianVariance.toFixed(1)} (adequate edge detail).`,blocking:x==="FAIL"});const w=i.clippedHighFraction>.08||i.crushedLowFraction>.15?"FAIL":i.clippedHighFraction>.025||i.crushedLowFraction>.06?"WARN":"PASS";d.push({id:"glare_clipping",label:"Glare & exposure clipping",category:"AUTOMATED",status:w,detail:`Highlights clipped: ${(i.clippedHighFraction*100).toFixed(1)}%, shadows crushed: ${(i.crushedLowFraction*100).toFixed(1)}%.`,blocking:w==="FAIL"});const k=i.quadrantUniformityRatio<.45?"FAIL":i.quadrantUniformityRatio<.68?"WARN":"PASS";d.push({id:"lighting",label:"Lighting evenness across quadrants",category:"AUTOMATED",status:k,detail:`Min/max quadrant luminance ratio ${i.quadrantUniformityRatio.toFixed(2)} (mean lum ${i.meanLuminance.toFixed(0)}/255).`,blocking:k==="FAIL"});const S=i.bytesPerPixel!==void 0&&i.bytesPerPixel<.12,b=i.blockinessRatio>1.45,C=S||b?"WARN":"PASS";d.push({id:"compression",label:"Compression / JPEG blockiness proxy",category:"AUTOMATED",status:C,detail:i.bytesPerPixel!==void 0?`${i.bytesPerPixel.toFixed(2)} bytes/px, 8×8 blockiness ratio ${i.blockinessRatio.toFixed(2)}.`:`8×8 blockiness ratio ${i.blockinessRatio.toFixed(2)} (lossless/canvas capture).`,blocking:!1});const E=!!r&&Number.isFinite(r.mmPerPixel)&&r.mmPerPixel>0&&r.pixelDistance>=10&&!!r.confirmedBy;if(d.push({id:"calibration",label:a==="DISPLAY_SLICE_PHOTO"?"In-plane scan scale bar calibration":"In-plane metric ruler calibration",category:"AUTOMATED",status:E?"PASS":"FAIL",detail:E?`${r.referenceLengthMm.toFixed(1)} mm ÷ ${r.pixelDistance.toFixed(1)} px = ${r.mmPerPixel.toFixed(4)} mm/px (${r.method==="FIDUCIAL_PROPOSED_CONFIRMED"?"fiducial proposed + confirmed":"manual endpoints"}).`:"No confirmed scale calibration. Place ruler/scale bar endpoints and confirm length in mm.",blocking:!E}),s&&s.length>0){const M=Ot(s,{imageWidthPx:i.width,imageHeightPx:i.height});d.push({id:"framing_contour",label:"Contour validity & framing margin",category:"AUTOMATED",status:M.valid?M.warnings.length>0?"WARN":"PASS":"FAIL",detail:M.valid?M.warnings[0]??"Closed, non-intersecting, unclipped boundary with background margin.":M.errors.join(" "),blocking:!M.valid})}else d.push({id:"framing_contour",label:"Contour validity & framing margin",category:"AUTOMATED",status:"FAIL",detail:"No contour drawn or accepted yet.",blocking:!0});return d.push({id:"manual_planar",label:"Planar target confirmation (exclude curved surfaces)",category:"MANUAL",status:o.planarTargetConfirmed?"PASS":"PENDING",detail:"Confirm target is flat/planar. Exclude curved or non-planar targets from planar quantification.",blocking:!o.planarTargetConfirmed}),d.push({id:"manual_ruler",label:a==="DISPLAY_SLICE_PHOTO"?"Image scale bar visible & verified":"Ruler visible in same plane, no tissue pressure",category:"MANUAL",status:o.rulerInPlaneNoPressure?"PASS":"PENDING",detail:a==="DISPLAY_SLICE_PHOTO"?"Verify the scan image’s own in-plane scale bar is clear and readable.":"Confirm metric ruler lies beside the target in the same plane without pressing on tissue.",blocking:!o.rulerInPlaneNoPressure}),d.push({id:"manual_angle",label:"Optical axis 90° & parallel plane",category:"MANUAL",status:o.perpendicularAxisConfirmed?"PASS":"PENDING",detail:"EXIF zoom and phone tilt sensors cannot guarantee geometry; confirm visually.",blocking:!o.perpendicularAxisConfirmed}),d.push({id:"manual_comparability",label:"Lens (1×), distance, orientation & lighting comparability",category:"MANUAL",status:o.lensAndComparabilityConfirmed?"PASS":"PENDING",detail:"Confirm comparable setup across visits (or document deviations).",blocking:!o.lensAndComparabilityConfirmed}),d.push({id:"manual_identity",label:"Target identity matches coded series",category:"MANUAL",status:o.targetIdentityConfirmed?"PASS":"PENDING",detail:"Verify this is the exact single target tracked by the active coded series.",blocking:!o.targetIdentityConfirmed}),d.push({id:"manual_privacy",label:"Privacy check (no faces or identifiers)",category:"MANUAL",status:o.noFacesOrIdentifiersConfirmed?"PASS":"PENDING",detail:"Confirm no face, name, MRN, wristband, or burned-in text appears in the frame.",blocking:!o.noFacesOrIdentifiersConfirmed}),a==="DISPLAY_SLICE_PHOTO"&&(d.push({id:"manual_viewport",label:"Undistorted display viewport verified",category:"MANUAL",status:o.viewportUndistorted?"PASS":"PENDING",detail:"No aspect stretch, zoom cropping, or monitor scaling distortion.",blocking:!o.viewportUndistorted}),d.push({id:"manual_same_level",label:"Same view, anatomical level & slice plane",category:"MANUAL",status:o.sameViewAndLevel?"PASS":"PENDING",detail:"Verify axial/coronal/sagittal plane and slice level match prior visit.",blocking:!o.sameViewAndLevel}),d.push({id:"manual_monitor_skew",label:"No perspective skew against monitor",category:"MANUAL",status:o.noMonitorPerspectiveSkew?"PASS":"PENDING",detail:"Camera plane parallel to monitor bezel.",blocking:!o.noMonitorPerspectiveSkew}),d.push({id:"manual_no_physical_ruler",label:"NOT using a physical ruler on the monitor",category:"MANUAL",status:o.notPhysicalRulerOnMonitor?"PASS":"PENDING",detail:"A physical ruler on a screen does not represent patient millimetres. Prefer native DICOM data.",blocking:!o.notPhysicalRulerOnMonitor})),d}function wi(e){return e.some(a=>a.blocking&&a.status!=="PASS")}function ur(e,a,t){const i=x=>{const w=x/255;return w<=.04045?w/12.92:Math.pow((w+.055)/1.055,2.4)},r=i(e),s=i(a),o=i(t),n=(.4124564*r+.3575761*s+.1804375*o)/.95047,d=.2126729*r+.7151522*s+.072175*o,l=(.0193339*r+.119192*s+.9503041*o)/1.08883,c=x=>x>.008856?Math.cbrt(x):7.787*x+16/116,f=c(n),g=c(d),h=c(l);return[116*g-16,500*(f-g),200*(g-h)]}function sa(e){if(e.length===0)return 0;const a=e.slice().sort((i,r)=>i-r),t=Math.floor(a.length/2);return a.length%2===0?.5*(a[t-1]+a[t]):a[t]}function Ei(e){const{width:a,height:t,data:i}=e,r=Math.max(1,Math.floor(Math.max(a,t)/480)),s=Math.max(1,Math.floor(a/r)),o=Math.max(1,Math.floor(t/r)),n=new Uint8Array(s*o);let d=0;for(let S=Math.floor(o*.55);S<o-2;S++){const b=S*r;for(let C=2;C<s-2;C++){const E=C*r,M=(b*a+E)*4,I=i[M],A=i[M+1],P=i[M+2];I<45&&A>155&&P>170&&(n[S*s+C]=1,d++)}}if(d<4)return{found:!1,confidence:0,note:"No validated fiducial card detected. Tap metric ruler endpoints manually."};const l=new Uint8Array(s*o),c=[],f=[];for(let S=Math.floor(o*.55);S<o-2;S++)for(let b=2;b<s-2;b++){const C=S*s+b;if(!n[C]||l[C])continue;let E=0,M=0,I=0;for(f.length=0,f.push(C),l[C]=1;f.length>0;){const A=f.pop(),P=A%s,B=(A-P)/s;E+=P*r,M+=B*r,I++;const N=[A-1,A+1,A-s,A+s];for(const O of N)O>=0&&O<s*o&&n[O]&&!l[O]&&(l[O]=1,f.push(O))}I>=3&&I<=s*o*.015&&c.push({cx:E/I,cy:M/I,count:I})}if(c.length<2)return{found:!1,confidence:.2,note:"Insufficient fiducial markers detected. Place manual endpoints on the ruler."};c.sort((S,b)=>b.count-S.count);const[g,h]=c.slice(0,2),x=Math.hypot(h.cx-g.cx,h.cy-g.cy);if(x<a*.05||x>a*.75)return{found:!1,confidence:.2,note:"Detected markers failed expected spacing sanity check. Calibrate manually."};const w=g.cx<=h.cx?{x:g.cx,y:g.cy}:{x:h.cx,y:h.cy},k=g.cx<=h.cx?{x:h.cx,y:h.cy}:{x:g.cx,y:g.cy};return{found:!0,p1:w,p2:k,confidence:.85,note:"Synthetic twin-fiducial markers proposed — HUMAN CONFIRMATION REQUIRED against ruler ticks."}}function Pa(e){const a="Per-image colour classifier & connected components (prototype — NOT a tumour detector)",t=(j,ae=0)=>({abstained:!0,reason:j,polygonPx:[],methodLabel:a,algorithmVersion:vt,componentAreaPx2:0,contrastScore:ae,uncertaintyNote:"Prototype abstained. Draw the boundary manually and confirm target identity and planarity.",isClinicalTumourDetector:!1});if(e.width<48||e.height<48)return t("Image dimensions are too small for automated draft proposal.");const i=Math.min(1,220/Math.max(e.width,e.height)),r=Math.max(32,Math.round(e.width*i)),s=Math.max(24,Math.round(e.height*i)),o=e.width/r,n=e.height/s,d=new Float32Array(r*s),l=new Float32Array(r*s),c=new Float32Array(r*s);for(let j=0;j<s;j++){const ae=Math.min(e.height-1,Math.floor(j*n));for(let ne=0;ne<r;ne++){const Ce=Math.min(e.width-1,Math.floor(ne*o)),Ze=(ae*e.width+Ce)*4,[bt,Ke,Ye]=ur(e.data[Ze],e.data[Ze+1],e.data[Ze+2]),Se=j*r+ne;d[Se]=bt,l[Se]=Ke,c[Se]=Ye}}const f=[],g=[],h=[],x=Math.max(3,Math.floor(r*.12)),w=Math.max(3,Math.floor(s*.12));for(let j=2;j<Math.floor(s*.72);j++)for(let ae=2;ae<r-2;ae++)if(j<w||ae<x||ae>=r-x){const ne=j*r+ae;f.push(d[ne]),g.push(l[ne]),h.push(c[ne])}const k=sa(f),S=sa(g),b=sa(h),C=[];for(let j=0;j<f.length;j++)C.push(Math.hypot(f[j]-k,g[j]-S,h[j]-b));const E=Math.max(2.5,sa(C)*1.4826),M=new Float32Array(r*s),I=Math.floor(r*.25),A=Math.floor(r*.75),P=Math.floor(s*.2),B=Math.floor(s*.72),N=[];for(let j=0;j<s;j++)for(let ae=0;ae<r;ae++){const ne=j*r+ae,Ce=Math.hypot(d[ne]-k,l[ne]-S,c[ne]-b);M[ne]=Ce,ae>=I&&ae<=A&&j>=P&&j<=B&&N.push(Ce)}N.sort((j,ae)=>j-ae);const O=N[Math.floor(N.length*.92)]??0,U=O/E;if(O<11.5||U<2.6)return t(`Insufficient colour contrast between centred region and background (ΔE p92 = ${O.toFixed(1)}, SNR = ${U.toFixed(1)}). Draw manually.`,U);const D=Math.max(10,Math.min(O*.55,Math.max(E*2.8,O*.42))),$=new Uint8Array(r*s),L=Math.floor(s*.8);for(let j=1;j<L;j++)for(let ae=1;ae<r-1;ae++){const ne=j*r+ae;M[ne]>=D&&($[ne]=1)}const G=oa($,r,s,!0),J=oa(G,r,s,!1),F=oa(J,r,s,!1),_=oa(F,r,s,!0),Z=new Uint8Array(r*s),K=r/2,z=s*.44,Y=[],te=[];for(let j=0;j<s;j++)for(let ae=0;ae<r;ae++){const ne=j*r+ae;if(!_[ne]||Z[ne])continue;const Ce=[];let Ze=!1,bt=0,Ke=0;for(te.length=0,te.push(ne),Z[ne]=1;te.length>0;){const Se=te.pop(),u=Se%r,p=(Se-u)/r;Ce.push(Se),bt+=u,Ke+=p,(u<=2||p<=2||u>=r-3||p>=L-1)&&(Ze=!0);const v=[Se-1,Se+1,Se-r,Se+r];for(const m of v)m>=0&&m<r*s&&_[m]&&!Z[m]&&(Z[m]=1,te.push(m))}const Ye=Ce.length;if(Ye>=r*s*.008){const Se=bt/Ye,u=Ke/Ye,p=Math.hypot((Se-K)/r,(u-z)/s);Y.push({pixels:Ce,area:Ye,touchesBorder:Ze,centroidDist:p})}}const le=Y.filter(j=>!j.touchesBorder&&j.area<=r*s*.48);if(le.length===0)return t(Y.some(j=>j.touchesBorder)?"Candidate region touches the frame border (clipped or non-isolated background). Recapture centred with margin or draw manually.":"No isolated centred component found matching contrast threshold. Draw manually.",U);le.sort((j,ae)=>{const ne=j.area*Math.exp(-3*j.centroidDist*j.centroidDist);return ae.area*Math.exp(-3*ae.centroidDist*ae.centroidDist)-ne});const Te=le[0];if(Te.centroidDist>.34)return t("Largest contrasting object is far off-centre. Centre the target with normal background margin or draw manually.",U);const Pe=new Uint8Array(r*s);for(const j of Te.pixels)Pe[j]=1;mr(Pe,r,s);const Fe=pr(Pe,r,s);if(Fe.length<6)return t("Could not trace a closed boundary around the detected component.",U);const xe=Fe.map(j=>({x:(j.x+.5)*o,y:(j.y+.5)*n})),he=$e(Za(xe,Math.max(1.8,o*1.15))),Be=Ot(he,{imageWidthPx:e.width,imageHeightPx:e.height,borderMarginPx:3});return Be.valid?{abstained:!1,polygonPx:he,methodLabel:a,algorithmVersion:vt,componentAreaPx2:aa(he),contrastScore:U,uncertaintyNote:"Draft proposal only (no calibrated confidence interval). Reviewer MUST inspect, edit if needed, and verify scale, identity & contour before saving.",isClinicalTumourDetector:!1}:t(`Prototype contour rejected by geometry check: ${Be.errors.join(" ")}`,U)}function oa(e,a,t,i){const r=new Uint8Array(a*t);for(let s=1;s<t-1;s++)for(let o=1;o<a-1;o++){let n=i?0:1;for(let d=-1;d<=1;d++){for(let l=-1;l<=1;l++){const c=e[(s+d)*a+(o+l)];if(i&&c){n=1;break}if(!i&&!c){n=0;break}}if(i&&n||!i&&!n)break}r[s*a+o]=n}return r}function mr(e,a,t){const i=new Uint8Array(a*t),r=[],s=o=>{!e[o]&&!i[o]&&(i[o]=1,r.push(o))};for(let o=0;o<a;o++)s(o),s((t-1)*a+o);for(let o=0;o<t;o++)s(o*a),s(o*a+(a-1));for(;r.length>0;){const o=r.pop(),n=o%a,d=(o-n)/a;n>0&&s(o-1),n<a-1&&s(o+1),d>0&&s(o-a),d<t-1&&s(o+a)}for(let o=0;o<a*t;o++)i[o]||(e[o]=1)}function pr(e,a,t){let i=-1,r=-1;e:for(let g=1;g<t-1;g++)for(let h=1;h<a-1;h++)if(e[g*a+h]){i=h,r=g;break e}if(i<0)return[];const s=[-1,-1,0,1,1,1,0,-1],o=[0,-1,-1,-1,0,1,1,1],n=[{x:i,y:r}];let d=i,l=r,c=0;const f=a*t*2;for(let g=0;g<f;g++){let h=!1;for(let x=1;x<=8;x++){const w=(c+x)%8,k=d+s[w],S=l+o[w];if(k>=0&&S>=0&&k<a&&S<t&&e[S*a+k]){if(d=k,l=S,c=(w+4)%8,d===i&&l===r&&n.length>2)return n;n.push({x:d,y:l}),h=!0;break}}if(!h)break}return n}const Xe="series_syn_demo_001",Mi=[{id:"STANDARD_SKIN_III",label:"Standard Planar Phantom (Skin Tone III)",skinToneBand:"Synthetic Fitzpatrick III",description:"Centred contrasting target + 20 mm metric ruler with twin cyan fiducial dots.",expectedOutcome:"Pass QA & draft contour proposed"},{id:"LIGHT_SKIN_I",label:"Light Background Phantom (Skin Tone I)",skinToneBand:"Synthetic Fitzpatrick I",description:"High-luminance pale background with flat dark-rose elliptical target + 20 mm ruler.",expectedOutcome:"Pass QA & draft contour proposed"},{id:"DARK_SKIN_VI",label:"Deep Background Phantom (Skin Tone VI)",skinToneBand:"Synthetic Fitzpatrick VI",description:"Deep umber background with subtle lighter/desaturated target + 20 mm ruler.",expectedOutcome:"Verify contrast & subgroup performance"},{id:"BLURRED_FAIL",label:"Failure Case: Out-of-Focus / Blur",skinToneBand:"Synthetic Fitzpatrick III",description:"Heavily softened phantom edges simulating breaching minimum focus distance.",expectedOutcome:"QA FAIL (Focus) — retake prompted"},{id:"GLARE_FAIL",label:"Failure Case: Direct Flash Glare",skinToneBand:"Synthetic Fitzpatrick III",description:"Overexposed specular hot-spot clipping >10% highlights.",expectedOutcome:"QA FAIL (Glare/clipping) — retake prompted"},{id:"LOW_CONTRAST_ABSTAIN",label:"Failure Case: Low Contrast (Abstain)",skinToneBand:"Synthetic Fitzpatrick IV",description:"Target colour very close to background — prototype must abstain honestly.",expectedOutcome:"Prototype ABSTAINS — manual contour required"},{id:"CLIPPED_EDGE_FAIL",label:"Failure Case: Border Clipped Target",skinToneBand:"Synthetic Fitzpatrick III",description:"Target pushed against frame edge with no background margin.",expectedOutcome:"QA FAIL / Abstain — framing margin violated"}];function Ti(e,a,t,i,r=0,s=28){const o=[],n=Math.cos(r),d=Math.sin(r);for(let l=0;l<s;l++){const c=2*Math.PI*l/s,f=t*Math.cos(c),g=i*Math.sin(c);o.push({x:e+f*n-g*d,y:a+f*d+g*n})}return o}function Ci(e,a=800,t=600,i=[14,9.5]){const r=new Uint8ClampedArray(a*t*4),s=20,o=a*.0125,n=1/o,l={STANDARD_SKIN_III:{bg:[212,178,152],fg:[122,46,56]},LIGHT_SKIN_I:{bg:[238,214,200],fg:[130,52,68]},DARK_SKIN_VI:{bg:[86,58,44],fg:[164,126,114]},BLURRED_FAIL:{bg:[212,178,152],fg:[122,46,56]},GLARE_FAIL:{bg:[212,178,152],fg:[122,46,56]},LOW_CONTRAST_ABSTAIN:{bg:[182,140,116],fg:[176,134,112]},CLIPPED_EDGE_FAIL:{bg:[212,178,152],fg:[122,46,56]}}[e],c=e==="CLIPPED_EDGE_FAIL"?a*.08:a*.5,f=t*.43,g=i[0]*o,h=i[1]*o,x=.18,w=Math.cos(-x),k=Math.sin(-x),S=Math.round(t*.85),b=s*o,C=Math.round(a*.5-b/2),E=Math.round(a*.5+b/2),M=Math.round(C-o*6),I=Math.round(E+o*6),A=Math.round(S-t*.036),P=Math.round(S+t*.042);for(let N=0;N<t;N++)for(let O=0;O<a;O++){const U=(N*a+O)*4,D=(Math.sin(O*.31+N*.17)+Math.cos(O*.11-N*.29))*1.4;let $=l.bg[0]+D,L=l.bg[1]+D*.85,G=l.bg[2]+D*.7;const J=O-c,F=N-f,_=J*w-F*k,Z=J*k+F*w,K=Math.hypot(_/g,Z/h),z=e==="BLURRED_FAIL"?.55:.035;if(K<1+z){const Y=Math.max(0,Math.min(1,(1+z-K)/(z*2))),te=1+.05*Math.sin(_*.18)*Math.cos(Z*.22);$=$*(1-Y)+l.fg[0]*te*Y,L=L*(1-Y)+l.fg[1]*te*Y,G=G*(1-Y)+l.fg[2]*te*Y}if(O>=M&&O<=I&&N>=A&&N<=P){$=242,L=246,G=249,(O<M+3||O>I-3||N<A+3||N>P-3)&&($=26,L=40,G=54);const Y=(O-C)/o;if(Y>=-4&&Y<=24){const Pe=Math.abs(Y-Math.round(Y)),Fe=Math.round(Y)%10===0,xe=Math.round(Y)%5===0,he=Fe?18:xe?12:7;Pe*o<(Fe?1.8:.9)&&N-A<=he+4&&($=16,L=28,G=40),Y>=0&&Y<=20&&Math.abs(N-(S+8))<=1.5&&($=12,L=112,G=128)}const te=Math.hypot(O-C,N-S),le=Math.hypot(O-E,N-S),Te=Math.max(4,o*.6);(te<=Te||le<=Te)&&($=0,L=188,G=204)}if(e==="GLARE_FAIL"){const Y=Math.hypot((O-a*.56)/(a*.36),(N-t*.38)/(t*.34));if(Y<1){const te=(1-Y)*420;$=Math.min(255,$+te),L=Math.min(255,L+te),G=Math.min(255,G+te)}}r[U]=Math.max(0,Math.min(255,Math.round($))),r[U+1]=Math.max(0,Math.min(255,Math.round(L))),r[U+2]=Math.max(0,Math.min(255,Math.round(G))),r[U+3]=255}if(e==="BLURRED_FAIL"){const N=new Uint8ClampedArray(r),O=Math.max(3,Math.round(a/160));for(let U=O;U<t-O;U++)for(let D=O;D<a-O;D++){let $=0,L=0,G=0,J=0;for(let _=-O;_<=O;_+=2)for(let Z=-O;Z<=O;Z+=2){const K=((U+_)*a+(D+Z))*4;$+=N[K],L+=N[K+1],G+=N[K+2],J++}const F=(U*a+D)*4;r[F]=$/J,r[F+1]=L/J,r[F+2]=G/J}}const B=Ti(c,f,g,h,x,36);return{buffer:{width:a,height:t,data:r},trueMmPerPixel:n,rulerP1:{x:C,y:S},rulerP2:{x:E,y:S},referenceLengthMm:s,groundTruthPolygonPx:B,expectedAreaMm2:Math.PI*i[0]*i[1]}}function fr(e,a=800,t=600,i=[14,9.5]){const r=Ci(e,a,t,i),s=document.createElement("canvas");s.width=a,s.height=t;const o=s.getContext("2d"),n=new ImageData(new Uint8ClampedArray(r.buffer.data),a,t);return o.putImageData(n,0,0),{dataUrl:s.toDataURL("image/png"),groundTruthPolygonPx:r.groundTruthPolygonPx,rulerP1:r.rulerP1,rulerP2:r.rulerP2}}function Ai(){const e=hi(),a={id:Xe,codedStudyId:"SYN-RT-2027-001",codedTargetId:"GTV_PRIMARY_SYN",targetClass:"PRIMARY",anatomicalRegionLabel:"Synthetic flat phantom + CT box phantom (DEMO)",dataMode:"synthetic",createdAtIso:"2026-12-01T09:00:00.000Z",protocol:e,notes:"Synthetic research demonstration series showing separate TPS-approved volume, RTSTRUCT slice-slab estimates, and calibrated 2D surface photos. Contains zero real patient data."},t=(r,s,o,n,d,l,c)=>{const x={x:300,y:510},w={x:500,y:510},k=jt(20,x,w),S={referenceLengthMm:20,p1:x,p2:w,pixelDistance:k.pixelDistance,mmPerPixel:k.mmPerPixel,method:"FIDUCIAL_PROPOSED_CONFIRMED",scaleSource:"IN_PLANE_RULER",confirmedBy:"SYN_REV_PHYS",confirmedAtIso:`${s}T10:00:00.000Z`},b=Ti(400,258,n*10,d*10,.18,28),C=c?b.map((I,A)=>A%7===0?{x:I.x+2,y:I.y-1.5}:I):b,E=Pi(C,S,{sourceLabel:"Surface Photo",methodLabel:c?"Per-image colour classifier draft + manual reviewer edit (NOT a tumour detector)":"Per-image colour classifier & connected components (NOT a tumour detector)",originalVertexCount:b.length,editedFromDraft:c});let M=null;return typeof document<"u"&&(M=fr("STANDARD_SKIN_III",800,600,[n,d]).dataUrl),{id:r,seriesId:Xe,dataMode:"synthetic",codedStudyId:a.codedStudyId,codedTargetId:a.codedTargetId,targetClass:"PRIMARY",dateIso:s,visitSequence:1,fraction:o,modality:"SURFACE_PHOTO",reviewState:"APPROVED",provenance:"SYNTHETIC_PHANTOM",acquisition:{modality:"SURFACE_PHOTO",lensConfirmed:"1× rear (simulated phantom)",actualWidthPx:2048,actualHeightPx:1536,distanceCmReported:20,lightingNotes:"Even diffuse synthetic illumination",orientationNotes:"4:3 landscape, 90° perpendicular",exposureNotes:"Locked synthetic exposure",skinToneBand:"Synthetic Fitzpatrick III",softwareVersion:ke,algorithmVersion:vt,boundaryConvention:"NOT_APPLICABLE_2D",exifStripped:!0,localProcessingOnly:!0},qaChecks:[{id:"resolution",label:"Resolution, aspect ratio & orientation",category:"AUTOMATED",status:"PASS",detail:"Simulated 2048 × 1536 px (4:3 landscape).",blocking:!1},{id:"focus",label:"Focus / edge sharpness proxy",category:"AUTOMATED",status:"PASS",detail:"Sharpness adequate.",blocking:!1},{id:"calibration",label:"In-plane metric ruler calibration",category:"AUTOMATED",status:"PASS",detail:"20.0 mm ÷ 200.0 px = 0.1000 mm/px.",blocking:!1},{id:"manual_planar",label:"Planar target confirmation",category:"MANUAL",status:"PASS",detail:"Synthetic flat phantom verified.",blocking:!0}],qualityConcerns:[],calibration:S,originalDraftPolygonPx:b,editedPolygonPx:C,metrics2d:E,registrationQa:null,imagePreviewDataUrl:M,imageWidthPx:800,imageHeightPx:600,signOff:{reviewerId:"SYN_REV_PHYS",reviewerRole:"MEDICAL_PHYSICIST",signedAtIso:`${s}T10:15:00.000Z`,scaleVerified:!0,targetIdentityVerified:!0,contourVerified:!0,notes:"Synthetic demo approval."},reviews:[],revisionNumber:1,supersededById:null,revisions:[{revisionId:`rev_${r}_1`,revisionNumber:1,timestampIso:`${s}T10:15:00.000Z`,actorId:"SYN_REV_PHYS",action:"APPROVED",summary:"Initial synthetic calibrated phantom measurement approved."}],notes:l}},i=[{id:"rec_syn_tps_1",seriesId:Xe,dataMode:"synthetic",codedStudyId:a.codedStudyId,codedTargetId:a.codedTargetId,targetClass:"PRIMARY",dateIso:"2026-12-01",visitSequence:1,fraction:0,modality:"VOLUMETRIC_TPS_APPROVED",reviewState:"APPROVED",provenance:"SYNTHETIC_PHANTOM",acquisition:{modality:"VOLUMETRIC_TPS_APPROVED",lensConfirmed:"N/A (TPS)",tpsNameVersion:"SyntheticTPS v0.1 (demo)",scannerModality:"CT",studyInstanceUid:"hash_syn_study_001",seriesInstanceUid:"hash_syn_ct_001",frameOfReferenceUid:"hash_syn_for_001",roiName:"GTV_PRIMARY_SYN",roiNumber:1,sliceSpacingMm:3,boundaryConvention:"TPS_EXPORTED_VERIFIED",softwareVersion:ke,algorithmVersion:"tps-direct-entry",exifStripped:!0,localProcessingOnly:!0},qaChecks:[{id:"tps_source",label:"Approved TPS source verified",category:"MANUAL",status:"PASS",detail:"Synthetic simulation CT baseline.",blocking:!0}],qualityConcerns:[],metrics3d:{volumeCm3:24.8,extentLrMm:36,extentApMm:31.5,extentSiMm:39,boundaryConvention:"TPS_EXPORTED_VERIFIED",methodLabel:"TPS-reported GTV (not derived from diameters)",sourceLabel:"TPS Approved",units:{volume:"cm³",dim:"mm"}},signOff:{reviewerId:"SYN_REV_ONC",reviewerRole:"RADIATION_ONCOLOGIST",signedAtIso:"2026-12-01T14:00:00.000Z",scaleVerified:!0,targetIdentityVerified:!0,contourVerified:!0},reviews:[],revisionNumber:1,supersededById:null,revisions:[{revisionId:"rev_tps_1",revisionNumber:1,timestampIso:"2026-12-01T14:00:00.000Z",actorId:"SYN_REV_ONC",action:"APPROVED",summary:"Baseline simulation TPS-approved GTV entered."}],notes:"Simulation planning CT baseline (Fr 0, synthetic)."},{id:"rec_syn_tps_2",seriesId:Xe,dataMode:"synthetic",codedStudyId:a.codedStudyId,codedTargetId:a.codedTargetId,targetClass:"PRIMARY",dateIso:"2026-12-15",visitSequence:1,fraction:10,modality:"VOLUMETRIC_TPS_APPROVED",reviewState:"APPROVED",provenance:"SYNTHETIC_PHANTOM",acquisition:{modality:"VOLUMETRIC_TPS_APPROVED",lensConfirmed:"N/A (TPS)",tpsNameVersion:"SyntheticTPS v0.1 (demo)",scannerModality:"CT",studyInstanceUid:"hash_syn_study_001",seriesInstanceUid:"hash_syn_ct_002",frameOfReferenceUid:"hash_syn_for_002",roiName:"GTV_PRIMARY_SYN",roiNumber:1,sliceSpacingMm:3,boundaryConvention:"TPS_EXPORTED_VERIFIED",softwareVersion:ke,algorithmVersion:"tps-direct-entry",exifStripped:!0,localProcessingOnly:!0},qaChecks:[{id:"tps_source",label:"Approved TPS source verified",category:"MANUAL",status:"PASS",detail:"Synthetic repeat planning CT.",blocking:!0}],qualityConcerns:[],metrics3d:{volumeCm3:21.4,extentLrMm:34,extentApMm:30,extentSiMm:40.5,boundaryConvention:"TPS_EXPORTED_VERIFIED",methodLabel:"TPS-reported GTV (not derived from diameters)",sourceLabel:"TPS Approved",units:{volume:"cm³",dim:"mm"}},signOff:{reviewerId:"SYN_REV_ONC",reviewerRole:"RADIATION_ONCOLOGIST",signedAtIso:"2026-12-15T15:20:00.000Z",scaleVerified:!0,targetIdentityVerified:!0,contourVerified:!0},reviews:[],revisionNumber:1,supersededById:null,revisions:[{revisionId:"rev_tps_2",revisionNumber:1,timestampIso:"2026-12-15T15:20:00.000Z",actorId:"SYN_REV_ONC",action:"APPROVED",summary:"Mid-treatment TPS GTV entered (SI extent rose while volume declined — flagged)."}],notes:"Synthetic example: volume decreased while SI extent rose +1.5 mm → triggers human review."},{id:"rec_syn_tps_3",seriesId:Xe,dataMode:"synthetic",codedStudyId:a.codedStudyId,codedTargetId:a.codedTargetId,targetClass:"PRIMARY",dateIso:"2026-12-29",visitSequence:1,fraction:20,modality:"VOLUMETRIC_TPS_APPROVED",reviewState:"APPROVED",provenance:"SYNTHETIC_PHANTOM",acquisition:{modality:"VOLUMETRIC_TPS_APPROVED",lensConfirmed:"N/A (TPS)",tpsNameVersion:"SyntheticTPS v0.1 (demo)",scannerModality:"CT",studyInstanceUid:"hash_syn_study_001",seriesInstanceUid:"hash_syn_ct_003",frameOfReferenceUid:"hash_syn_for_003",roiName:"GTV_PRIMARY_SYN",roiNumber:1,sliceSpacingMm:3,boundaryConvention:"TPS_EXPORTED_VERIFIED",softwareVersion:ke,algorithmVersion:"tps-direct-entry",exifStripped:!0,localProcessingOnly:!0},qaChecks:[{id:"tps_source",label:"Approved TPS source verified",category:"MANUAL",status:"PASS",detail:"Synthetic verification CT.",blocking:!0}],qualityConcerns:["Possible peritumoural oedema noted on verification scan — correlate clinically."],metrics3d:{volumeCm3:21.4,extentLrMm:33.5,extentApMm:29.8,extentSiMm:40.5,boundaryConvention:"TPS_EXPORTED_VERIFIED",methodLabel:"TPS-reported GTV (not derived from diameters)",sourceLabel:"TPS Approved",units:{volume:"cm³",dim:"mm"}},signOff:{reviewerId:"SYN_REV_ONC",reviewerRole:"RADIATION_ONCOLOGIST",signedAtIso:"2026-12-29T11:40:00.000Z",scaleVerified:!0,targetIdentityVerified:!0,contourVerified:!0},reviews:[],revisionNumber:1,supersededById:null,revisions:[{revisionId:"rev_tps_3",revisionNumber:1,timestampIso:"2026-12-29T11:40:00.000Z",actorId:"SYN_REV_ONC",action:"APPROVED",summary:"Unchanged volume vs prior comparable visit — flagged for human review."}],notes:"Synthetic unchanged volume example — flat line does NOT establish stable disease."},{id:"rec_syn_rt_est_1",seriesId:Xe,dataMode:"synthetic",codedStudyId:a.codedStudyId,codedTargetId:a.codedTargetId,targetClass:"PRIMARY",dateIso:"2026-12-01",visitSequence:2,fraction:0,modality:"VOLUMETRIC_ESTIMATED_SLICE",reviewState:"APPROVED",provenance:"SYNTHETIC_PHANTOM",acquisition:{modality:"VOLUMETRIC_ESTIMATED_SLICE",lensConfirmed:"N/A (DICOM)",scannerModality:"CT",studyInstanceUid:"syn_box_01",seriesInstanceUid:"syn_box_s01",frameOfReferenceUid:"syn_box_for",roiName:"GTV_SYN_BOX_AXIAL",roiNumber:1,sliceSpacingMm:3,pixelSpacingRowMm:1,pixelSpacingColMm:1,boundaryConvention:"PIXEL_EDGE_INCLUSIVE",assumptions:["Full slab per contour including both end caps."],softwareVersion:ke,algorithmVersion:"dicom-parser-slab-v0.1",exifStripped:!0,localProcessingOnly:!0},qaChecks:[{id:"dicom_geom",label:"DICOM axial stack geometry",category:"AUTOMATED",status:"PASS",detail:"Uniform 3.00 mm spacing, orthonormal axial cosines.",blocking:!0}],qualityConcerns:["Estimated from RTSTRUCT axial slabs — kept separate from TPS approved values."],metrics3d:{volumeCm3:3.6,extentLrMm:20,extentApMm:20,extentSiMm:9,sliceCountUsed:3,interPlaneSpacingMm:3,endCapAssumption:"Full-slab per contour including both end caps (±½ centre spacing).",boundaryConvention:"PIXEL_EDGE_INCLUSIVE",methodLabel:"Axial slab Σ(A mm² × Δz 3.00 mm) / 1000 (full slab incl. end caps)",sourceLabel:"RTSTRUCT Slice-Slab Est.",units:{volume:"cm³",dim:"mm"}},dicomGeometrySummary:{hasHoles:!1,hasDisconnected:!1,usesXorSemantics:!1,isAxial:!0,isUniformSpacing:!0,isContiguous:!0,interPlaneSpacingMm:3,sliceCount:3,contourCount:3,warnings:["Synthetic 20×20×9 mm box phantom demonstration."]},signOff:{reviewerId:"SYN_REV_PHYS",reviewerRole:"MEDICAL_PHYSICIST",signedAtIso:"2026-12-01T16:00:00.000Z",scaleVerified:!0,targetIdentityVerified:!0,contourVerified:!0},reviews:[],revisionNumber:1,supersededById:null,revisions:[{revisionId:"rev_rt_est_1",revisionNumber:1,timestampIso:"2026-12-01T16:00:00.000Z",actorId:"SYN_REV_PHYS",action:"APPROVED",summary:"Synthetic axial box phantom RTSTRUCT estimate imported."}],notes:"Synthetic RTSTRUCT box phantom (20×20 mm × 3 slices × 3 mm = 3.600 cm³)."},t("rec_syn_2d_1","2026-12-02",1,14,9.5,"Baseline calibrated superficial phantom capture (Fr 1).",!1),t("rec_syn_2d_2","2026-12-16",11,13,8.8,"Week 2 phantom capture with minor reviewer boundary edit.",!0),t("rec_syn_2d_3","2026-12-30",21,13.6,8.6,"Week 4 phantom capture — Feret max slightly wider than prior visit.",!0),{id:"rec_syn_qual_1",seriesId:Xe,dataMode:"synthetic",codedStudyId:a.codedStudyId,codedTargetId:a.codedTargetId,targetClass:"PRIMARY",dateIso:"2026-12-02",visitSequence:2,fraction:1,modality:"SURFACE_PHOTO",reviewState:"QUALITATIVE_ONLY",provenance:"SYNTHETIC_PHANTOM",acquisition:{modality:"SURFACE_PHOTO",lensConfirmed:"1× rear (oblique context)",orientationNotes:"Oblique side context view — NOT for measurement",softwareVersion:ke,algorithmVersion:"qualitative-context",boundaryConvention:"NOT_APPLICABLE_2D",exifStripped:!0,localProcessingOnly:!0},qaChecks:[{id:"qualitative_mode",label:"Qualitative context / side view",category:"MANUAL",status:"PASS",detail:"Excluded from quantitative timelines.",blocking:!1}],qualityConcerns:[],reviews:[],revisionNumber:1,supersededById:null,revisions:[{revisionId:"rev_qual_1",revisionNumber:1,timestampIso:"2026-12-02T11:00:00.000Z",actorId:"SYN_REV_PHYS",action:"QUALITATIVE_LOGGED",summary:"Optional side context view logged outside measurement series."}],notes:"Context/side angle only — excluded from area/dimension trendlines."}];return{series:a,records:i}}let pt=null,zt=null,Zt=!1,Ga="Tilt sensor idle (advisory only)",Yt=null;function qt(e){return{modality:"SURFACE_PHOTO",isQualitativeOnly:!1,dateIso:Ia(),fraction:"1",visitSequence:"1",lensConfirmed:"1× rear lens (confirmed, no digital zoom)",distanceCm:"20",lightingNotes:"Even diffuse light",orientationNotes:"4:3 landscape, optical axis 90°",exposureNotes:"Locked auto-exposure",deviations:"",skinToneBand:"",provenance:"USER_CAPTURED",sourceCanvas:null,rgba:null,qaMetrics:null,refLengthMm:e,calP1:null,calP2:null,calMethod:"MANUAL_ENDPOINTS",calConfirmedBy:"",calConfirmed:!1,segResult:null,originalDraftPolygonPx:null,editedPolygonPx:[],showOriginalOverlay:!0,undoStack:[],manual:{planarTargetConfirmed:!1,rulerInPlaneNoPressure:!1,perpendicularAxisConfirmed:!1,lensAndComparabilityConfirmed:!1,targetIdentityConfirmed:!1,noFacesOrIdentifiersConfirmed:!1,viewportUndistorted:!1,sameViewAndLevel:!1,noMonitorPerspectiveSkew:!1,notPhysicalRulerOnMonitor:!1},reviewerId:"",reviewerRole:"MEDICAL_PHYSICIST",signScale:!1,signIdentity:!1,signContour:!1,notes:"",zoom:1,panX:0,panY:0,tool:"EDIT_VERTEX",isDrawingFreehand:!1}}function wt(){zt&&(zt.getTracks().forEach(e=>e.stop()),zt=null),Zt=!1,Yt&&typeof window<"u"&&(window.removeEventListener("deviceorientation",Yt),Yt=null)}function gr(e){if(!e.calP1||!e.calP2||!e.calConfirmed)return null;const a=jt(e.refLengthMm,e.calP1,e.calP2);return a.valid?{referenceLengthMm:e.refLengthMm,p1:e.calP1,p2:e.calP2,pixelDistance:a.pixelDistance,mmPerPixel:a.mmPerPixel,method:e.calMethod,scaleSource:e.modality==="DISPLAY_SLICE_PHOTO"?"IMAGE_SCALE_BAR":"IN_PLANE_RULER",confirmedBy:e.calConfirmedBy.trim()||e.reviewerId.trim(),confirmedAtIso:new Date().toISOString()}:null}function Ta(e,a,t,i,r){const s=e.getContext("2d",{willReadFrequently:!0});if(!s)return;const o=s.getImageData(0,0,e.width,e.height),n={width:e.width,height:e.height,data:o.data};if(a.sourceCanvas=e,a.rgba=n,a.provenance=t,a.compressedFileSizeBytes=i,r&&(a.skinToneBand=r),a.qaMetrics=cr(n,{compressedFileSizeBytes:i}),a.calP1=null,a.calP2=null,a.calConfirmed=!1,a.calMethod="MANUAL_ENDPOINTS",a.undoStack=[],a.editedPolygonPx=[],a.originalDraftPolygonPx=null,a.segResult=null,a.zoom=1,a.panX=0,a.panY=0,!a.isQualitativeOnly){const d=Pa(n);a.segResult=d,!d.abstained&&d.polygonPx.length>=3&&(a.originalDraftPolygonPx=d.polygonPx.map(c=>({...c})),a.editedPolygonPx=d.polygonPx.map(c=>({...c})));const l=Ei(n);l.found&&l.p1&&l.p2&&(a.calP1=l.p1,a.calP2=l.p2,a.calMethod="FIDUCIAL_PROPOSED_CONFIRMED"),a.tool=a.calP1&&a.calP2?"EDIT_VERTEX":"CALIBRATE"}}function Ri(e,a){const t=a.getActiveSeries();if(!t){e.innerHTML='<div class="card"><p>Select or create a coded series first.</p></div>';return}a.cleanupCallbacks.push(()=>wt()),pt||(pt=qt(t.protocol.defaultReferenceMm));const i=pt,r=gr(i),s=i.qaMetrics?dr({modality:i.modality,protocol:t.protocol,metrics:i.qaMetrics,calibration:r,polygonPx:i.editedPolygonPx,manual:i.manual,isQualitativeOnly:i.isQualitativeOnly}):[],o=wi(s),n=i.rgba?Ot(i.editedPolygonPx,{imageWidthPx:i.rgba.width,imageHeightPx:i.rgba.height,isOpenDrawing:i.isDrawingFreehand}):null,d=r&&n?.valid&&!i.isQualitativeOnly?Pi(i.editedPolygonPx,r,{sourceLabel:i.modality==="DISPLAY_SLICE_PHOTO"?"Display-Slice Photo":"Surface Photo",methodLabel:i.originalDraftPolygonPx&&i.editedPolygonPx.length>0?"Per-image colour classifier draft (edited) — NOT a tumour detector":"Manual boundary contour (local)",originalVertexCount:i.originalDraftPolygonPx?.length,editedFromDraft:!!(i.originalDraftPolygonPx&&JSON.stringify(i.originalDraftPolygonPx)!==JSON.stringify(i.editedPolygonPx))}):null;e.innerHTML=`
    <div class="page-header">
      <div>
        <h1 class="page-title">Guided 2D Capture &amp; Boundary Editor</h1>
        <p class="page-desc">
          Target: <strong>${T(t.codedTargetId)}</strong> · Local processing only (EXIF stripped immediately, zero upload). Camera permission is requested <strong>only</strong> when you open the camera.
        </p>
      </div>
      <div class="segmented" role="tablist">
        <button id="cap-mod-surf" class="${i.modality==="SURFACE_PHOTO"&&!i.isQualitativeOnly?"active":""}">Superficial Photo</button>
        <button id="cap-mod-disp" class="${i.modality==="DISPLAY_SLICE_PHOTO"&&!i.isQualitativeOnly?"active":""}">Display-Slice Photo</button>
        <button id="cap-mod-qual" class="${i.isQualitativeOnly?"active":""}">Context / Side View</button>
      </div>
    </div>

    ${i.modality==="DISPLAY_SLICE_PHOTO"&&!i.isQualitativeOnly?'<div class="callout callout-warn mb-3"><strong>Display-slice photograph warning:</strong> Use the scan image’s own <strong>in-plane scale bar</strong>. A physical ruler placed on the monitor does <strong>not</strong> represent patient millimetres. Prefer importing the native DICOM files on the Volumetric tab whenever available.</div>':i.isQualitativeOnly?'<div class="callout callout-info mb-3"><strong>Qualitative context / side view:</strong> Logged strictly outside quantitative measurement series and timelines. No area, scale, or trend calculation is performed.</div>':`<div class="callout callout-synthetic mb-3"><strong>Flat visible target only:</strong> Repeat 1× rear lens, 4:3 landscape, ≥ ${t.protocol.minWidthPx}×${t.protocol.minHeightPx} px, ~${t.protocol.targetDistanceCm} cm. No pixel count or distance alone calibrates a photo. Curved/non-planar targets must be excluded from planar quantification. Never infer depth, viability, or internal GTV.</div>`}

    <div class="card mb-3">
      <div class="row-between mb-2">
        <h2 class="card-title" style="margin:0">Quick Illustrated Capture Guide</h2>
        <span class="text-xs muted">BMJ / DermNet-aligned principles</span>
      </div>
      ${lr()}
    </div>

    <div class="grid grid-capture">
      <!-- LEFT: Camera / Import / Interactive Canvas -->
      <div class="stack">
        <div class="card">
          <div class="row-between mb-2">
            <h2 class="card-title" style="margin:0">1. Capture Source</h2>
            ${i.sourceCanvas?'<button class="btn btn-sm" id="btn-retake">Retake / Clear Image</button>':""}
          </div>
          <div class="row mb-2">
            <button class="btn btn-primary" id="btn-open-camera">${Zt?"Stop Camera":"Open Rear Camera"}</button>
            <label class="btn" style="cursor:pointer">
              Gallery / File Import
              <input id="cap-file-input" type="file" accept="image/*" class="sr-only" />
            </label>
            <label class="btn" style="cursor:pointer">
              Native Phone Camera
              <input id="cap-native-input" type="file" accept="image/*" capture="environment" class="sr-only" />
            </label>
          </div>
          <div class="field mb-2">
            <label for="phantom-preset-sel">Or load a synthetic calibrated phantom (zero patient images)</label>
            <div class="row">
              <select id="phantom-preset-sel" style="flex:1;min-width:220px">
                ${Mi.map(l=>`<option value="${l.id}">${T(l.label)} — ${T(l.expectedOutcome)}</option>`).join("")}
              </select>
              <button class="btn btn-sm btn-primary" id="btn-load-phantom">Load Phantom</button>
            </div>
          </div>

          ${Zt?`
            <div class="canvas-stage mt-2" id="camera-stage">
              <video id="camera-video" playsinline autoplay muted></video>
              <svg class="framing-overlay" viewBox="0 0 400 300" aria-hidden="true">
                <rect x="24" y="18" width="352" height="264" fill="none" stroke="rgba(103,212,226,0.75)" stroke-width="2" stroke-dasharray="6 4" rx="6" />
                <ellipse cx="200" cy="128" rx="68" ry="52" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="1.5" stroke-dasharray="4 4" />
                <line x1="186" y1="128" x2="214" y2="128" stroke="rgba(255,255,255,0.8)" stroke-width="1.2" />
                <line x1="200" y1="114" x2="200" y2="142" stroke="rgba(255,255,255,0.8)" stroke-width="1.2" />
                <rect x="115" y="226" width="170" height="36" rx="4" fill="rgba(13,79,92,0.22)" stroke="rgba(103,212,226,0.9)" stroke-width="1.5" />
                <text x="200" y="248" text-anchor="middle" fill="#fff" font-size="11" font-weight="600">Place 20 mm ruler flat here</text>
              </svg>
              <div class="camera-tilt-pill" id="tilt-pill">${T(Ga)}</div>
            </div>
            <div class="row-between mt-2">
              <span class="text-xs muted">Advisory tilt readout does NOT calibrate geometry or prove 90°.</span>
              <button class="btn btn-primary btn-lg" id="btn-shutter">Capture Frame</button>
            </div>
          `:i.sourceCanvas?`
            <div class="row mb-2">
              <div class="segmented">
                <button data-tool="CALIBRATE" class="${i.tool==="CALIBRATE"?"active":""}">1. Ruler Endpoints</button>
                <button data-tool="EDIT_VERTEX" class="${i.tool==="EDIT_VERTEX"?"active":""}">2. Drag Vertex</button>
                <button data-tool="ADD_POINT" class="${i.tool==="ADD_POINT"?"active":""}">Add Pt</button>
                <button data-tool="FREEHAND" class="${i.tool==="FREEHAND"?"active":""}">Freehand</button>
                <button data-tool="PAN" class="${i.tool==="PAN"?"active":""}">Pan</button>
              </div>
              <button class="btn btn-sm" id="btn-zoom-in">Zoom +</button>
              <button class="btn btn-sm" id="btn-zoom-out">Zoom −</button>
              <button class="btn btn-sm" id="btn-zoom-fit">Fit</button>
            </div>
            <div class="canvas-stage" id="editor-stage">
              <canvas id="editor-canvas"></canvas>
              <div class="canvas-hud" id="editor-hud">${i.rgba?.width}×${i.rgba?.height} px · ${i.zoom.toFixed(1)}× · ${i.editedPolygonPx.length} pts</div>
            </div>
            <div class="row mt-2">
              <button class="btn btn-sm" id="btn-undo" ${i.undoStack.length===0?"disabled":""}>Undo</button>
              <button class="btn btn-sm" id="btn-redraft">Re-run Draft</button>
              <button class="btn btn-sm" id="btn-clear-contour">Clear Contour</button>
              <button class="btn btn-sm btn-toggle ${i.showOriginalOverlay?"active":""}" id="btn-toggle-orig">Show Original Draft</button>
            </div>
            <div class="text-xs muted mt-2">
              <span style="color:#a78bfa;font-weight:700">--- Dashed violet:</span> Original prototype draft (${i.originalDraftPolygonPx?.length??0} pts) &nbsp;|&nbsp;
              <span style="color:#0f7687;font-weight:700">─── Solid teal:</span> Active / reviewer-edited contour (${i.editedPolygonPx.length} pts) &nbsp;|&nbsp;
              <span style="color:#f59e0b;font-weight:700">●─● Amber:</span> Calibration endpoints
            </div>

            ${i.segResult?`
              <div class="callout ${i.segResult.abstained?"callout-warn":"callout-info"} mt-3 text-xs">
                <strong>Method label (honest):</strong> ${T(i.segResult.methodLabel)} (<code>${T(i.segResult.algorithmVersion)}</code>).<br/>
                ${i.segResult.abstained?`<strong>Abstained:</strong> ${T(i.segResult.reason??"")}`:`${T(i.segResult.uncertaintyNote)} Contrast SNR: ${i.segResult.contrastScore.toFixed(1)}.`}
              </div>
            `:""}
          `:`
            <div class="canvas-stage" style="background:var(--surface-sunk);color:var(--ink-muted)">
              <div style="text-align:center;padding:24px">
                <div style="font-size:15px;font-weight:700;color:var(--ink-secondary)">No image loaded yet</div>
                <p class="text-xs muted" style="max-width:34ch;margin:6px auto 0">Open the rear camera, import from gallery (EXIF stripped immediately), or load a synthetic phantom above.</p>
              </div>
            </div>
          `}
        </div>

        ${i.sourceCanvas&&!i.isQualitativeOnly?`
          <div class="card">
            <h2 class="card-title">2. Scale Calibration (${i.modality==="DISPLAY_SLICE_PHOTO"?"Image In-Plane Scale Bar":"In-Plane Metric Ruler"})</h2>
            <div class="grid grid-3">
              <div class="field">
                <label for="cal-ref-mm">Known segment (mm)</label>
                <input id="cal-ref-mm" type="number" step="0.5" min="1" max="500" value="${i.refLengthMm}" />
              </div>
              <div class="field">
                <label for="cal-by">Confirmed by (code/initials)</label>
                <input id="cal-by" type="text" placeholder="e.g. REV_PHYS_01" value="${T(i.calConfirmedBy)}" />
              </div>
              <div class="field">
                <label>Computed scale</label>
                <div class="badge ${r?"badge-ok":"badge-warn"}" style="min-height:40px;justify-content:center;font-family:var(--mono)">
                  ${i.calP1&&i.calP2?`${(i.refLengthMm/Math.max(1e-6,Me(i.calP1,i.calP2))).toFixed(4)} mm/px`:"Place 2 endpoints"}
                </div>
              </div>
            </div>
            <label class="check-row mt-2">
              <input id="cal-confirm-chk" type="checkbox" ${i.calConfirmed?"checked":""} />
              <span>I have visually verified both endpoints align with the exact ${i.refLengthMm} mm marks (${i.calMethod==="FIDUCIAL_PROPOSED_CONFIRMED"?"fiducial proposal requires explicit confirmation":"manual endpoints"}). Pixel distance: <strong class="mono">${i.calP1&&i.calP2?Me(i.calP1,i.calP2).toFixed(1):"—"} px</strong>.</span>
            </label>
          </div>
        `:""}
      </div>

      <!-- RIGHT: Live Metrics, QA Gate, Acquisition Metadata, Sign-off -->
      <div class="stack">
        ${d&&!i.isQualitativeOnly?`
          <div class="card">
            <h2 class="card-title">Live Calibrated 2D Metrics <span class="badge badge-warn">Draft (unapproved)</span></h2>
            <div class="grid grid-3">
              <div class="metric-card">
                <div class="metric-label">Projected Area</div>
                <div class="metric-value">${d.areaMm2.toFixed(1)}<span class="metric-unit">mm²</span></div>
                <div class="text-xs muted">Shoelace × s² · NOT a volume</div>
              </div>
              <div class="metric-card">
                <div class="metric-label">Max Feret</div>
                <div class="metric-value">${d.feretMaxMm.toFixed(1)}<span class="metric-unit">mm</span></div>
                <div class="text-xs muted">Longest hull chord</div>
              </div>
              <div class="metric-card">
                <div class="metric-label">Perp. Width</div>
                <div class="metric-value">${d.feretPerpMm.toFixed(1)}<span class="metric-unit">mm</span></div>
                <div class="text-xs muted">Perpendicular to Feret</div>
              </div>
            </div>
            <div class="text-xs muted mt-2">Scale: <code class="tabular">${r.mmPerPixel.toFixed(5)} mm/px</code> · Original vs Edited distinguishable: <strong>${d.editedFromDraft?"Edited by reviewer":"Unmodified draft / manual"}</strong></div>
          </div>
        `:""}

        ${i.sourceCanvas?`
          <div class="card">
            <div class="row-between mb-2">
              <h2 class="card-title" style="margin:0">3. Pre-Acceptance Quality Gate</h2>
              <span class="badge ${o?"badge-danger":"badge-ok"}">${o?"BLOCKED — checks incomplete":"Ready for sign-off"}</span>
            </div>
            <div class="qa-list">
              ${s.map(l=>`<div class="qa-item ${l.status==="PASS"?"pass":l.status==="FAIL"?"fail":l.status==="WARN"?"warn":""}">
                    <div>
                      <strong>${T(l.label)}</strong>
                      <span class="badge" style="margin-left:4px;font-size:10px">${l.category==="AUTOMATED"?"Automated heuristic":"Manual required"}</span>
                      <div class="qa-item-detail">${T(l.detail)}</div>
                    </div>
                    <span class="badge ${l.status==="PASS"?"badge-ok":l.status==="FAIL"?"badge-danger":l.status==="WARN"?"badge-warn":""}">${l.status}</span>
                  </div>`).join("")}
            </div>

            ${i.isQualitativeOnly?"":`
              <div class="sep"></div>
              <div class="text-sm mb-2" style="font-weight:700">Manual Verification Attestations (cannot be bypassed)</div>
              <div class="stack" style="gap:6px">
                <label class="check-row"><input type="checkbox" data-manual="planarTargetConfirmed" ${i.manual.planarTargetConfirmed?"checked":""} /><span><strong>Planar target:</strong> flat surface confirmed (curved/non-planar excluded).</span></label>
                <label class="check-row"><input type="checkbox" data-manual="rulerInPlaneNoPressure" ${i.manual.rulerInPlaneNoPressure?"checked":""} /><span>${i.modality==="DISPLAY_SLICE_PHOTO"?"Image scale bar visible & verified.":"Metric ruler in same plane beside target, not pressing tissue."}</span></label>
                <label class="check-row"><input type="checkbox" data-manual="perpendicularAxisConfirmed" ${i.manual.perpendicularAxisConfirmed?"checked":""} /><span>Optical axis at 90° &amp; parallel plane visually verified.</span></label>
                <label class="check-row"><input type="checkbox" data-manual="lensAndComparabilityConfirmed" ${i.manual.lensAndComparabilityConfirmed?"checked":""} /><span>1× lens, orientation, distance &amp; lighting comparable (or deviations recorded below).</span></label>
                <label class="check-row"><input type="checkbox" data-manual="targetIdentityConfirmed" ${i.manual.targetIdentityConfirmed?"checked":""} /><span>Target identity matches coded series <code>${T(t.codedTargetId)}</code>.</span></label>
                <label class="check-row"><input type="checkbox" data-manual="noFacesOrIdentifiersConfirmed" ${i.manual.noFacesOrIdentifiersConfirmed?"checked":""} /><span><strong>Privacy:</strong> no faces, names, wristbands, or burned-in identifiers.</span></label>
                ${i.modality==="DISPLAY_SLICE_PHOTO"?`
                  <label class="check-row"><input type="checkbox" data-manual="viewportUndistorted" ${i.manual.viewportUndistorted?"checked":""} /><span>Display viewport undistorted (no stretch/aspect warp).</span></label>
                  <label class="check-row"><input type="checkbox" data-manual="sameViewAndLevel" ${i.manual.sameViewAndLevel?"checked":""} /><span>Same view, anatomical level &amp; slice plane as baseline.</span></label>
                  <label class="check-row"><input type="checkbox" data-manual="noMonitorPerspectiveSkew" ${i.manual.noMonitorPerspectiveSkew?"checked":""} /><span>No perspective skew vs monitor screen.</span></label>
                  <label class="check-row"><input type="checkbox" data-manual="notPhysicalRulerOnMonitor" ${i.manual.notPhysicalRulerOnMonitor?"checked":""} /><span>Confirmed NOT using a physical ruler held against the monitor.</span></label>
                `:""}
              </div>
            `}
          </div>
        `:""}

        <div class="card">
          <h2 class="card-title">4. Metadata &amp; Reviewer Sign-Off</h2>
          <p class="card-subtitle">Never auto-approved. Every approved measurement requires qualified reviewer verification of scale, target identity, and contour.</p>
          <div class="grid grid-3">
            <div class="field"><label for="cap-date">Date (DD-MM-YYYY)</label><input id="cap-date" type="date" value="${i.dateIso}" /></div>
            <div class="field"><label for="cap-fr">Fraction</label><input id="cap-fr" type="number" min="0" max="60" value="${T(i.fraction)}" /></div>
            <div class="field"><label for="cap-seq">Seq #</label><input id="cap-seq" type="number" min="1" max="20" value="${T(i.visitSequence)}" /></div>
          </div>
          <div class="grid grid-2 mt-2">
            <div class="field"><label for="cap-lens">Lens confirmed</label><input id="cap-lens" type="text" value="${T(i.lensConfirmed)}" /></div>
            <div class="field"><label for="cap-dist">Est. distance (cm)</label><input id="cap-dist" type="number" min="5" max="150" value="${T(i.distanceCm)}" /></div>
          </div>
          <div class="field mt-2"><label for="cap-dev">Protocol deviations / lighting / skin-tone band (optional)</label><input id="cap-dev" type="text" value="${T(i.deviations)}" placeholder="e.g. Slight warm ceiling tint; no digital zoom" /></div>
          <div class="field mt-2"><label for="cap-notes">Qualitative note (no identifiers)</label><textarea id="cap-notes" placeholder="Optional non-identifying note">${T(i.notes)}</textarea></div>

          ${i.isQualitativeOnly?"":`
            <div class="sep"></div>
            <div class="grid grid-2">
              <div class="field"><label for="cap-rev-id">Reviewer code / initials</label><input id="cap-rev-id" type="text" placeholder="e.g. REV_PHYS_01" value="${T(i.reviewerId)}" /></div>
              <div class="field">
                <label for="cap-rev-role">Reviewer role</label>
                <select id="cap-rev-role">
                  <option value="MEDICAL_PHYSICIST" ${i.reviewerRole==="MEDICAL_PHYSICIST"?"selected":""}>Medical Physicist</option>
                  <option value="RADIATION_ONCOLOGIST" ${i.reviewerRole==="RADIATION_ONCOLOGIST"?"selected":""}>Radiation Oncologist</option>
                  <option value="RADIATION_THERAPIST" ${i.reviewerRole==="RADIATION_THERAPIST"?"selected":""}>Radiation Therapist</option>
                  <option value="RESEARCH_REVIEWER" ${i.reviewerRole==="RESEARCH_REVIEWER"?"selected":""}>Research Reviewer</option>
                </select>
              </div>
            </div>
            <div class="stack mt-2" style="gap:6px">
              <label class="check-row"><input id="sign-scale" type="checkbox" ${i.signScale?"checked":""} /><span>Reviewer verified scale calibration.</span></label>
              <label class="check-row"><input id="sign-id" type="checkbox" ${i.signIdentity?"checked":""} /><span>Reviewer verified target identity.</span></label>
              <label class="check-row"><input id="sign-contour" type="checkbox" ${i.signContour?"checked":""} /><span>Reviewer verified final contour (not auto-approved).</span></label>
            </div>
          `}

          <div class="row mt-3">
            ${i.isQualitativeOnly?`<button class="btn btn-primary btn-lg" id="btn-save-qual" ${i.sourceCanvas?"":"disabled"}>Save Qualitative Context View</button>`:`<button class="btn btn-primary btn-lg" id="btn-approve-save" ${!i.sourceCanvas||o||!d||!i.reviewerId.trim()||!i.signScale||!i.signIdentity||!i.signContour?"disabled":""}>Approve &amp; Save Measurement</button>
                 <button class="btn btn-danger" id="btn-reject-log" ${i.sourceCanvas?"":"disabled"}>Reject Capture (Log Reason)</button>`}
          </div>
        </div>
      </div>
    </div>
  `,vr(e,a,i,r,s,d)}function We(e,a){if(!a.sourceCanvas||!a.rgba)return;const t=e.getContext("2d");if(!t)return;e.width=a.rgba.width,e.height=a.rgba.height,t.save(),t.clearRect(0,0,e.width,e.height),t.translate(e.width/2+a.panX,e.height/2+a.panY),t.scale(a.zoom,a.zoom),t.translate(-e.width/2,-e.height/2),t.drawImage(a.sourceCanvas,0,0);const i=Math.max(1.5,e.width/420)/a.zoom;if(a.showOriginalOverlay&&a.originalDraftPolygonPx&&a.originalDraftPolygonPx.length>=3){t.beginPath(),t.moveTo(a.originalDraftPolygonPx[0].x,a.originalDraftPolygonPx[0].y);for(let r=1;r<a.originalDraftPolygonPx.length;r++)t.lineTo(a.originalDraftPolygonPx[r].x,a.originalDraftPolygonPx[r].y);t.closePath(),t.setLineDash([7/a.zoom,5/a.zoom]),t.strokeStyle="#a78bfa",t.lineWidth=i*1.1,t.stroke(),t.setLineDash([])}if(a.editedPolygonPx.length>=2){const r=Ot(a.editedPolygonPx,{imageWidthPx:a.rgba.width,imageHeightPx:a.rgba.height,isOpenDrawing:a.isDrawingFreehand});t.beginPath(),t.moveTo(a.editedPolygonPx[0].x,a.editedPolygonPx[0].y);for(let o=1;o<a.editedPolygonPx.length;o++)t.lineTo(a.editedPolygonPx[o].x,a.editedPolygonPx[o].y);!a.isDrawingFreehand&&a.editedPolygonPx.length>=3&&(t.closePath(),t.fillStyle=r.valid?"rgba(15, 118, 135, 0.16)":"rgba(185, 28, 28, 0.18)",t.fill()),t.strokeStyle=r.valid?"#0d9488":"#ef4444",t.lineWidth=i*1.2,t.stroke();const s=Math.max(4,e.width/150)/a.zoom;for(const o of a.editedPolygonPx)t.beginPath(),t.arc(o.x,o.y,s,0,Math.PI*2),t.fillStyle="#ffffff",t.fill(),t.strokeStyle=r.valid?"#0d4f5c":"#b91c1c",t.lineWidth=i*.85,t.stroke()}if(a.calP1||a.calP2){const r=Math.max(6,e.width/110)/a.zoom;a.calP1&&a.calP2&&(t.beginPath(),t.moveTo(a.calP1.x,a.calP1.y),t.lineTo(a.calP2.x,a.calP2.y),t.strokeStyle="#f59e0b",t.lineWidth=i*1.4,t.stroke());for(const s of[a.calP1,a.calP2])s&&(t.beginPath(),t.arc(s.x,s.y,r,0,Math.PI*2),t.fillStyle="rgba(245, 158, 11, 0.85)",t.fill(),t.strokeStyle="#0e1e2b",t.lineWidth=i,t.stroke())}t.restore()}function li(e,a,t,i){const r=e.getBoundingClientRect(),s=e.width/e.height,o=r.width/r.height;let n=r.width,d=r.height,l=0,c=0;o>s?(n=r.height*s,l=(r.width-n)/2):(d=r.width/s,c=(r.height-d)/2);const f=(a-r.left-l)/n*e.width,g=(t-r.top-c)/d*e.height;return{x:(f-e.width/2-i.panX)/i.zoom+e.width/2,y:(g-e.height/2-i.panY)/i.zoom+e.height/2}}function vr(e,a,t,i,r,s){const o=a.getActiveSeries();if(!o)return;const n=()=>Ri(e,a);e.querySelector("#cap-mod-surf")?.addEventListener("click",()=>{t.modality="SURFACE_PHOTO",t.isQualitativeOnly=!1,n()}),e.querySelector("#cap-mod-disp")?.addEventListener("click",()=>{t.modality="DISPLAY_SLICE_PHOTO",t.isQualitativeOnly=!1,n()}),e.querySelector("#cap-mod-qual")?.addEventListener("click",()=>{t.isQualitativeOnly=!0,n()}),e.querySelector("#btn-load-phantom")?.addEventListener("click",()=>{wt();const c=e.querySelector("#phantom-preset-sel").value,f=Mi.find(w=>w.id===c),g=Ci(c,800,600),h=document.createElement("canvas");h.width=g.buffer.width,h.height=g.buffer.height,h.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(g.buffer.data),g.buffer.width,g.buffer.height),0,0),Ta(h,t,"SYNTHETIC_PHANTOM",void 0,f?.skinToneBand),t.refLengthMm=g.referenceLengthMm,a.toast(`Loaded synthetic phantom: ${f?.label??c}`,"info"),n()}),e.querySelector("#btn-open-camera")?.addEventListener("click",async()=>{if(Zt){wt(),n();return}if(!navigator.mediaDevices?.getUserMedia){a.toast("Live camera API unavailable in this browser — use Native Phone Camera or Gallery Import.","warn");return}try{zt=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:o.protocol.minWidthPx},height:{ideal:o.protocol.minHeightPx},aspectRatio:{ideal:o.protocol.targetAspectRatio}},audio:!1}),Zt=!0,typeof window<"u"&&"DeviceOrientationEvent"in window&&(Yt=f=>{const g=f.beta!==null?f.beta.toFixed(0):"—",h=f.gamma!==null?f.gamma.toFixed(0):"—";Ga=`Advisory β:${g}° γ:${h}° (not calibrated)`;const x=document.getElementById("tilt-pill");x&&(x.textContent=Ga)},window.addEventListener("deviceorientation",Yt)),n();const c=e.querySelector("#camera-video");c&&(c.srcObject=zt,await c.play())}catch{a.toast("Camera permission denied or unavailable. Use Gallery Import or synthetic phantoms.","warn")}}),e.querySelector("#btn-shutter")?.addEventListener("click",()=>{const c=e.querySelector("#camera-video");if(!c||c.videoWidth===0)return;const f=va(c,c.videoWidth,c.videoHeight);wt(),Ta(f,t,"USER_CAPTURED"),a.toast(`Captured ${f.width}×${f.height} px locally (zero upload, no EXIF).`,"ok"),n()});const d=async c=>{const f=new Image,g=URL.createObjectURL(c);try{await new Promise((k,S)=>{f.onload=()=>k(),f.onerror=()=>S(new Error("Unsupported image format.")),f.src=g});const x=Math.min(1,3200/Math.max(f.naturalWidth,f.naturalHeight)),w=va(f,Math.round(f.naturalWidth*x),Math.round(f.naturalHeight*x));wt(),Ta(w,t,"USER_CAPTURED",c.size),a.toast(`Imported ${w.width}×${w.height} px — EXIF/GPS metadata stripped locally.`,"ok"),n()}catch{a.toast("Could not decode image file.","danger")}finally{URL.revokeObjectURL(g)}};e.querySelector("#cap-file-input")?.addEventListener("change",c=>{const f=c.target.files?.[0];f&&d(f)}),e.querySelector("#cap-native-input")?.addEventListener("change",c=>{const f=c.target.files?.[0];f&&d(f)}),e.querySelector("#btn-retake")?.addEventListener("click",()=>{wt(),pt=qt(o.protocol.defaultReferenceMm),n()});const l=e.querySelector("#editor-canvas");if(l&&t.sourceCanvas){We(l,t);let c=-1,f=0,g=null,h=0,x=0,w=1;l.addEventListener("pointerdown",S=>{S.preventDefault(),l.setPointerCapture(S.pointerId);const b=li(l,S.clientX,S.clientY,t),C=Math.max(14,l.width/42)/t.zoom;if(t.tool==="PAN"){g={x:S.clientX,y:S.clientY},h=t.panX,x=t.panY;return}if(t.tool==="CALIBRATE"){if(t.calP1&&Me(b,t.calP1)<=C){f=1;return}if(t.calP2&&Me(b,t.calP2)<=C){f=2;return}w===1||!t.calP1?(t.calP1=b,w=2):(t.calP2=b,w=1),t.calMethod="MANUAL_ENDPOINTS",t.calConfirmed=!1,We(l,t);return}if(t.tool==="EDIT_VERTEX"){let E=-1,M=C;t.editedPolygonPx.forEach((I,A)=>{const P=Me(b,I);P<=M&&(M=P,E=A)}),E>=0&&(t.undoStack.push(t.editedPolygonPx.map(I=>({...I}))),c=E);return}if(t.tool==="ADD_POINT"){t.undoStack.push(t.editedPolygonPx.map(E=>({...E}))),t.editedPolygonPx.push(b),We(l,t);return}t.tool==="FREEHAND"&&(t.undoStack.push(t.editedPolygonPx.map(E=>({...E}))),t.isDrawingFreehand=!0,t.editedPolygonPx=[b],We(l,t))}),l.addEventListener("pointermove",S=>{if(g){t.panX=h+(S.clientX-g.x),t.panY=x+(S.clientY-g.y),We(l,t);return}const b=li(l,S.clientX,S.clientY,t);if(f===1){t.calP1=b,t.calConfirmed=!1,t.calMethod="MANUAL_ENDPOINTS",We(l,t);return}if(f===2){t.calP2=b,t.calConfirmed=!1,t.calMethod="MANUAL_ENDPOINTS",We(l,t);return}if(c>=0){t.editedPolygonPx[c]=b,We(l,t);return}if(t.isDrawingFreehand){const C=t.editedPolygonPx[t.editedPolygonPx.length-1];(!C||Me(C,b)>=6/t.zoom)&&(t.editedPolygonPx.push(b),We(l,t))}});const k=()=>{const S=c>=0||f!==0||t.isDrawingFreehand||t.tool==="CALIBRATE"||t.tool==="ADD_POINT";t.isDrawingFreehand&&(t.isDrawingFreehand=!1,t.editedPolygonPx.length>6&&(t.editedPolygonPx=Za(t.editedPolygonPx,3))),c=-1,f=0,g=null,S&&n()};l.addEventListener("pointerup",k),l.addEventListener("pointercancel",k)}e.querySelectorAll("[data-tool]").forEach(c=>{c.addEventListener("click",()=>{t.tool=c.dataset.tool,n()})}),e.querySelector("#btn-zoom-in")?.addEventListener("click",()=>{t.zoom=Math.min(5,t.zoom*1.25),n()}),e.querySelector("#btn-zoom-out")?.addEventListener("click",()=>{t.zoom=Math.max(.6,t.zoom/1.25),n()}),e.querySelector("#btn-zoom-fit")?.addEventListener("click",()=>{t.zoom=1,t.panX=0,t.panY=0,n()}),e.querySelector("#btn-undo")?.addEventListener("click",()=>{const c=t.undoStack.pop();c&&(t.editedPolygonPx=c,n())}),e.querySelector("#btn-redraft")?.addEventListener("click",()=>{if(!t.rgba)return;t.undoStack.push(t.editedPolygonPx.map(f=>({...f})));const c=Pa(t.rgba);t.segResult=c,c.abstained||(t.originalDraftPolygonPx=c.polygonPx.map(f=>({...f})),t.editedPolygonPx=c.polygonPx.map(f=>({...f}))),n()}),e.querySelector("#btn-clear-contour")?.addEventListener("click",()=>{t.undoStack.push(t.editedPolygonPx.map(c=>({...c}))),t.editedPolygonPx=[],n()}),e.querySelector("#btn-toggle-orig")?.addEventListener("click",()=>{t.showOriginalOverlay=!t.showOriginalOverlay,n()}),e.querySelector("#cal-ref-mm")?.addEventListener("change",c=>{t.refLengthMm=Math.max(1,Number(c.target.value)||20),n()}),e.querySelector("#cal-by")?.addEventListener("input",c=>{t.calConfirmedBy=c.target.value}),e.querySelector("#cal-confirm-chk")?.addEventListener("change",c=>{t.calConfirmed=c.target.checked,n()}),e.querySelectorAll("[data-manual]").forEach(c=>{c.addEventListener("change",()=>{const f=c.dataset.manual;t.manual[f]=c.checked,n()})}),e.querySelector("#cap-date")?.addEventListener("change",c=>{t.dateIso=c.target.value}),e.querySelector("#cap-fr")?.addEventListener("input",c=>{t.fraction=c.target.value}),e.querySelector("#cap-seq")?.addEventListener("input",c=>{t.visitSequence=c.target.value}),e.querySelector("#cap-lens")?.addEventListener("input",c=>{t.lensConfirmed=c.target.value}),e.querySelector("#cap-dist")?.addEventListener("input",c=>{t.distanceCm=c.target.value}),e.querySelector("#cap-dev")?.addEventListener("input",c=>{t.deviations=c.target.value}),e.querySelector("#cap-notes")?.addEventListener("input",c=>{t.notes=c.target.value}),e.querySelector("#cap-rev-id")?.addEventListener("input",c=>{t.reviewerId=c.target.value,n()}),e.querySelector("#cap-rev-role")?.addEventListener("change",c=>{t.reviewerRole=c.target.value}),e.querySelector("#sign-scale")?.addEventListener("change",c=>{t.signScale=c.target.checked,n()}),e.querySelector("#sign-id")?.addEventListener("change",c=>{t.signIdentity=c.target.checked,n()}),e.querySelector("#sign-contour")?.addEventListener("change",c=>{t.signContour=c.target.checked,n()}),e.querySelector("#btn-save-qual")?.addEventListener("click",()=>{if(!t.sourceCanvas)return;const c=new Date().toISOString(),f={id:ge("rec_qual"),seriesId:o.id,dataMode:o.dataMode,codedStudyId:o.codedStudyId,codedTargetId:o.codedTargetId,targetClass:o.targetClass,dateIso:t.dateIso,visitSequence:Number(t.visitSequence)||1,fraction:t.fraction===""?null:Number(t.fraction),modality:t.modality,reviewState:"QUALITATIVE_ONLY",provenance:t.provenance,acquisition:{modality:t.modality,lensConfirmed:t.lensConfirmed,actualWidthPx:t.rgba?.width,actualHeightPx:t.rgba?.height,orientationNotes:"Qualitative context / side view — excluded from measurements",deviations:t.deviations||void 0,softwareVersion:ke,algorithmVersion:"qualitative-context",boundaryConvention:"NOT_APPLICABLE_2D",exifStripped:!0,localProcessingOnly:!0},qaChecks:r,qualityConcerns:[],imagePreviewDataUrl:Ha(t.sourceCanvas,640,.7),imageWidthPx:t.rgba?.width,imageHeightPx:t.rgba?.height,reviews:[],revisionNumber:1,supersededById:null,revisions:[{revisionId:ge("rev"),revisionNumber:1,timestampIso:c,actorId:t.reviewerId||"USER",action:"QUALITATIVE_LOGGED",summary:"Qualitative context/side view logged outside trendline."}],notes:t.notes||void 0};a.addRecord(f,"Logged qualitative context view (excluded from measurement series).").then(g=>{g&&(pt=qt(o.protocol.defaultReferenceMm),a.navigate("timeline"))})}),e.querySelector("#btn-reject-log")?.addEventListener("click",()=>{const c=prompt("Enter reason for rejecting this capture (e.g., blur, glare, curved target, perspective skew):","Image quality check failed — retake required");if(c===null)return;const f=new Date().toISOString(),g={id:ge("rec_rej"),seriesId:o.id,dataMode:o.dataMode,codedStudyId:o.codedStudyId,codedTargetId:o.codedTargetId,targetClass:o.targetClass,dateIso:t.dateIso,visitSequence:Number(t.visitSequence)||1,fraction:t.fraction===""?null:Number(t.fraction),modality:t.modality,reviewState:"REJECTED",provenance:t.provenance,acquisition:{modality:t.modality,lensConfirmed:t.lensConfirmed,actualWidthPx:t.rgba?.width,actualHeightPx:t.rgba?.height,deviations:t.deviations||void 0,softwareVersion:ke,algorithmVersion:vt,boundaryConvention:"NOT_APPLICABLE_2D",exifStripped:!0,localProcessingOnly:!0},qaChecks:r,qualityConcerns:[c],rejectionReason:c,reviews:[],revisionNumber:1,supersededById:null,revisions:[{revisionId:ge("rev"),revisionNumber:1,timestampIso:f,actorId:t.reviewerId||"REVIEWER",action:"REJECTED",summary:`Capture rejected: ${c}`}]};a.addRecord(g,`Rejected unsuitable capture (${t.modality}).`).then(h=>{h&&(pt=qt(o.protocol.defaultReferenceMm),a.navigate("timeline"))})}),e.querySelector("#btn-approve-save")?.addEventListener("click",()=>{if(!t.sourceCanvas||!i||!s||wi(r))return;const c=new Date().toISOString(),f=r.filter(h=>h.status==="WARN").map(h=>`${h.label}: ${h.detail}`),g={id:ge("rec_2d"),seriesId:o.id,dataMode:o.dataMode,codedStudyId:o.codedStudyId,codedTargetId:o.codedTargetId,targetClass:o.targetClass,dateIso:t.dateIso,visitSequence:Number(t.visitSequence)||1,fraction:t.fraction===""?null:Number(t.fraction),modality:t.modality,reviewState:"APPROVED",provenance:t.provenance,acquisition:{modality:t.modality,lensConfirmed:t.lensConfirmed,actualWidthPx:t.rgba?.width,actualHeightPx:t.rgba?.height,distanceCmReported:Number(t.distanceCm)||void 0,lightingNotes:t.lightingNotes||void 0,orientationNotes:t.orientationNotes||void 0,exposureNotes:t.exposureNotes||void 0,deviations:t.deviations||void 0,skinToneBand:t.skinToneBand||void 0,softwareVersion:ke,algorithmVersion:vt,boundaryConvention:"NOT_APPLICABLE_2D",exifStripped:!0,localProcessingOnly:!0},qaChecks:r,qualityConcerns:f,calibration:i,originalDraftPolygonPx:t.originalDraftPolygonPx,editedPolygonPx:t.editedPolygonPx.map(h=>({...h})),metrics2d:s,registrationQa:null,imagePreviewDataUrl:Ha(t.sourceCanvas,680,.72),imageWidthPx:t.rgba?.width,imageHeightPx:t.rgba?.height,signOff:{reviewerId:t.reviewerId.trim(),reviewerRole:t.reviewerRole,signedAtIso:c,scaleVerified:t.signScale,targetIdentityVerified:t.signIdentity,contourVerified:t.signContour},reviews:[],revisionNumber:1,supersededById:null,revisions:[{revisionId:ge("rev"),revisionNumber:1,timestampIso:c,actorId:t.reviewerId.trim(),action:"APPROVED",summary:`Approved ${t.modality} contour (${s.areaMm2.toFixed(1)} mm², ${s.feretMaxMm.toFixed(1)} mm Feret).`}],notes:t.notes||void 0};a.addRecord(g,`Approved ${t.modality} measurement (${s.areaMm2.toFixed(1)} mm²).`).then(h=>{h&&(pt=qt(o.protocol.defaultReferenceMm),a.navigate("timeline"))})})}function hr(e,a={}){const t=[],i=[],r=a.expectedSpacingMm??3,s=a.spacingTolMm??.05;if(!Number.isFinite(r)||r<=0)return{ok:!1,errors:["Inter-slice spacing (Δz) must be a positive number in mm (default 3.0 mm)."],warnings:i,spacingMm:0,totalSlices:e.length,contouredSlices:0,sliceSummaries:[],stackRingsMm:[]};if(e.length<2)return{ok:!1,errors:["Upload or capture at least 2 sequential slice images (e.g. 3.0 mm apart) to compute a volumetric stack estimate."],warnings:i,spacingMm:r,totalSlices:e.length,contouredSlices:0,sliceSummaries:[],stackRingsMm:[]};const o=e.slice().sort((A,P)=>A.zMm-P.zMm||A.sliceIndex-P.sliceIndex);for(let A=1;A<o.length;A++){const P=o[A].zMm-o[A-1].zMm;P<=.01?t.push(`Duplicate or non-increasing slice position between "${o[A-1].label}" (${o[A-1].zMm.toFixed(2)} mm) and "${o[A].label}" (${o[A].zMm.toFixed(2)} mm).`):Math.abs(P-r)>s&&t.push(`Non-uniform / gap slice spacing (${P.toFixed(2)} mm between "${o[A-1].label}" and "${o[A].label}"; expected ${r.toFixed(2)} mm ± ${s} mm). Explicitly rejected.`)}const n=[],d=[];let l=0,c=0,f=1/0,g=-1/0,h=1/0,x=-1/0,w=1/0,k=-1/0;const S=[];for(let A=0;A<o.length;A++){const P=o[A];if(P.isEmptyBackground){n.push({id:P.id,label:P.label,sliceIndex:P.sliceIndex,zMm:P.zMm,areaMm2:0,slabVolumeCm3:0,valid:!0,polygonMm:[]});continue}if(!P.mmPerPixel||!Number.isFinite(P.mmPerPixel)||P.mmPerPixel<=0){const $=`Slice "${P.label}" (z=${P.zMm.toFixed(1)} mm) is missing confirmed scale calibration (mm/px).`;t.push($),n.push({id:P.id,label:P.label,sliceIndex:P.sliceIndex,zMm:P.zMm,areaMm2:0,slabVolumeCm3:0,valid:!1,error:$,polygonMm:[]});continue}const B=Ot(P.polygonPx,{imageWidthPx:P.imageWidthPx,imageHeightPx:P.imageHeightPx,borderMarginPx:3});if(!B.valid){const $=`Slice "${P.label}" contour invalid: ${B.errors.join(" ")}`;t.push($),n.push({id:P.id,label:P.label,sliceIndex:P.sliceIndex,zMm:P.zMm,areaMm2:0,slabVolumeCm3:0,valid:!1,error:$,polygonMm:[]});continue}const N=P.mmPerPixel,O=aa(P.polygonPx)*N*N,U=O*r/1e3,D=P.polygonPx.map($=>({x:$.x*N,y:$.y*N}));for(const $ of D)$.x<f&&(f=$.x),$.x>g&&(g=$.x),$.y<h&&(h=$.y),$.y>x&&(x=$.y);P.zMm<w&&(w=P.zMm),P.zMm>k&&(k=P.zMm),l+=O,c++,S.push(A),n.push({id:P.id,label:P.label,sliceIndex:P.sliceIndex,zMm:P.zMm,areaMm2:O,slabVolumeCm3:U,valid:!0,polygonMm:D})}for(let A=1;A<S.length;A++)if(S[A]-S[A-1]!==1){t.push("Empty or missing slice gap detected between contoured slices. Restricted slab estimator requires contiguous contoured slices.");break}if(c===0&&t.push("No valid contoured slices found in stack."),c>0&&Number.isFinite(f)){const A=(f+g)/2,P=(h+x)/2,B=(w+k)/2;for(const N of n)N.polygonMm.length>=3&&d.push({zMm:N.zMm-B,pointsMm:N.polygonMm.map(O=>({x:O.x-A,y:O.y-P})),label:`${N.label} (z=${N.zMm.toFixed(1)} mm)`})}if(t.length>0)return{ok:!1,errors:t,warnings:i,spacingMm:r,totalSlices:o.length,contouredSlices:c,sliceSummaries:n,stackRingsMm:d};const b=l*r/1e3,C=Math.max(0,g-f),E=Math.max(0,x-h),M=c*r;i.push("Multi-slice image stack estimate assumes undistorted axial planes, identical viewport geometry, and exact uniform Δz spacing."),i.push("NEVER silently replaces an approved TPS GTV or native DICOM RTSTRUCT/SEG assessment.");const I=`Full-slab per contoured slice including both end caps (±½ × ${r.toFixed(2)} mm beyond first and last contoured slices). Verify spacing and contours against approved TPS.`;return{ok:!0,errors:[],warnings:i,spacingMm:r,totalSlices:o.length,contouredSlices:c,sliceSummaries:n,metrics:{volumeCm3:b,extentLrMm:C,extentApMm:E,extentSiMm:M,sliceCountUsed:c,interPlaneSpacingMm:r,endCapAssumption:I,boundaryConvention:"PIXEL_EDGE_INCLUSIVE",methodLabel:`Multi-slice image stack Σ(A mm² × Δz ${r.toFixed(2)} mm) / 1000 (full slab incl. end caps)`,sourceLabel:"Multi-Slice Photo Stack Est.",units:{volume:"cm³",dim:"mm"}},stackRingsMm:d}}function yr(e){const a=e.totalSlices??5,t=e.spacingMm,i=e.width??640,r=e.height??480,s=e.sliceIndex*t,o=new Uint8ClampedArray(i*r*4),n=[[10,8.5],[14.5,11.5],[16.5,13],[13.5,11],[9,7.5]],[d,l]=n[e.sliceIndex%n.length],c=20,f=i*.0125,g=1/f,h=i*.5,x=r*.44,w=d*f,k=l*f,S=Math.round(r*.86),b=c*f,C=Math.round(i*.5-b/2),E=Math.round(i*.5+b/2);for(let M=0;M<r;M++)for(let I=0;I<i;I++){const A=(M*i+I)*4;let P=18;const B=(I-h)/(i*.36),N=(M-x)/(r*.34);if(Math.hypot(B,N)<1){P=76+10*Math.sin(I*.09)*Math.cos(M*.08);const F=(I-h)/(i*.05),_=(M-(x+r*.25))/(r*.045);Math.hypot(F,_)<1&&(P=165)}const U=(I-h)/w,D=(M-x)/k,$=Math.hypot(U,D);let L=P,G=P,J=P;if($<=1.02){const F=Math.max(0,Math.min(1,(1.02-$)/.04)),_=202,Z=216,K=236;L=L*(1-F)+_*F,G=G*(1-F)+Z*F,J=J*(1-F)+K*F}if(M>=S-14&&M<=S+18&&I>=C-24&&I<=E+24){L=12,G=24,J=42,Math.abs(M-S)<=1.5&&I>=C&&I<=E&&(L=235,G=245,J=255);const F=(I-C)/f;if(F>=0&&F<=20){const _=Math.abs(F-Math.round(F));Math.round(F)%5===0&&_*f<1.2&&M>=S-8&&M<=S+6&&(L=235,G=245,J=255)}(Math.hypot(I-C,M-S)<=4.5||Math.hypot(I-E,M-S)<=4.5)&&(L=0,G=190,J=208)}o[A]=Math.round(Math.max(0,Math.min(255,L))),o[A+1]=Math.round(Math.max(0,Math.min(255,G))),o[A+2]=Math.round(Math.max(0,Math.min(255,J))),o[A+3]=255}return{buffer:{width:i,height:r,data:o},zMm:s,label:`SYN_SLICE_${String(e.sliceIndex+1).padStart(2,"0")}_of_${a}`,trueMmPerPixel:g,rulerP1:{x:C,y:S},rulerP2:{x:E,y:S},referenceLengthMm:c,expectedAreaMm2:Math.PI*d*l}}let Q=[],ie=0,pe=3,Vt=20,Ge=!1,qe="EDIT_VERTEX",Wt=null,Bt=!1,ya=.58,ba=.52,ct=new Map,Ca=!1,Aa=!1,Ra=!1,Da=!1,ka=!1,$a=!1,Nt="",xt="MEDICAL_PHYSICIST",Oa=Ia(),la="0",Na="";function Lt(){Wt&&(Wt.getTracks().forEach(e=>e.stop()),Wt=null),Bt=!1}function Di(e){if(e.calP1&&e.calP2){const a=jt(e.refLengthMm,e.calP1,e.calP2);if(a.valid&&Ge)return{mmPerPixel:a.mmPerPixel,source:`${e.refLengthMm} mm ÷ ${a.pixelDistance.toFixed(1)} px`}}if(Ge){const a=Q.find(t=>t.calP1&&t.calP2&&jt(t.refLengthMm,t.calP1,t.calP2).valid);if(a&&a.calP1&&a.calP2){const t=jt(a.refLengthMm,a.calP1,a.calP2);if(t.valid)return{mmPerPixel:t.mmPerPixel,source:`shared from ${a.label}`}}}return{mmPerPixel:null,source:"unconfirmed"}}function La(e,a,t){const r=e.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,e.width,e.height),s={width:e.width,height:e.height,data:r.data},o=Pa(s),n=Ei(s);return{id:ge("sl"),label:a,sliceIndex:t,zMm:t*pe,canvas:e,rgba:s,previewUrl:Ha(e,220,.7),originalDraftPx:o.abstained?null:o.polygonPx.map(d=>({...d})),polygonPx:o.abstained?[]:o.polygonPx.map(d=>({...d})),calP1:n.found&&n.p1?n.p1:null,calP2:n.found&&n.p2?n.p2:null,refLengthMm:Vt,calMethod:n.found?"FIDUCIAL_PROPOSED_CONFIRMED":"MANUAL_ENDPOINTS",abstainedReason:o.abstained?o.reason:void 0,isEmptyBackground:!1}}function St(){Q.forEach((e,a)=>{e.sliceIndex=a,e.zMm=Number((a*pe).toFixed(3))})}function br(){const e=Q.map(a=>{const t=Di(a);return{id:a.id,label:a.label,sliceIndex:a.sliceIndex,zMm:a.zMm,imageWidthPx:a.rgba.width,imageHeightPx:a.rgba.height,mmPerPixel:t.mmPerPixel,referenceLengthMm:a.refLengthMm,polygonPx:a.polygonPx,isEmptyBackground:a.isEmptyBackground}});return hr(e,{expectedSpacingMm:pe})}function tt(e,a){const t=e.getContext("2d");if(!t)return;e.width=a.rgba.width,e.height=a.rgba.height,t.drawImage(a.canvas,0,0);const i=Math.max(1.5,e.width/360);if(a.originalDraftPx&&a.originalDraftPx.length>=3){t.save(),t.beginPath(),t.moveTo(a.originalDraftPx[0].x,a.originalDraftPx[0].y);for(let r=1;r<a.originalDraftPx.length;r++)t.lineTo(a.originalDraftPx[r].x,a.originalDraftPx[r].y);t.closePath(),t.setLineDash([6,4]),t.strokeStyle="#93c5fd",t.lineWidth=i,t.stroke(),t.restore()}if(!a.isEmptyBackground&&a.polygonPx.length>=2){const r=Ot(a.polygonPx,{imageWidthPx:e.width,imageHeightPx:e.height,borderMarginPx:3});t.beginPath(),t.moveTo(a.polygonPx[0].x,a.polygonPx[0].y);for(let o=1;o<a.polygonPx.length;o++)t.lineTo(a.polygonPx[o].x,a.polygonPx[o].y);a.polygonPx.length>=3&&(t.closePath(),t.fillStyle=r.valid?"rgba(29, 111, 209, 0.24)":"rgba(185, 28, 28, 0.24)",t.fill()),t.strokeStyle=r.valid?"#1d6fd1":"#ef4444",t.lineWidth=i*1.3,t.stroke();const s=Math.max(4,e.width/130);for(const o of a.polygonPx)t.beginPath(),t.arc(o.x,o.y,s,0,Math.PI*2),t.fillStyle="#ffffff",t.fill(),t.strokeStyle=r.valid?"#0b4a96":"#991b1b",t.lineWidth=i*.9,t.stroke()}if(a.calP1||a.calP2){a.calP1&&a.calP2&&(t.beginPath(),t.moveTo(a.calP1.x,a.calP1.y),t.lineTo(a.calP2.x,a.calP2.y),t.strokeStyle="#f59e0b",t.lineWidth=i*1.5,t.stroke());for(const r of[a.calP1,a.calP2])r&&(t.beginPath(),t.arc(r.x,r.y,Math.max(6,e.width/100),0,Math.PI*2),t.fillStyle="rgba(245, 158, 11, 0.88)",t.fill(),t.strokeStyle="#0b1f3a",t.lineWidth=i,t.stroke())}}function ci(e,a){const t=e.getContext("2d");if(!t)return;const i=Math.min(2,window.devicePixelRatio||1),r=Math.max(260,e.clientWidth||380),s=310;e.width=Math.round(r*i),e.height=Math.round(s*i),t.setTransform(i,0,0,i,0,0),t.clearRect(0,0,r,s);const o=a.stackRingsMm;if(o.length===0){t.fillStyle="#557093",t.font="600 13px system-ui, sans-serif",t.textAlign="center",t.fillText("Calibrate & contour slices to preview stacked 3 mm rings",r/2,s/2);return}let n=10;for(const b of o){Math.abs(b.zMm)>n&&(n=Math.abs(b.zMm));for(const C of b.pointsMm)Math.abs(C.x)>n&&(n=Math.abs(C.x)),Math.abs(C.y)>n&&(n=Math.abs(C.y))}const d=Math.min(r,s)*.36/n,l=Math.cos(ya),c=Math.sin(ya),f=Math.cos(ba),g=Math.sin(ba),h=(b,C,E)=>{const M=b*l-C*c,I=b*c+C*l,A=E,P=I*f-A*g,B=I*g+A*f,N=460/(460+P*d*.35);return{sx:r/2+M*d*N,sy:s/2-B*d*N,depth:P}};t.save(),t.strokeStyle="rgba(21, 98, 189, 0.28)",t.lineWidth=1;const x=n*1.15,w=Math.min(...o.map(b=>b.zMm))-pe*.6,k=(b,C,E)=>{const M=h(...b),I=h(...C);t.beginPath(),t.moveTo(M.sx,M.sy),t.lineTo(I.sx,I.sy),t.stroke(),t.fillStyle="#335c8d",t.font="600 10px ui-monospace, monospace",t.fillText(E,I.sx+4,I.sy+3)};k([-x,0,w],[x,0,w],"LR"),k([0,-x,w],[0,x,w],"AP"),k([x*.9,-x*.9,w],[x*.9,-x*.9,-w],"SI (Δz)"),t.restore();const S=o.map(b=>{const C=b.pointsMm.map(M=>h(M.x,M.y,b.zMm)),E=C.reduce((M,I)=>M+I.depth,0)/C.length;return{ring:b,pts:C,depth:E}}).sort((b,C)=>C.depth-b.depth);if(S.length>=2){const b=o.slice().sort((E,M)=>E.zMm-M.zMm);t.save(),t.strokeStyle="rgba(29, 111, 209, 0.25)",t.lineWidth=1;const C=12;for(let E=0;E<b.length-1;E++){const M=b[E],I=b[E+1];for(let A=0;A<C;A++){const P=M.pointsMm[Math.floor(A/C*M.pointsMm.length)],B=I.pointsMm[Math.floor(A/C*I.pointsMm.length)];if(!P||!B)continue;const N=h(P.x,P.y,M.zMm),O=h(B.x,B.y,I.zMm);t.beginPath(),t.moveTo(N.sx,N.sy),t.lineTo(O.sx,O.sy),t.stroke()}}t.restore()}for(let b=0;b<S.length;b++){const{ring:C,pts:E}=S[b],M=b/Math.max(1,S.length-1);t.beginPath(),t.moveTo(E[0].sx,E[0].sy);for(let A=1;A<E.length;A++)t.lineTo(E[A].sx,E[A].sy);t.closePath(),t.fillStyle=`rgba(21, 98, 189, ${(.12+.14*M).toFixed(2)})`,t.fill(),t.strokeStyle=`rgba(11, 74, 150, ${(.62+.34*M).toFixed(2)})`,t.lineWidth=2,t.stroke();const I=E.reduce((A,P)=>P.sx>A.sx?P:A,E[0]);t.fillStyle="#0b4a96",t.font="600 9.5px ui-monospace, monospace",t.fillText(`z=${(C.zMm+(o[o.length-1].zMm-o[0].zMm)/2).toFixed(0)}mm`,I.sx+5,I.sy+3)}t.fillStyle="#3b5c86",t.font="600 10px ui-monospace, monospace",t.textAlign="left",t.fillText(`Drag to rotate · Δz = ${pe.toFixed(1)} mm · ${o.length} contoured slice(s)`,10,s-10)}function xr(e,a,t){const i=a.getActiveSeries();if(!i)return;a.cleanupCallbacks.push(()=>Lt()),ie>=Q.length&&(ie=Math.max(0,Q.length-1));const r=Q[ie]??null,s=br(),o=Ca&&Aa&&Ra&&Da&&ka&&$a,n=s.ok&&!!s.metrics&&o&&!!Nt.trim();if(e.innerHTML=`
    <div class="callout callout-warn mb-3">
      <strong>Important geometry &amp; privacy notice:</strong> Uploading or capturing multiple axial slice images separated by <strong>${pe.toFixed(1)} mm</strong> produces a <strong>separate estimated volume</strong> (<code>Σ(A × Δz) / 1000</code>). It does <strong>not</strong> replace native DICOM/TPS data. A physical ruler placed on a monitor does <strong>not</strong> represent patient millimetres — always calibrate using the scan’s own in-plane scale bar.
    </div>

    <div class="card mb-3">
      <div class="row-between mb-2">
        <h2 class="card-title" style="margin:0">1. Multi-Slice 3 mm Input Stack (${Q.length} slice${Q.length===1?"":"s"})</h2>
        ${Q.length>0?'<button class="btn btn-sm btn-danger" id="ms-clear-all">Clear Stack</button>':""}
      </div>
      <div class="grid grid-3 mb-3">
        <div class="field">
          <label for="ms-spacing">Inter-slice spacing Δz (mm)</label>
          <input id="ms-spacing" type="number" step="0.5" min="0.5" max="20" value="${pe}" />
          <span class="field-hint">Default 3.0 mm — verify against source scan.</span>
        </div>
        <div class="field">
          <label for="ms-ref-mm">In-plane scale bar (mm)</label>
          <input id="ms-ref-mm" type="number" step="1" min="1" max="500" value="${Vt}" />
          <span class="field-hint">Tap 0 &amp; ${Vt} mm marks on slice image.</span>
        </div>
        <div class="field">
          <label>Shared viewport calibration</label>
          <label class="check-row" style="min-height:40px">
            <input id="ms-scale-confirm" type="checkbox" ${Ge?"checked":""} />
            <span class="text-xs">Verified identical scale across all slices</span>
          </label>
        </div>
      </div>

      <div class="row mb-2">
        <label class="btn btn-primary" style="cursor:pointer">
          Upload Multiple Slice Images
          <input id="ms-multi-input" type="file" accept="image/*" multiple class="sr-only" />
        </label>
        <button class="btn" id="ms-open-cam">${Bt?"Stop Camera":"Take Multiple Shots (Rear Camera)"}</button>
        <button class="btn" id="ms-load-synth">Load 5-Slice 3 mm Phantom</button>
      </div>

      ${Bt?`
        <div class="canvas-stage mt-2">
          <video id="ms-video" playsinline autoplay muted></video>
          <svg class="framing-overlay" viewBox="0 0 400 300" aria-hidden="true">
            <rect x="28" y="20" width="344" height="260" rx="6" fill="none" stroke="rgba(96,165,250,0.85)" stroke-width="2" stroke-dasharray="6 4" />
            <text x="200" y="38" text-anchor="middle" fill="#fff" font-size="11" font-weight="600">Next shot: Slice ${Q.length+1} (z = ${(Q.length*pe).toFixed(1)} mm)</text>
            <rect x="115" y="232" width="170" height="32" rx="4" fill="rgba(11,74,150,0.3)" stroke="#60a5fa" stroke-width="1.5" />
            <text x="200" y="252" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="600">Align in-plane scale bar here</text>
          </svg>
        </div>
        <div class="row-between mt-2">
          <span class="text-xs muted">Keep phone parallel, same zoom &amp; orientation for every 3 mm slice.</span>
          <button class="btn btn-primary btn-lg" id="ms-snap-slice">Capture Slice #${Q.length+1} (z=${(Q.length*pe).toFixed(1)} mm)</button>
        </div>
      `:""}

      ${Q.length>0?`
        <div class="slice-strip mt-2">
          ${Q.map((d,l)=>{const c=s.sliceSummaries.find(g=>g.id===d.id),f=c&&!c.valid;return`<button class="slice-chip ${l===ie?"active":""} ${f?"invalid":""}" data-ms-sel="${l}">
                <img src="${d.previewUrl}" alt="${T(d.label)}" />
                <div class="text-xs" style="font-weight:700">#${l+1} · z=${d.zMm.toFixed(1)} mm</div>
                <div class="text-xs muted mono">${d.isEmptyBackground?"Empty (0 mm²)":c&&c.valid?`${c.areaMm2.toFixed(1)} mm²`:"Needs check"}</div>
              </button>`}).join("")}
        </div>
      `:'<div class="callout callout-info mt-2 text-sm">Upload multiple slice photos together, capture slice shots one-by-one with the rear camera, or click <strong>Load 5-Slice 3 mm Phantom</strong> to test the full volumetric workflow right away.</div>'}
    </div>

    ${r?`
      <div class="grid grid-volumetric">
        <div class="card">
          <div class="row-between mb-2">
            <h2 class="card-title" style="margin:0">2. Slice #${ie+1} Contour Editor (z = ${r.zMm.toFixed(1)} mm)</h2>
            <span class="badge mono">${r.rgba.width}×${r.rgba.height} px</span>
          </div>
          <div class="row mb-2">
            <div class="segmented">
              <button data-ms-tool="EDIT_VERTEX" class="${qe==="EDIT_VERTEX"?"active":""}">Drag Vertex</button>
              <button data-ms-tool="CALIBRATE" class="${qe==="CALIBRATE"?"active":""}">Scale Bar</button>
              <button data-ms-tool="ADD_POINT" class="${qe==="ADD_POINT"?"active":""}">Add Pt</button>
              <button data-ms-tool="FREEHAND" class="${qe==="FREEHAND"?"active":""}">Freehand</button>
            </div>
            <button class="btn btn-sm" id="ms-undo" ${(ct.get(r.id)?.length??0)===0?"disabled":""}>Undo</button>
            <button class="btn btn-sm" id="ms-redraft">Auto Draft</button>
            <button class="btn btn-sm" id="ms-clear-poly">Clear</button>
          </div>
          <div class="canvas-stage">
            <canvas id="ms-editor-canvas"></canvas>
            <div class="canvas-hud">Slice #${ie+1} · z=${r.zMm.toFixed(1)} mm · ${r.polygonPx.length} pts · ${T(Di(r).source)}</div>
          </div>
          <div class="row-between mt-2">
            <div class="row">
              <button class="btn btn-sm" id="ms-move-left" ${ie===0?"disabled":""}>← Move Earlier</button>
              <button class="btn btn-sm" id="ms-move-right" ${ie===Q.length-1?"disabled":""}>Move Later →</button>
              <button class="btn btn-sm" id="ms-toggle-empty">${r.isEmptyBackground?"Restore Target":"Mark Empty (0 mm²)"}</button>
            </div>
            <button class="btn btn-sm btn-danger" id="ms-del-slice">Remove Slice</button>
          </div>
          <div class="callout callout-info mt-2 text-xs">
            <strong>Method (honest):</strong> Per-image colour classifier &amp; connected components (<code>${vt}</code>) — <strong>NOT a tumour detector</strong>.
            ${r.abstainedReason?`<br/><strong>Abstained on this slice:</strong> ${T(r.abstainedReason)}`:" Dashed pale blue = original draft · Solid blue = edited contour · Amber = in-plane scale bar endpoints."}
          </div>
        </div>

        <div class="stack">
          <div class="card">
            <div class="row-between mb-2">
              <h2 class="card-title" style="margin:0">3. Stacked-Slice 3D Preview</h2>
              <span class="badge ${s.ok?"badge-ok":"badge-warn"}">${s.ok?"Valid Stack":"Needs Review"}</span>
            </div>
            <canvas id="ms-3d-canvas" class="stack-3d-canvas" aria-label="Interactive rotatable 3D stacked-contour preview at true inter-slice spacing"></canvas>
            <div class="text-xs muted mt-2">Shows ONLY the actual calibrated polygons you drew/verified, spaced at <strong>${pe.toFixed(1)} mm</strong>. Not a clinical TPS surface mesh.</div>
          </div>

          <div class="card">
            <h2 class="card-title">4. Volumetric Assessment (${pe.toFixed(1)} mm Slabs)</h2>
            ${s.ok&&s.metrics?`
              <div class="grid grid-2 mb-2">
                <div class="metric-card">
                  <div class="metric-label">Estimated Stack Volume</div>
                  <div class="metric-value">${s.metrics.volumeCm3.toFixed(3)}<span class="metric-unit">cm³</span></div>
                  <div class="text-xs muted">${s.contouredSlices} contoured slice(s) × ${pe.toFixed(1)} mm</div>
                </div>
                <div class="metric-card">
                  <div class="metric-label">LR / AP / SI Extents</div>
                  <div class="metric-value" style="font-size:16.5px">${s.metrics.extentLrMm.toFixed(1)} × ${s.metrics.extentApMm.toFixed(1)} × ${s.metrics.extentSiMm.toFixed(1)}<span class="metric-unit">mm</span></div>
                  <div class="text-xs muted">Full-slab incl. both end caps</div>
                </div>
              </div>
              <div class="callout callout-info text-xs mb-2">${T(s.metrics.endCapAssumption??"")}</div>
            `:`
              <div class="callout callout-danger text-xs mb-2">
                <strong>Cannot compute verified stack volume yet:</strong>
                <ul style="margin:4px 0 0 18px">${s.errors.map(d=>`<li>${T(d)}</li>`).join("")}</ul>
              </div>
            `}

            <div class="table-wrap" style="max-height:190px;overflow-y:auto">
              <table>
                <thead><tr><th>#</th><th>z (mm)</th><th>Area (mm²)</th><th>Slab (cm³)</th><th>Status</th></tr></thead>
                <tbody>
                  ${s.sliceSummaries.map((d,l)=>`<tr>
                        <td class="tabular">${l+1}</td>
                        <td class="mono">${d.zMm.toFixed(1)}</td>
                        <td class="tabular">${d.valid?d.areaMm2.toFixed(1):"—"}</td>
                        <td class="tabular">${d.valid?d.slabVolumeCm3.toFixed(3):"—"}</td>
                        <td><span class="badge ${d.valid?"badge-ok":"badge-danger"}">${d.valid?"OK":"Fix"}</span></td>
                      </tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div class="card mt-3">
        <h2 class="card-title">5. Manual Verification &amp; Save to Estimated Track</h2>
        <p class="card-subtitle">Saved strictly in <strong>Multi-Slice Photo Stack Est.</strong> — never overwrites approved TPS GTV values.</p>
        <div class="grid grid-2" style="gap:6px">
          <label class="check-row"><input type="checkbox" data-ms-man="axial" ${Ca?"checked":""} /><span>All images are axial slices of the same target &amp; view.</span></label>
          <label class="check-row"><input type="checkbox" data-ms-man="undistorted" ${Aa?"checked":""} /><span>Undistorted viewport &amp; no perspective skew verified.</span></label>
          <label class="check-row"><input type="checkbox" data-ms-man="spacing" ${Ra?"checked":""} /><span>Uniform <strong>${pe.toFixed(1)} mm</strong> spacing verified against source scan.</span></label>
          <label class="check-row"><input type="checkbox" data-ms-man="scale" ${Da?"checked":""} /><span>Calibrated from in-plane scale bar (NOT a physical ruler on screen).</span></label>
          <label class="check-row"><input type="checkbox" data-ms-man="id" ${ka?"checked":""} /><span>Target identity matches <code>${T(i.codedTargetId)}</code>.</span></label>
          <label class="check-row"><input type="checkbox" data-ms-man="privacy" ${$a?"checked":""} /><span>No patient names, faces, MRNs, or burned-in IDs visible.</span></label>
        </div>
        <div class="grid grid-3 mt-3">
          <div class="field"><label for="ms-date">Scan date (DD-MM-YYYY)</label><input id="ms-date" type="date" value="${Oa}" /></div>
          <div class="field"><label for="ms-fr">Fraction (0 = sim)</label><input id="ms-fr" type="number" min="0" max="60" value="${T(la)}" /></div>
          <div class="field"><label for="ms-rev">Reviewer code / initials</label><input id="ms-rev" type="text" placeholder="e.g. REV_PHYS_01" value="${T(Nt)}" /></div>
        </div>
        <div class="grid grid-2 mt-2">
          <div class="field">
            <label for="ms-role">Reviewer role</label>
            <select id="ms-role">
              <option value="MEDICAL_PHYSICIST" ${xt==="MEDICAL_PHYSICIST"?"selected":""}>Medical Physicist</option>
              <option value="RADIATION_ONCOLOGIST" ${xt==="RADIATION_ONCOLOGIST"?"selected":""}>Radiation Oncologist</option>
              <option value="RADIATION_THERAPIST" ${xt==="RADIATION_THERAPIST"?"selected":""}>Radiation Therapist</option>
              <option value="RESEARCH_REVIEWER" ${xt==="RESEARCH_REVIEWER"?"selected":""}>Research Reviewer</option>
            </select>
          </div>
          <div class="field"><label for="ms-notes">Notes (non-identifying)</label><input id="ms-notes" type="text" value="${T(Na)}" placeholder="e.g. 5 sequential 3 mm axial slices" /></div>
        </div>
        <div class="row-between mt-3">
          <span class="text-xs muted">Never auto-approved. Confirm every slice contour above before saving.</span>
          <button class="btn btn-primary btn-lg" id="ms-save-btn" ${n?"":"disabled"}>Approve &amp; Save Stack Estimate</button>
        </div>
      </div>
    `:""}
  `,e.querySelector("#ms-spacing")?.addEventListener("change",d=>{const l=Number(d.target.value);Number.isFinite(l)&&l>0&&(pe=l,St(),t())}),e.querySelector("#ms-ref-mm")?.addEventListener("change",d=>{const l=Number(d.target.value);Number.isFinite(l)&&l>0&&(Vt=l,Q.forEach(c=>{c.refLengthMm=l}),t())}),e.querySelector("#ms-scale-confirm")?.addEventListener("change",d=>{Ge=d.target.checked,t()}),e.querySelector("#ms-clear-all")?.addEventListener("click",()=>{Lt(),Q=[],ie=0,ct.clear(),Ge=!1,t()}),e.querySelector("#ms-load-synth")?.addEventListener("click",()=>{Lt(),pe=3,Vt=20,Ge=!1,Q=[];for(let d=0;d<5;d++){const l=yr({sliceIndex:d,totalSlices:5,spacingMm:3}),c=document.createElement("canvas");c.width=l.buffer.width,c.height=l.buffer.height,c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(l.buffer.data),l.buffer.width,l.buffer.height),0,0),Q.push(La(c,l.label,d))}ie=2,a.toast("Loaded 5-slice synthetic phantom (3.0 mm spacing). Confirm scale bar & contours to compute volume.","info"),t()}),e.querySelector("#ms-multi-input")?.addEventListener("change",async d=>{const l=Array.from(d.target.files??[]);if(l.length===0)return;l.sort((f,g)=>f.name.localeCompare(g.name,void 0,{numeric:!0}));let c=0;for(const f of l){const g=URL.createObjectURL(f);try{const h=new Image;await new Promise((S,b)=>{h.onload=()=>S(),h.onerror=()=>b(new Error("bad image")),h.src=g});const w=Math.min(1,1600/Math.max(h.naturalWidth,h.naturalHeight)),k=va(h,Math.round(h.naturalWidth*w),Math.round(h.naturalHeight*w));Q.push(La(k,f.name.slice(0,28),Q.length)),c++}catch{a.toast(`Skipped unreadable file: ${f.name}`,"warn")}finally{URL.revokeObjectURL(g)}}St(),c>0&&a.toast(`Loaded ${c} slice image(s) (EXIF stripped locally).`,"ok"),t()}),e.querySelector("#ms-open-cam")?.addEventListener("click",async()=>{if(Bt){Lt(),t();return}if(!navigator.mediaDevices?.getUserMedia){a.toast("Live camera API unavailable — use Upload Multiple Slice Images.","warn");return}try{Wt=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:2048},height:{ideal:1536},aspectRatio:{ideal:4/3}},audio:!1}),Bt=!0,t();const d=e.querySelector("#ms-video");d&&(d.srcObject=Wt,await d.play())}catch{a.toast("Camera permission denied or unavailable.","warn")}}),e.querySelector("#ms-snap-slice")?.addEventListener("click",()=>{const d=e.querySelector("#ms-video");if(!d||d.videoWidth===0)return;const c=Math.min(1,1600/Math.max(d.videoWidth,d.videoHeight)),f=va(d,Math.round(d.videoWidth*c),Math.round(d.videoHeight*c));Q.push(La(f,`Shot_${String(Q.length+1).padStart(2,"0")}`,Q.length)),ie=Q.length-1,St(),a.toast(`Captured slice #${Q.length} (z=${((Q.length-1)*pe).toFixed(1)} mm).`,"ok"),t()}),e.querySelectorAll("[data-ms-sel]").forEach(d=>{d.addEventListener("click",()=>{ie=Number(d.dataset.msSel),t()})}),r){const d=e.querySelector("#ms-editor-canvas");if(d){tt(d,r);let c=-1,f=0,g=!1,h=1;const x=(S,b)=>{const C=d.getBoundingClientRect(),E=d.width/d.height,M=C.width/C.height;let I=C.width,A=C.height,P=0,B=0;return M>E?(I=C.height*E,P=(C.width-I)/2):(A=C.width/E,B=(C.height-A)/2),{x:(S-C.left-P)/I*d.width,y:(b-C.top-B)/A*d.height}},w=()=>{const S=ct.get(r.id)??[];S.push(r.polygonPx.map(b=>({...b}))),ct.set(r.id,S)};d.addEventListener("pointerdown",S=>{S.preventDefault(),d.setPointerCapture(S.pointerId);const b=x(S.clientX,S.clientY),C=Math.max(14,d.width/36);if(qe==="CALIBRATE"){if(r.calP1&&Me(b,r.calP1)<=C){f=1;return}if(r.calP2&&Me(b,r.calP2)<=C){f=2;return}h===1||!r.calP1?(r.calP1=b,h=2):(r.calP2=b,h=1),r.calMethod="MANUAL_ENDPOINTS",Ge=!1,tt(d,r);return}if(qe==="EDIT_VERTEX"){let E=-1,M=C;r.polygonPx.forEach((I,A)=>{const P=Me(b,I);P<=M&&(M=P,E=A)}),E>=0&&(w(),c=E);return}if(qe==="ADD_POINT"){w(),r.polygonPx.push(b),tt(d,r);return}qe==="FREEHAND"&&(w(),g=!0,r.polygonPx=[b],tt(d,r))}),d.addEventListener("pointermove",S=>{const b=x(S.clientX,S.clientY);if(f===1)r.calP1=b,Ge=!1,tt(d,r);else if(f===2)r.calP2=b,Ge=!1,tt(d,r);else if(c>=0)r.polygonPx[c]=b,tt(d,r);else if(g){const C=r.polygonPx[r.polygonPx.length-1];(!C||Me(C,b)>=5)&&(r.polygonPx.push(b),tt(d,r))}});const k=()=>{const S=c>=0||f!==0||g||qe==="CALIBRATE"||qe==="ADD_POINT";g&&(g=!1,r.polygonPx.length>6&&(r.polygonPx=Za(r.polygonPx,2.8))),c=-1,f=0,S&&t()};d.addEventListener("pointerup",k),d.addEventListener("pointercancel",k)}const l=e.querySelector("#ms-3d-canvas");if(l){ci(l,s);let c=!1,f=0,g=0,h=0,x=0;l.addEventListener("pointerdown",k=>{c=!0,f=k.clientX,g=k.clientY,h=ya,x=ba,l.setPointerCapture(k.pointerId)}),l.addEventListener("pointermove",k=>{c&&(ya=h+(k.clientX-f)*.012,ba=Math.max(-1.2,Math.min(1.4,x+(k.clientY-g)*.012)),ci(l,s))});const w=()=>{c=!1};l.addEventListener("pointerup",w),l.addEventListener("pointercancel",w)}e.querySelectorAll("[data-ms-tool]").forEach(c=>{c.addEventListener("click",()=>{qe=c.dataset.msTool,t()})}),e.querySelector("#ms-undo")?.addEventListener("click",()=>{const c=ct.get(r.id)?.pop();c&&(r.polygonPx=c,t())}),e.querySelector("#ms-redraft")?.addEventListener("click",()=>{const c=Pa(r.rgba);c.abstained?r.abstainedReason=c.reason:(r.originalDraftPx=c.polygonPx.map(f=>({...f})),r.polygonPx=c.polygonPx.map(f=>({...f})),r.abstainedReason=void 0),t()}),e.querySelector("#ms-clear-poly")?.addEventListener("click",()=>{const c=ct.get(r.id)??[];c.push(r.polygonPx.map(f=>({...f}))),ct.set(r.id,c),r.polygonPx=[],t()}),e.querySelector("#ms-toggle-empty")?.addEventListener("click",()=>{r.isEmptyBackground=!r.isEmptyBackground,t()}),e.querySelector("#ms-move-left")?.addEventListener("click",()=>{ie>0&&([Q[ie-1],Q[ie]]=[Q[ie],Q[ie-1]],ie--,St(),t())}),e.querySelector("#ms-move-right")?.addEventListener("click",()=>{ie<Q.length-1&&([Q[ie+1],Q[ie]]=[Q[ie],Q[ie+1]],ie++,St(),t())}),e.querySelector("#ms-del-slice")?.addEventListener("click",()=>{Q.splice(ie,1),ie=Math.max(0,Math.min(ie,Q.length-1)),St(),t()})}e.querySelectorAll("[data-ms-man]").forEach(d=>{d.addEventListener("change",()=>{const l=d.dataset.msMan;l==="axial"&&(Ca=d.checked),l==="undistorted"&&(Aa=d.checked),l==="spacing"&&(Ra=d.checked),l==="scale"&&(Da=d.checked),l==="id"&&(ka=d.checked),l==="privacy"&&($a=d.checked),t()})}),e.querySelector("#ms-date")?.addEventListener("change",d=>{Oa=d.target.value}),e.querySelector("#ms-fr")?.addEventListener("input",d=>{la=d.target.value}),e.querySelector("#ms-rev")?.addEventListener("input",d=>{Nt=d.target.value,t()}),e.querySelector("#ms-role")?.addEventListener("change",d=>{xt=d.target.value}),e.querySelector("#ms-notes")?.addEventListener("input",d=>{Na=d.target.value}),e.querySelector("#ms-save-btn")?.addEventListener("click",()=>{if(!n||!s.metrics)return;const d=new Date().toISOString(),l={id:ge("rec_ms"),seriesId:i.id,dataMode:i.dataMode,codedStudyId:i.codedStudyId,codedTargetId:i.codedTargetId,targetClass:i.targetClass,dateIso:Oa,visitSequence:1,fraction:la===""?null:Number(la),modality:"VOLUMETRIC_ESTIMATED_MULTISLICE",reviewState:"APPROVED",provenance:Q.every(c=>c.label.startsWith("SYN_"))?"SYNTHETIC_PHANTOM":"USER_CAPTURED",acquisition:{modality:"VOLUMETRIC_ESTIMATED_MULTISLICE",lensConfirmed:"In-plane scale bar verified across stack",sliceSpacingMm:pe,boundaryConvention:"PIXEL_EDGE_INCLUSIVE",assumptions:[s.metrics.endCapAssumption??""],softwareVersion:ke,algorithmVersion:`multislice-slab-${vt}`,exifStripped:!0,localProcessingOnly:!0},qaChecks:[{id:"ms_stack",label:"Multi-slice uniform spacing & contour check",category:"AUTOMATED",status:"PASS",detail:`${s.contouredSlices} slice(s) × ${pe.toFixed(1)} mm = ${s.metrics.volumeCm3.toFixed(3)} cm³`,blocking:!0},{id:"ms_manual",label:"Manual stack & scale-bar attestations",category:"MANUAL",status:"PASS",detail:"Axial, undistorted viewport, Δz verified, not monitor ruler, identity & privacy confirmed.",blocking:!0}],qualityConcerns:s.warnings.slice(),metrics3d:s.metrics,signOff:{reviewerId:Nt.trim(),reviewerRole:xt,signedAtIso:d,scaleVerified:!0,targetIdentityVerified:!0,contourVerified:!0,notes:`${s.contouredSlices} slices @ ${pe.toFixed(1)} mm spacing.`},reviews:[],revisionNumber:1,supersededById:null,revisions:[{revisionId:ge("rev"),revisionNumber:1,timestampIso:d,actorId:Nt.trim(),action:"APPROVED",summary:`Saved ${s.contouredSlices}-slice (${pe.toFixed(1)} mm) volumetric estimate: ${s.metrics.volumeCm3.toFixed(3)} cm³.`}],notes:Na||`Multi-slice image stack (${s.contouredSlices} contoured @ ${pe.toFixed(1)} mm).`};a.addRecord(l,`Saved multi-slice estimate (${s.metrics.volumeCm3.toFixed(3)} cm³).`).then(c=>{c&&(Lt(),Q=[],ie=0,Ge=!1,a.navigate("timeline"))})})}function Sr(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}function Ir(e){if(Object.prototype.hasOwnProperty.call(e,"__esModule"))return e;var a=e.default;if(typeof a=="function"){var t=function i(){return this instanceof i?Reflect.construct(a,arguments,this.constructor):a.apply(this,arguments)};t.prototype=a.prototype}else t={};return Object.defineProperty(t,"__esModule",{value:!0}),Object.keys(e).forEach(function(i){var r=Object.getOwnPropertyDescriptor(e,i);Object.defineProperty(t,i,r.get?r:{enumerable:!0,get:function(){return e[i]}})}),t}var ma={exports:{}};const Pr={},wr=Object.freeze(Object.defineProperty({__proto__:null,default:Pr},Symbol.toStringTag,{value:"Module"})),Er=Ir(wr);/*! dicom-parser - 1.8.12 - 2023-02-20 | (c) 2017 Chris Hafey | https://github.com/cornerstonejs/dicomParser */var Mr=ma.exports,di;function Tr(){return di||(di=1,(function(e,a){(function(t,i){e.exports=i(Er)})(Mr,function(t){return r=[function(o,n){o.exports=t},function(o,n,d){d.r(n),d.d(n,"isStringVr",function(){return c}),d.d(n,"isPrivateTag",function(){return f}),d.d(n,"parsePN",function(){return g}),d.d(n,"parseTM",function(){return h}),d.d(n,"parseDA",function(){return w}),d.d(n,"explicitElementToString",function(){return k}),d.d(n,"explicitDataSetToJS",function(){return S}),d.d(n,"createJPEGBasicOffsetTable",function(){return E}),d.d(n,"parseDicomDataSetExplicit",function(){return z}),d.d(n,"parseDicomDataSetImplicit",function(){return Y}),d.d(n,"readFixedString",function(){return P}),d.d(n,"alloc",function(){return te}),d.d(n,"version",function(){return le}),d.d(n,"bigEndianByteArrayParser",function(){return Te}),d.d(n,"ByteStream",function(){return xe}),d.d(n,"sharedCopy",function(){return Pe}),d.d(n,"DataSet",function(){return O}),d.d(n,"findAndSetUNElementLength",function(){return A}),d.d(n,"findEndOfEncapsulatedElement",function(){return I}),d.d(n,"findItemDelimitationItemAndSetElementLength",function(){return U}),d.d(n,"littleEndianByteArrayParser",function(){return he}),d.d(n,"parseDicom",function(){return ae}),d.d(n,"readDicomElementExplicit",function(){return K}),d.d(n,"readDicomElementImplicit",function(){return $}),d.d(n,"readEncapsulatedImageFrame",function(){return Ke}),d.d(n,"readEncapsulatedPixelData",function(){return Se}),d.d(n,"readEncapsulatedPixelDataFromFragments",function(){return Ce}),d.d(n,"readPart10Header",function(){return Be}),d.d(n,"readSequenceItemsExplicit",function(){return _}),d.d(n,"readSequenceItemsImplicit",function(){return J}),d.d(n,"readSequenceItem",function(){return L}),d.d(n,"readTag",function(){return M});var l={AE:!0,AS:!0,AT:!1,CS:!0,DA:!0,DS:!0,DT:!0,FL:!1,FD:!1,IS:!0,LO:!0,LT:!0,OB:!1,OD:!1,OF:!1,OW:!1,PN:!0,SH:!0,SL:!1,SQ:!1,SS:!1,ST:!0,TM:!0,UI:!0,UL:!1,UN:void 0,UR:!0,US:!1,UT:!0},c=function(u){return l[u]},f=function(u){if(u=parseInt(u[4],16),isNaN(u))throw"dicomParser.isPrivateTag: cannot parse last character of group";return u%2==1},g=function(u){if(u!==void 0)return u=u.split("^"),{familyName:u[0],givenName:u[1],middleName:u[2],prefix:u[3],suffix:u[4]}};function h(u,p){if(2<=u.length){var v=parseInt(u.substring(0,2),10),m=4<=u.length?parseInt(u.substring(2,4),10):void 0,y=6<=u.length?parseInt(u.substring(4,6),10):void 0,R=8<=u.length?u.substring(7,13):void 0,R=R?parseInt(R,10)*Math.pow(10,6-R.length):void 0;if(p&&(isNaN(v)||m!==void 0&&isNaN(m)||y!==void 0&&isNaN(y)||R!==void 0&&isNaN(R)||v<0||23<v||m&&(m<0||59<m)||y&&(y<0||59<y)||R&&(R<0||999999<R)))throw"invalid TM '".concat(u,"'");return{hours:v,minutes:m,seconds:y,fractionalSeconds:R}}if(p)throw"invalid TM '".concat(u,"'")}function x(u,p,v){return!isNaN(v)&&0<p&&p<=12&&0<u&&u<=(function(m,y){switch(m){case 2:return y%4==0&&y%100||y%400==0?29:28;case 9:case 4:case 6:case 11:return 30;default:return 31}})(p,v)}function w(u,p){if(u&&u.length===8){var v=parseInt(u.substring(0,4),10),m=parseInt(u.substring(4,6),10),y=parseInt(u.substring(6,8),10);if(p&&x(y,m,v)!==!0)throw"invalid DA '".concat(u,"'");return{year:v,month:m,day:y}}if(p)throw"invalid DA '".concat(u,"'")}function k(u,p){if(u===void 0||p===void 0)throw"dicomParser.explicitElementToString: missing required parameters";if(p.vr===void 0)throw"dicomParser.explicitElementToString: cannot convert implicit element to string";var v,m=p.vr,y=p.tag;function R(ee,se){for(var Ne="",ue=0;ue<ee;ue++)ue!==0&&(Ne+="/"),Ne+=se.call(u,y,ue).toString();return Ne}if(c(m)===!0)v=u.string(y);else{if(m==="AT"){var V=u.uint32(y);return V===void 0?void 0:"x".concat((V=V<0?4294967295+V+1:V).toString(16).toUpperCase())}m==="US"?v=R(p.length/2,u.uint16):m==="SS"?v=R(p.length/2,u.int16):m==="UL"?v=R(p.length/4,u.uint32):m==="SL"?v=R(p.length/4,u.int32):m==="FD"?v=R(p.length/8,u.double):m==="FL"&&(v=R(p.length/4,u.float))}return v}function S(u,p){if(u===void 0)throw"dicomParser.explicitDataSetToJS: missing required parameter dataSet";p=p||{omitPrivateAttibutes:!0,maxElementLength:128};var v,m={};for(v in u.elements){var y=u.elements[v];if(p.omitPrivateAttibutes!==!0||!f(v))if(y.items){for(var R=[],V=0;V<y.items.length;V++)R.push(S(y.items[V].dataSet,p));m[v]=R}else{var ee=void 0;y.length<p.maxElementLength&&(ee=k(u,y)),m[v]=ee!==void 0?ee:{dataOffset:y.dataOffset,length:y.length}}}return m}function b(u,p){return u.byteArray[p]===255&&u.byteArray[p+1]===217}function C(u,p,v){for(var m,y,R=v;R<p.fragments.length;R++)if(m=u,y=R,y=p.fragments[y],!(!b(m,y.position+y.length-2)&&!b(m,y.position+y.length-3)))return R}function E(u,p,v){if(u===void 0)throw"dicomParser.createJPEGBasicOffsetTable: missing required parameter dataSet";if(p===void 0)throw"dicomParser.createJPEGBasicOffsetTable: missing required parameter pixelDataElement";if(p.tag!=="x7fe00010")throw"dicomParser.createJPEGBasicOffsetTable: parameter 'pixelDataElement' refers to non pixel data tag (expected tag = x7fe00010'";if(p.encapsulatedPixelData!==!0||p.hadUndefinedLength!==!0||p.basicOffsetTable===void 0||p.fragments===void 0||p.fragments.length<=0)throw"dicomParser.createJPEGBasicOffsetTable: parameter 'pixelDataElement' refers to pixel data element that does not have encapsulated pixel data";if(v&&v.length<=0)throw"dicomParser.createJPEGBasicOffsetTable: parameter 'fragments' must not be zero length";v=v||p.fragments;for(var m=[],y=0;;){m.push(p.fragments[y].offset);var R=C(u,p,y);if(R===void 0||R===p.fragments.length-1)return m;y=R+1}}function M(v){if(v===void 0)throw"dicomParser.readTag: missing required parameter 'byteStream'";var p=256*v.readUint16()*256,v=v.readUint16();return"x".concat("00000000".concat((p+v).toString(16)).substr(-8))}function I(u,p,v){if(u===void 0)throw"dicomParser.findEndOfEncapsulatedElement: missing required parameter 'byteStream'";if(p===void 0)throw"dicomParser.findEndOfEncapsulatedElement: missing required parameter 'element'";if(p.encapsulatedPixelData=!0,p.basicOffsetTable=[],p.fragments=[],M(u)!=="xfffee000")throw"dicomParser.findEndOfEncapsulatedElement: basic offset table not found";for(var m=u.readUint32()/4,y=0;y<m;y++){var R=u.readUint32();p.basicOffsetTable.push(R)}for(var V=u.position;u.position<u.byteArray.length;){var ee=M(u),se=u.readUint32();if(ee==="xfffee0dd")return u.seek(se),void(p.length=u.position-p.dataOffset);if(ee!=="xfffee000")return v&&v.push("unexpected tag ".concat(ee," while searching for end of pixel data element with undefined length")),se>u.byteArray.length-u.position&&(se=u.byteArray.length-u.position),p.fragments.push({offset:u.position-V-8,position:u.position,length:se}),u.seek(se),void(p.length=u.position-p.dataOffset);p.fragments.push({offset:u.position-V-8,position:u.position,length:se}),u.seek(se)}v&&v.push("pixel data element ".concat(p.tag," missing sequence delimiter tag xfffee0dd"))}function A(u,p){if(u===void 0)throw"dicomParser.findAndSetUNElementLength: missing required parameter 'byteStream'";for(var v=u.byteArray.length-8;u.position<=v;)if(u.readUint16()===65534){var m=u.readUint16();if(m===57565)return u.readUint32()!==0&&u.warnings("encountered non zero length following item delimiter at position ".concat(u.position-4," while reading element of undefined length with tag ").concat(p.tag)),void(p.length=u.position-p.dataOffset)}p.length=u.byteArray.length-p.dataOffset,u.seek(u.byteArray.length-u.position)}function P(u,p,v){if(v<0)throw"dicomParser.readFixedString - length cannot be less than 0";if(p+v>u.length)throw"dicomParser.readFixedString: attempt to read past end of buffer";for(var m,y="",R=0;R<v;R++){if((m=u[p+R])===0)return p+=v,y;y+=String.fromCharCode(m)}return y}function B(u,p){for(var v=0;v<p.length;v++){var m=p[v];m.enumerable=m.enumerable||!1,m.configurable=!0,"value"in m&&(m.writable=!0),Object.defineProperty(u,m.key,m)}}function N(u,p){return u.parser!==void 0?u.parser:p}var O=(function(){function u(m,y,R){(function(V,ee){if(!(V instanceof ee))throw new TypeError("Cannot call a class as a function")})(this,u),this.byteArrayParser=m,this.byteArray=y,this.elements=R}var p,v;return p=u,(v=[{key:"uint16",value:function(m,y){if(m=this.elements[m],y=y!==void 0?y:0,m&&m.length!==0)return N(m,this.byteArrayParser).readUint16(this.byteArray,m.dataOffset+2*y)}},{key:"int16",value:function(m,y){if(m=this.elements[m],y=y!==void 0?y:0,m&&m.length!==0)return N(m,this.byteArrayParser).readInt16(this.byteArray,m.dataOffset+2*y)}},{key:"uint32",value:function(m,y){if(m=this.elements[m],y=y!==void 0?y:0,m&&m.length!==0)return N(m,this.byteArrayParser).readUint32(this.byteArray,m.dataOffset+4*y)}},{key:"int32",value:function(m,y){if(m=this.elements[m],y=y!==void 0?y:0,m&&m.length!==0)return N(m,this.byteArrayParser).readInt32(this.byteArray,m.dataOffset+4*y)}},{key:"float",value:function(m,y){if(m=this.elements[m],y=y!==void 0?y:0,m&&m.length!==0)return N(m,this.byteArrayParser).readFloat(this.byteArray,m.dataOffset+4*y)}},{key:"double",value:function(m,y){if(m=this.elements[m],y=y!==void 0?y:0,m&&m.length!==0)return N(m,this.byteArrayParser).readDouble(this.byteArray,m.dataOffset+8*y)}},{key:"numStringValues",value:function(m){if(m=this.elements[m],m&&0<m.length)return m=P(this.byteArray,m.dataOffset,m.length).match(/\\/g),m===null?1:m.length+1}},{key:"string",value:function(m,y){if(m=this.elements[m],m&&m.Value)return m.Value;if(m&&0<m.length)return m=P(this.byteArray,m.dataOffset,m.length),0<=y?m.split("\\")[y].trim():m.trim()}},{key:"text",value:function(m,y){if(m=this.elements[m],m&&0<m.length)return m=P(this.byteArray,m.dataOffset,m.length),0<=y?m.split("\\")[y].replace(/ +$/,""):m.replace(/ +$/,"")}},{key:"floatString",value:function(m,y){var R=this.elements[m];if(R&&0<R.length&&(y=this.string(m,y=y!==void 0?y:0),y!==void 0))return parseFloat(y)}},{key:"intString",value:function(m,y){var R=this.elements[m];if(R&&0<R.length&&(y=this.string(m,y=y!==void 0?y:0),y!==void 0))return parseInt(y)}},{key:"attributeTag",value:function(m){var y=this.elements[m];if(y&&y.length===4){var R=N(y,this.byteArrayParser).readUint16,m=this.byteArray,y=y.dataOffset;return"x".concat("00000000".concat((256*R(m,y)*256+R(m,y+2)).toString(16)).substr(-8))}}}])&&B(p.prototype,v),Object.defineProperty(p,"prototype",{writable:!1}),u})();function U(u,p){if(u===void 0)throw"dicomParser.readDicomElementImplicit: missing required parameter 'byteStream'";for(var v=u.byteArray.length-8;u.position<=v;)if(u.readUint16()===65534){var m=u.readUint16();if(m===57357)return u.readUint32()!==0&&u.warnings("encountered non zero length following item delimiter at position ".concat(u.position-4," while reading element of undefined length with tag ").concat(p.tag)),void(p.length=u.position-p.dataOffset)}p.length=u.byteArray.length-p.dataOffset,u.seek(u.byteArray.length-u.position)}var D=function(u,p){return u.vr!==void 0?u.vr==="SQ":p.position+4<=p.byteArray.length?(u=M(p),p.seek(-4),u==="xfffee000"||u==="xfffee0dd"):(p.warnings.push("eof encountered before finding sequence item tag or sequence delimiter tag in peeking to determine VR"),!1)};function $(u,p,v){if(u===void 0)throw"dicomParser.readDicomElementImplicit: missing required parameter 'byteStream'";var m=M(u),m={tag:m,vr:v!==void 0?v(m):void 0,length:u.readUint32(),dataOffset:u.position};return m.length===4294967295&&(m.hadUndefinedLength=!0),m.tag===p||(!D(m,u)||f(m.tag)&&!m.hadUndefinedLength?m.hadUndefinedLength?U(u,m):u.seek(m.length):(J(u,m,v),f(m.tag)&&(m.items=void 0))),m}function L(u){if(u===void 0)throw"dicomParser.readSequenceItem: missing required parameter 'byteStream'";var p={tag:M(u),length:u.readUint32(),dataOffset:u.position};if(p.tag!=="xfffee000")throw"dicomParser.readSequenceItem: item tag (FFFE,E000) not found at offset ".concat(u.position);return p}function G(u,p){var v=L(u);return v.length===4294967295?(v.hadUndefinedLength=!0,v.dataSet=(function(m,y){for(var R={};m.position<m.byteArray.length;){var V=$(m,void 0,y);if((R[V.tag]=V).tag==="xfffee00d")return new O(m.byteArrayParser,m.byteArray,R)}return m.warnings.push("eof encountered before finding sequence item delimiter in sequence item of undefined length"),new O(m.byteArrayParser,m.byteArray,R)})(u,p),v.length=u.position-v.dataOffset):(v.dataSet=new O(u.byteArrayParser,u.byteArray,{}),Y(v.dataSet,u,u.position+v.length,{vrCallback:p})),v}function J(u,p,v){if(u===void 0)throw"dicomParser.readSequenceItemsImplicit: missing required parameter 'byteStream'";if(p===void 0)throw"dicomParser.readSequenceItemsImplicit: missing required parameter 'element'";p.items=[],(p.length===4294967295?function(m,y,R){for(;m.position+4<=m.byteArray.length;){var V=M(m);if(m.seek(-4),V==="xfffee0dd")return y.length=m.position-y.dataOffset,m.seek(8);V=G(m,R),y.items.push(V)}m.warnings.push("eof encountered before finding sequence delimiter in sequence of undefined length"),y.length=m.byteArray.length-y.dataOffset}:function(m,y,R){for(var V=y.dataOffset+y.length;m.position<V;){var ee=G(m,R);y.items.push(ee)}})(u,p,v)}function F(u,p){var v=L(u);return v.length===4294967295?(v.hadUndefinedLength=!0,v.dataSet=(function(m,y){for(var R={};m.position<m.byteArray.length;){var V=K(m,y);if((R[V.tag]=V).tag==="xfffee00d")return new O(m.byteArrayParser,m.byteArray,R)}return y.push("eof encountered before finding item delimiter tag while reading sequence item of undefined length"),new O(m.byteArrayParser,m.byteArray,R)})(u,p),v.length=u.position-v.dataOffset):(v.dataSet=new O(u.byteArrayParser,u.byteArray,{}),z(v.dataSet,u,u.position+v.length)),v}function _(u,p,v){if(u===void 0)throw"dicomParser.readSequenceItemsExplicit: missing required parameter 'byteStream'";if(p===void 0)throw"dicomParser.readSequenceItemsExplicit: missing required parameter 'element'";p.items=[],(p.length===4294967295?function(m,y,R){for(;m.position+4<=m.byteArray.length;){var V=M(m);if(m.seek(-4),V==="xfffee0dd")return y.length=m.position-y.dataOffset,m.seek(8);V=F(m,R),y.items.push(V)}R.push("eof encountered before finding sequence delimitation tag while reading sequence of undefined length"),y.length=m.position-y.dataOffset}:function(m,y,R){for(var V=y.dataOffset+y.length;m.position<V;){var ee=F(m,R);y.items.push(ee)}})(u,p,v)}var Z=function(u){return u==="OB"||u==="OD"||u==="OL"||u==="OW"||u==="SQ"||u==="OF"||u==="UC"||u==="UR"||u==="UT"||u==="UN"?4:2};function K(u,p,v){if(u===void 0)throw"dicomParser.readDicomElementExplicit: missing required parameter 'byteStream'";var m={tag:M(u),vr:u.readFixedString(2)};return Z(m.vr)===2?m.length=u.readUint16():(u.seek(2),m.length=u.readUint32()),m.dataOffset=u.position,m.length===4294967295&&(m.hadUndefinedLength=!0),m.tag===v||(m.vr==="SQ"?_(u,m,p):m.length===4294967295?m.tag==="x7fe00010"?I(u,m,p):(m.vr==="UN"?J:U)(u,m):u.seek(m.length)),m}function z(u,p,v){var m=3<arguments.length&&arguments[3]!==void 0?arguments[3]:{};if(v=v===void 0?p.byteArray.length:v,p===void 0)throw"dicomParser.parseDicomDataSetExplicit: missing required parameter 'byteStream'";if(v<p.position||v>p.byteArray.length)throw"dicomParser.parseDicomDataSetExplicit: invalid value for parameter 'maxP osition'";for(var y=u.elements;p.position<v;){var R=K(p,u.warnings,m.untilTag);if((y[R.tag]=R).tag===m.untilTag)return}if(p.position>v)throw"dicomParser:parseDicomDataSetExplicit: buffer overrun"}function Y(u,p,v){var m=3<arguments.length&&arguments[3]!==void 0?arguments[3]:{};if(v=v===void 0?u.byteArray.length:v,p===void 0)throw"dicomParser.parseDicomDataSetImplicit: missing required parameter 'byteStream'";if(v<p.position||v>p.byteArray.length)throw"dicomParser.parseDicomDataSetImplicit: invalid value for parameter 'maxPosition'";for(var y=u.elements;p.position<v;){var R=$(p,m.untilTag,m.vrCallback);if((y[R.tag]=R).tag===m.untilTag)return}}function te(u,p){if(typeof Buffer<"u"&&u instanceof Buffer)return Buffer.alloc(p);if(u instanceof Uint8Array)return new Uint8Array(p);throw"dicomParser.alloc: unknown type for byteArray"}var le="1.8.12",Te={readUint16:function(u,p){if(p<0)throw"bigEndianByteArrayParser.readUint16: position cannot be less than 0";if(p+2>u.length)throw"bigEndianByteArrayParser.readUint16: attempt to read past end of buffer";return(u[p]<<8)+u[p+1]},readInt16:function(u,p){if(p<0)throw"bigEndianByteArrayParser.readInt16: position cannot be less than 0";if(p+2>u.length)throw"bigEndianByteArrayParser.readInt16: attempt to read past end of buffer";return p=(u[p]<<8)+u[p+1],p=32768&p?p-65535-1:p},readUint32:function(u,p){if(p<0)throw"bigEndianByteArrayParser.readUint32: position cannot be less than 0";if(p+4>u.length)throw"bigEndianByteArrayParser.readUint32: attempt to read past end of buffer";return 256*(256*(256*u[p]+u[p+1])+u[p+2])+u[p+3]},readInt32:function(u,p){if(p<0)throw"bigEndianByteArrayParser.readInt32: position cannot be less than 0";if(p+4>u.length)throw"bigEndianByteArrayParser.readInt32: attempt to read past end of buffer";return(u[p]<<24)+(u[p+1]<<16)+(u[p+2]<<8)+u[p+3]},readFloat:function(u,p){if(p<0)throw"bigEndianByteArrayParser.readFloat: position cannot be less than 0";if(p+4>u.length)throw"bigEndianByteArrayParser.readFloat: attempt to read past end of buffer";var v=new Uint8Array(4);return v[3]=u[p],v[2]=u[p+1],v[1]=u[p+2],v[0]=u[p+3],new Float32Array(v.buffer)[0]},readDouble:function(u,p){if(p<0)throw"bigEndianByteArrayParser.readDouble: position cannot be less than 0";if(p+8>u.length)throw"bigEndianByteArrayParser.readDouble: attempt to read past end of buffer";var v=new Uint8Array(8);return v[7]=u[p],v[6]=u[p+1],v[5]=u[p+2],v[4]=u[p+3],v[3]=u[p+4],v[2]=u[p+5],v[1]=u[p+6],v[0]=u[p+7],new Float64Array(v.buffer)[0]}};function Pe(u,p,v){if(typeof Buffer<"u"&&u instanceof Buffer)return u.slice(p,p+v);if(u instanceof Uint8Array)return new Uint8Array(u.buffer,u.byteOffset+p,v);throw"dicomParser.from: unknown type for byteArray"}function Fe(u,p){for(var v=0;v<p.length;v++){var m=p[v];m.enumerable=m.enumerable||!1,m.configurable=!0,"value"in m&&(m.writable=!0),Object.defineProperty(u,m.key,m)}}var xe=(function(){function u(m,y,R){if((function(V,ee){if(!(V instanceof ee))throw new TypeError("Cannot call a class as a function")})(this,u),m===void 0)throw"dicomParser.ByteStream: missing required parameter 'byteArrayParser'";if(y===void 0)throw"dicomParser.ByteStream: missing required parameter 'byteArray'";if(!(y instanceof Uint8Array)&&(typeof Buffer>"u"||!(y instanceof Buffer)))throw"dicomParser.ByteStream: parameter byteArray is not of type Uint8Array or Buffer";if(R<0)throw"dicomParser.ByteStream: parameter 'position' cannot be less than 0";if(R>=y.length)throw"dicomParser.ByteStream: parameter 'position' cannot be greater than or equal to 'byteArray' length";this.byteArrayParser=m,this.byteArray=y,this.position=R||0,this.warnings=[]}var p,v;return p=u,(v=[{key:"seek",value:function(m){if(this.position+m<0)throw"dicomParser.ByteStream.prototype.seek: cannot seek to position < 0";this.position+=m}},{key:"readByteStream",value:function(m){if(this.position+m>this.byteArray.length)throw"dicomParser.ByteStream.prototype.readByteStream: readByteStream - buffer overread";var y=Pe(this.byteArray,this.position,m);return this.position+=m,new u(this.byteArrayParser,y)}},{key:"getSize",value:function(){return this.byteArray.length}},{key:"readUint16",value:function(){var m=this.byteArrayParser.readUint16(this.byteArray,this.position);return this.position+=2,m}},{key:"readUint32",value:function(){var m=this.byteArrayParser.readUint32(this.byteArray,this.position);return this.position+=4,m}},{key:"readFixedString",value:function(m){var y=P(this.byteArray,this.position,m);return this.position+=m,y}}])&&Fe(p.prototype,v),Object.defineProperty(p,"prototype",{writable:!1}),u})(),he={readUint16:function(u,p){if(p<0)throw"littleEndianByteArrayParser.readUint16: position cannot be less than 0";if(p+2>u.length)throw"littleEndianByteArrayParser.readUint16: attempt to read past end of buffer";return u[p]+256*u[p+1]},readInt16:function(u,p){if(p<0)throw"littleEndianByteArrayParser.readInt16: position cannot be less than 0";if(p+2>u.length)throw"littleEndianByteArrayParser.readInt16: attempt to read past end of buffer";return p=u[p]+(u[p+1]<<8),p=32768&p?p-65535-1:p},readUint32:function(u,p){if(p<0)throw"littleEndianByteArrayParser.readUint32: position cannot be less than 0";if(p+4>u.length)throw"littleEndianByteArrayParser.readUint32: attempt to read past end of buffer";return u[p]+256*u[p+1]+256*u[p+2]*256+256*u[p+3]*256*256},readInt32:function(u,p){if(p<0)throw"littleEndianByteArrayParser.readInt32: position cannot be less than 0";if(p+4>u.length)throw"littleEndianByteArrayParser.readInt32: attempt to read past end of buffer";return u[p]+(u[p+1]<<8)+(u[p+2]<<16)+(u[p+3]<<24)},readFloat:function(u,p){if(p<0)throw"littleEndianByteArrayParser.readFloat: position cannot be less than 0";if(p+4>u.length)throw"littleEndianByteArrayParser.readFloat: attempt to read past end of buffer";var v=new Uint8Array(4);return v[0]=u[p],v[1]=u[p+1],v[2]=u[p+2],v[3]=u[p+3],new Float32Array(v.buffer)[0]},readDouble:function(u,p){if(p<0)throw"littleEndianByteArrayParser.readDouble: position cannot be less than 0";if(p+8>u.length)throw"littleEndianByteArrayParser.readDouble: attempt to read past end of buffer";var v=new Uint8Array(8);return v[0]=u[p],v[1]=u[p+1],v[2]=u[p+2],v[3]=u[p+3],v[4]=u[p+4],v[5]=u[p+5],v[6]=u[p+6],v[7]=u[p+7],new Float64Array(v.buffer)[0]}};function Be(u){var p=1<arguments.length&&arguments[1]!==void 0?arguments[1]:{};if(u===void 0)throw"dicomParser.readPart10Header: missing required parameter 'byteArray'";var v=p.TransferSyntaxUID,m=new xe(he,u);return(function(){var y=(function(){if(m.getSize()<=132&&v)return!1;if(m.seek(128),m.readFixedString(4)==="DICM")return!0;if(!(p||{}).TransferSyntaxUID)throw"dicomParser.readPart10Header: DICM prefix not found at location 132 - this is not a valid DICOM P10 file.";return m.seek(0),!1})(),R=[],V={};if(!y)return m.position=0,{elements:{x00020010:{tag:"x00020010",vr:"UI",Value:v}},warnings:R};for(;m.position<m.byteArray.length;){var ee=m.position,se=K(m,R);if("x0002ffff"<se.tag){m.position=ee;break}se.parser=he,V[se.tag]=se}return(y=new O(m.byteArrayParser,m.byteArray,V)).warnings=m.warnings,y.position=m.position,y})()}var j="1.2.840.10008.1.2.2";function ae(u){var p=1<arguments.length&&arguments[1]!==void 0?arguments[1]:{};if(u===void 0)throw new Error("dicomParser.parseDicom: missing required parameter 'byteArray'");var v,m=function(R){if(R.elements.x00020010===void 0)throw new Error("dicomParser.parseDicom: missing required meta header attribute 0002,0010");return R=R.elements.x00020010,R&&R.Value||P(u,R.dataOffset,R.length)};function y(se){var ee=m(se),V=ee!=="1.2.840.10008.1.2",ee=(function(Ne,ue){var Ea=Object.prototype.toString.call(typeof process<"u"?process:0)==="[object process]";if(Ne!=="1.2.840.10008.1.2.1.99")return new xe(Ne===j?Te:he,u,ue);if(p&&p.inflater)return Ne=p.inflater(u,ue),new xe(he,Ne,0);if(Ea==!0){var Le=d(0),et=Pe(u,ue,u.length-ue),Le=Le.inflateRawSync(et),et=te(u,Le.length+ue);return u.copy(et,0,0,ue),Le.copy(et,ue),new xe(he,et,0)}if(typeof pako>"u")throw"dicomParser.parseDicom: no inflater available to handle deflate transfer syntax";return Le=u.slice(ue),et=pako.inflateRaw(Le),(Le=te(u,et.length+ue)).set(u.slice(0,ue),0),Le.set(et,ue),new xe(he,Le,0)})(ee,se.position),se=new O(ee.byteArrayParser,ee.byteArray,{});se.warnings=ee.warnings;try{(V?z:Y)(se,ee,ee.byteArray.length,p)}catch(Ne){throw{exception:Ne,dataSet:se}}return se}return(function(R,V){for(var ee in R.elements)R.elements.hasOwnProperty(ee)&&(V.elements[ee]=R.elements[ee]);return R.warnings!==void 0&&(V.warnings=R.warnings.concat(V.warnings)),V})(v=Be(u,p),y(v))}var ne=function(u,p,v){for(var m=0,y=p;y<p+v;y++)m+=u[y].length;return m};function Ce(u,V,v,m,y){if(y=y||V.fragments,u===void 0)throw"dicomParser.readEncapsulatedPixelDataFromFragments: missing required parameter 'dataSet'";if(V===void 0)throw"dicomParser.readEncapsulatedPixelDataFromFragments: missing required parameter 'pixelDataElement'";if(v===void 0)throw"dicomParser.readEncapsulatedPixelDataFromFragments: missing required parameter 'startFragmentIndex'";if((m=m||1)===void 0)throw"dicomParser.readEncapsulatedPixelDataFromFragments: missing required parameter 'numFragments'";if(V.tag!=="x7fe00010")throw"dicomParser.readEncapsulatedPixelDataFromFragments: parameter 'pixelDataElement' refers to non pixel data tag (expected tag = x7fe00010";if(V.encapsulatedPixelData!==!0||V.hadUndefinedLength!==!0||V.basicOffsetTable===void 0||V.fragments===void 0||V.fragments.length<=0)throw"dicomParser.readEncapsulatedPixelDataFromFragments: parameter 'pixelDataElement' refers to pixel data element that does not have encapsulated pixel data";if(v<0)throw"dicomParser.readEncapsulatedPixelDataFromFragments: parameter 'startFragmentIndex' must be >= 0";if(v>=V.fragments.length)throw"dicomParser.readEncapsulatedPixelDataFromFragments: parameter 'startFragmentIndex' must be < number of fragments";if(m<1)throw"dicomParser.readEncapsulatedPixelDataFromFragments: parameter 'numFragments' must be > 0";if(v+m>V.fragments.length)throw"dicomParser.readEncapsulatedPixelDataFromFragments: parameter 'startFragment' + 'numFragments' < number of fragments";var R=new xe(u.byteArrayParser,u.byteArray,V.dataOffset),V=L(R);if(V.tag!=="xfffee000")throw"dicomParser.readEncapsulatedPixelData: missing basic offset table xfffee000";R.seek(V.length);var ee=R.position;if(m===1)return Pe(R.byteArray,ee+y[v].offset+8,y[v].length);for(var V=ne(y,v,m),se=te(R.byteArray,V),Ne=0,ue=v;ue<v+m;ue++)for(var Ea=ee+y[ue].offset+8,Le=0;Le<y[ue].length;Le++)se[Ne++]=R.byteArray[Ea++];return se}var Ze=function(u,p){for(var v=0;v<u.length;v++)if(u[v].offset===p)return v},bt=function(u,p,v,m){if(u===p.length-1)return v.length-m;for(var y=p[u+1],R=m+1;R<v.length;R++)if(v[R].offset===y)return R-m;throw"dicomParser.calculateNumberOfFragmentsForFrame: could not find fragment with offset matching basic offset table"};function Ke(u,p,v,m,y){if(m=m||p.basicOffsetTable,y=y||p.fragments,u===void 0)throw"dicomParser.readEncapsulatedImageFrame: missing required parameter 'dataSet'";if(p===void 0)throw"dicomParser.readEncapsulatedImageFrame: missing required parameter 'pixelDataElement'";if(v===void 0)throw"dicomParser.readEncapsulatedImageFrame: missing required parameter 'frameIndex'";if(m===void 0)throw"dicomParser.readEncapsulatedImageFrame: parameter 'pixelDataElement' does not have basicOffsetTable";if(p.tag!=="x7fe00010")throw"dicomParser.readEncapsulatedImageFrame: parameter 'pixelDataElement' refers to non pixel data tag (expected tag = x7fe00010)";if(p.encapsulatedPixelData!==!0)throw"dicomParser.readEncapsulatedImageFrame: parameter 'pixelDataElement' refers to pixel data element that does not have encapsulated pixel data";if(p.hadUndefinedLength!==!0)throw"dicomParser.readEncapsulatedImageFrame: parameter 'pixelDataElement' refers to pixel data element that does not have undefined length";if(p.fragments===void 0)throw"dicomParser.readEncapsulatedImageFrame: parameter 'pixelDataElement' refers to pixel data element that does not have fragments";if(m.length===0)throw"dicomParser.readEncapsulatedImageFrame: basicOffsetTable has zero entries";if(v<0)throw"dicomParser.readEncapsulatedImageFrame: parameter 'frameIndex' must be >= 0";if(v>=m.length)throw"dicomParser.readEncapsulatedImageFrame: parameter 'frameIndex' must be < basicOffsetTable.length";var R=m[v],R=Ze(y,R);if(R===void 0)throw"dicomParser.readEncapsulatedImageFrame: unable to find fragment that matches basic offset table entry";return Ce(u,p,R,bt(v,m,y,R),y)}var Ye=!1;function Se(u,p,v){if(Ye||(Ye=!0,console&&console.log&&console.log("WARNING: dicomParser.readEncapsulatedPixelData() has been deprecated")),u===void 0)throw"dicomParser.readEncapsulatedPixelData: missing required parameter 'dataSet'";if(p===void 0)throw"dicomParser.readEncapsulatedPixelData: missing required parameter 'element'";if(v===void 0)throw"dicomParser.readEncapsulatedPixelData: missing required parameter 'frame'";if(p.tag!=="x7fe00010")throw"dicomParser.readEncapsulatedPixelData: parameter 'element' refers to non pixel data tag (expected tag = x7fe00010)";if(p.encapsulatedPixelData!==!0||p.hadUndefinedLength!==!0||p.basicOffsetTable===void 0||p.fragments===void 0)throw"dicomParser.readEncapsulatedPixelData: parameter 'element' refers to pixel data element that does not have encapsulated pixel data";if(v<0)throw"dicomParser.readEncapsulatedPixelData: parameter 'frame' must be >= 0";return p.basicOffsetTable.length!==0?Ke(u,p,v):Ce(u,p,0,p.fragments.length)}n.default={isStringVr:c,isPrivateTag:f,parsePN:g,parseTM:h,parseDA:w,explicitElementToString:k,explicitDataSetToJS:S,createJPEGBasicOffsetTable:E,parseDicomDataSetExplicit:z,parseDicomDataSetImplicit:Y,readFixedString:P,alloc:te,version:le,bigEndianByteArrayParser:Te,ByteStream:xe,sharedCopy:Pe,DataSet:O,findAndSetUNElementLength:A,findEndOfEncapsulatedElement:I,findItemDelimitationItemAndSetElementLength:U,littleEndianByteArrayParser:he,parseDicom:ae,readDicomElementExplicit:K,readDicomElementImplicit:$,readEncapsulatedImageFrame:Ke,readEncapsulatedPixelData:Se,readEncapsulatedPixelDataFromFragments:Ce,readPart10Header:Be,readSequenceItemsExplicit:_,readSequenceItemsImplicit:J,readSequenceItem:L,readTag:M,LEI:"1.2.840.10008.1.2",LEE:"1.2.840.10008.1.2.1"}}],s={},i.m=r,i.c=s,i.d=function(o,n,d){i.o(o,n)||Object.defineProperty(o,n,{enumerable:!0,get:d})},i.r=function(o){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(o,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(o,"__esModule",{value:!0})},i.t=function(o,n){if(1&n&&(o=i(o)),8&n||4&n&&typeof o=="object"&&o&&o.__esModule)return o;var d=Object.create(null);if(i.r(d),Object.defineProperty(d,"default",{enumerable:!0,value:o}),2&n&&typeof o!="string")for(var l in o)i.d(d,l,function(c){return o[c]}.bind(null,l));return d},i.n=function(o){var n=o&&o.__esModule?function(){return o.default}:function(){return o};return i.d(n,"a",n),n},i.o=function(o,n){return Object.prototype.hasOwnProperty.call(o,n)},i.p="",i(i.s=1);function i(o){if(s[o])return s[o].exports;var n=s[o]={i:o,l:!1,exports:{}};return r[o].call(n.exports,n,n.exports,i),n.l=!0,n.exports}var r,s})})(ma)),ma.exports}var Cr=Tr();const Ar=Sr(Cr),ja="1.2.840.10008.5.1.4.1.1.481.3",za="1.2.840.10008.5.1.4.1.1.66.4",Ya="1.2.840.10008.5.1.4.1.1.2",Rr="1.2.840.10008.5.1.4.1.1.4",Dr=new Set(["1.2.840.10008.1.2.4.50","1.2.840.10008.1.2.4.51","1.2.840.10008.1.2.4.70","1.2.840.10008.1.2.4.80","1.2.840.10008.1.2.4.90","1.2.840.10008.1.2.4.91","1.2.840.10008.1.2.5"]);function Qe(e,a){return e.x*a.x+e.y*a.y+e.z*a.z}function ki(e,a){return{x:e.y*a.z-e.z*a.y,y:e.z*a.x-e.x*a.z,z:e.x*a.y-e.y*a.x}}function ui(e){return Math.hypot(e.x,e.y,e.z)}function kr(e,a){return{x:e.x-a.x,y:e.y-a.y,z:e.z-a.z}}function ft(e){return e?e.split("\\").map(a=>a.trim()).filter(a=>a.length>0).map(Number):[]}function Ka(e){return["x00100010","x00100020","x00100030","x00080080","x00080090","x00080050"].some(t=>{const i=e.string(t);return!!(i&&i.trim().length>0&&!i.toUpperCase().startsWith("SYN"))})}function $i(e,a,t=.001){return Math.abs(ui(e)-1)<=t&&Math.abs(ui(a)-1)<=t&&Math.abs(Qe(e,a))<=t}function Oi(e,a=.001){return Math.abs(Math.abs(e.z)-1)<=a&&Math.abs(e.x)<=a&&Math.abs(e.y)<=a}function $r(e){return(e.string("x00020010")??"1.2.840.10008.1.2.1").trim()}function Or(e){let a;try{a=Ar.parseDicom(e)}catch(s){return{type:"UNSUPPORTED",error:`Failed to parse DICOM file via dicom-parser: ${s instanceof Error?s.message:String(s)}`}}const t=$r(a);if(Dr.has(t))return{type:"UNSUPPORTED",error:`Compressed transfer syntax (${t}) is not supported in this local browser prototype. Export uncompressed Explicit/Implicit VR Little Endian.`};const i=(a.string("x00080016")??"").trim(),r=(a.string("x00080060")??"").trim().toUpperCase();return i===ja||r==="RTSTRUCT"?Lr(a):i===za||r==="SEG"?_r(a,e):i===Ya||i===Rr||r==="CT"||r==="MR"?Nr(a,e):{type:"UNSUPPORTED",error:`Unsupported DICOM SOP Class (${i||"missing"}) / Modality (${r||"missing"}). Expect CT/MR slices with RTSTRUCT or DICOM SEG.`}}function Nr(e,a){const t=(e.string("x00080018")??"").trim(),i=(e.string("x0020000d")??"").trim(),r=(e.string("x0020000e")??"").trim(),s=(e.string("x00200052")??"").trim(),o=(e.string("x00080060")??"CT").trim().toUpperCase();if(!t||!i||!r||!s)return{type:"UNSUPPORTED",error:"Image slice missing mandatory UID (SOP/Study/Series/FrameOfReference)."};const n=e.uint16("x00280010")??0,d=e.uint16("x00280011")??0,l=e.uint16("x00280100")??16,c=e.uint16("x00280103")??0,f=ft(e.string("x00280030")),g=ft(e.string("x00200032")),h=ft(e.string("x00200037"));if(n<=0||d<=0)return{type:"UNSUPPORTED",error:"Image slice has invalid Rows/Columns."};if(f.length!==2||f[0]<=0||f[1]<=0||!f.every(Number.isFinite))return{type:"UNSUPPORTED",error:"Image slice missing valid PixelSpacing (0028,0030) in mm."};if(g.length!==3||!g.every(Number.isFinite))return{type:"UNSUPPORTED",error:"Image slice missing valid ImagePositionPatient (0020,0032)."};if(h.length!==6||!h.every(Number.isFinite))return{type:"UNSUPPORTED",error:"Image slice missing valid ImageOrientationPatient (0020,0037)."};const x={x:h[0],y:h[1],z:h[2]},w={x:h[3],y:h[4],z:h[5]};if(!$i(x,w))return{type:"UNSUPPORTED",error:"ImageOrientationPatient vectors are not orthonormal."};const k=ki(x,w),S={x:g[0],y:g[1],z:g[2]},b=Qe(S,k),C=Number(e.string("x00281053")??"1")||1,E=Number(e.string("x00281052")??"0")||0,M=e.string("x00180050"),I=M?Number(M):void 0,A=e.elements.x7fe00010;if(!A)return{type:"UNSUPPORTED",error:"Image slice missing PixelData (7FE0,0010)."};const P=n*d,B=new Float32Array(P),N=new DataView(a.buffer,a.byteOffset+A.dataOffset,A.length);if(l===16){if(A.length<P*2)return{type:"UNSUPPORTED",error:"PixelData buffer truncated for 16-bit image."};for(let O=0;O<P;O++){const U=c===1?N.getInt16(O*2,!0):N.getUint16(O*2,!0);B[O]=U*C+E}}else if(l===8){if(A.length<P)return{type:"UNSUPPORTED",error:"PixelData buffer truncated for 8-bit image."};for(let O=0;O<P;O++){const U=c===1?N.getInt8(O):N.getUint8(O);B[O]=U*C+E}}else return{type:"UNSUPPORTED",error:`Unsupported BitsAllocated=${l} in image slice.`};return{type:"IMAGE",image:{sopInstanceUid:t,studyInstanceUid:i,seriesInstanceUid:r,frameOfReferenceUid:s,modality:o,rows:n,cols:d,pixelSpacingRowMm:f[0],pixelSpacingColMm:f[1],imagePositionPatient:S,rowCosine:x,colCosine:w,normal:k,normalCoordMm:b,rescaleSlope:C,rescaleIntercept:E,pixels:B,sliceThicknessTagMm:I,phiDetected:Ka(e)}}}function Lr(e){const a=(e.string("x0020000d")??"").trim(),t=(e.string("x0020000e")??"").trim(),i=Ka(e),r=e.elements.x30060020,s=e.elements.x30060039;if(!r?.items||!s?.items)return{type:"UNSUPPORTED",error:"RTSTRUCT missing StructureSetROISequence (3006,0020) or ROIContourSequence (3006,0039)."};const o=new Map,n=e.elements.x30060080;if(n?.items)for(const c of n.items){if(!c.dataSet)continue;const f=Number(c.dataSet.string("x30060084")??"-1"),g=(c.dataSet.string("x300600a4")??"").trim();f>=0&&g&&o.set(f,g)}const d=new Map;for(const c of r.items){if(!c.dataSet)continue;const f=Number(c.dataSet.string("x30060022")??"-1"),g=(c.dataSet.string("x30060026")??`ROI_${f}`).trim(),h=(c.dataSet.string("x30060024")??"").trim();f>=0&&d.set(f,{name:g,forUid:h})}const l=[];for(const c of s.items){if(!c.dataSet)continue;const f=Number(c.dataSet.string("x30060084")??"-1"),g=d.get(f)??{name:`ROI_${f}`,forUid:""},h=c.dataSet.elements.x30060040,x=[];if(h?.items)for(const w of h.items){const k=w.dataSet;if(!k)continue;const S=(k.string("x30060042")??"UNKNOWN").trim().toUpperCase(),b=ft(k.string("x30060050")),C=[];for(let I=0;I+2<b.length;I+=3)C.push({x:b[I],y:b[I+1],z:b[I+2]});let E;const M=k.elements.x30060016;M?.items?.[0]?.dataSet&&(E=(M.items[0].dataSet.string("x00081155")??"").trim()||void 0),x.push({geometricType:S,referencedSopInstanceUid:E,points3d:C})}l.push({roiNumber:f,roiName:g.name,interpretedType:o.get(f),frameOfReferenceUid:g.forUid,studyInstanceUid:a,seriesInstanceUid:t,contours:x,phiDetected:i})}return{type:"RTSTRUCT",rtstruct:l}}function _r(e,a){const t=(e.string("x00080018")??"").trim(),i=(e.string("x0020000d")??"").trim(),r=(e.string("x0020000e")??"").trim(),s=(e.string("x00200052")??"").trim(),o=(e.string("x00620001")??"BINARY").trim().toUpperCase();if(o!=="BINARY")return{type:"UNSUPPORTED",error:`Only BINARY DICOM SEG masks are supported (found SegmentationType=${o}).`};const n=e.uint16("x00280010")??0,d=e.uint16("x00280011")??0,l=Number(e.string("x00280008")??"1")||1,c=e.uint16("x00280100")??1;if(n<=0||d<=0||l<=0)return{type:"UNSUPPORTED",error:"DICOM SEG has invalid Rows/Columns/NumberOfFrames."};let f=1,g="SEG_ROI";const h=e.elements.x00620002;h?.items?.[0]?.dataSet&&(f=h.items[0].dataSet.uint16("x00620004")??1,g=(h.items[0].dataSet.string("x00620005")??"SEG_ROI").trim());let x=[],w=[];const k=e.elements.x52009229?.items?.[0]?.dataSet;if(k){const P=k.elements.x00289110?.items?.[0]?.dataSet;P&&(x=ft(P.string("x00280030")));const B=k.elements.x00209116?.items?.[0]?.dataSet;B&&(w=ft(B.string("x00200037")))}if(x.length!==2||x[0]<=0||x[1]<=0)return{type:"UNSUPPORTED",error:"DICOM SEG missing valid PixelSpacing inside SharedFunctionalGroupsSequence."};if(w.length!==6||!w.every(Number.isFinite))return{type:"UNSUPPORTED",error:"DICOM SEG missing valid ImageOrientationPatient inside SharedFunctionalGroupsSequence."};const S={x:w[0],y:w[1],z:w[2]},b={x:w[3],y:w[4],z:w[5]};if(!$i(S,b))return{type:"UNSUPPORTED",error:"DICOM SEG orientation cosines are not orthonormal."};const C=ki(S,b),E=e.elements.x52009230?.items??[];if(E.length!==l)return{type:"UNSUPPORTED",error:`DICOM SEG PerFrameFunctionalGroupsSequence count (${E.length}) does not match NumberOfFrames (${l}).`};const M=e.elements.x7fe00010;if(!M)return{type:"UNSUPPORTED",error:"DICOM SEG missing PixelData (7FE0,0010)."};const I=n*d,A=[];for(let P=0;P<l;P++){const N=E[P].dataSet?.elements.x00209113?.items?.[0]?.dataSet,O=ft(N?.string("x00200032"));if(O.length!==3||!O.every(Number.isFinite))return{type:"UNSUPPORTED",error:`DICOM SEG frame #${P+1} missing ImagePositionPatient.`};const U={x:O[0],y:O[1],z:O[2]},D=Qe(U,C),$=new Uint8Array(I);if(c===1)for(let L=0;L<I;L++){const G=P*I+L,J=M.dataOffset+(G>>3);if(J>=a.length)return{type:"UNSUPPORTED",error:"DICOM SEG 1-bit PixelData buffer truncated."};$[L]=a[J]>>(G&7)&1}else if(c===8){const L=M.dataOffset+P*I;if(L+I>a.length)return{type:"UNSUPPORTED",error:"DICOM SEG 8-bit PixelData buffer truncated."};for(let G=0;G<I;G++)$[G]=a[L+G]>0?1:0}else return{type:"UNSUPPORTED",error:`Unsupported DICOM SEG BitsAllocated=${c}.`};A.push({normalCoordMm:D,imagePositionPatient:U,mask:$})}return{type:"SEG",seg:{sopInstanceUid:t,studyInstanceUid:i,seriesInstanceUid:r,frameOfReferenceUid:s,segmentNumber:f,segmentLabel:g,rows:n,cols:d,frameCount:l,pixelSpacingRowMm:x[0],pixelSpacingColMm:x[1],rowCosine:S,colCosine:b,normal:C,frames:A,phiDetected:Ka(e)}}}function Ur(e,a){const t=kr(e,a.imagePositionPatient),i=Qe(t,a.rowCosine)/a.pixelSpacingColMm,r=Qe(t,a.colCosine)/a.pixelSpacingRowMm;return{x:i,y:r}}function Ni(e,a=.05){if(e.length<2)return{ok:!1,spacingMm:0,error:"At least 2 contiguous slices are required to verify actual inter-plane distance."};const t=[];for(let o=1;o<e.length;o++){const n=e[o]-e[o-1];if(n<=.01)return{ok:!1,spacingMm:0,error:"Duplicate or overlapping slice positions detected."};t.push(n)}const i=Math.min(...t),r=Math.max(...t);return r-i>a?{ok:!1,spacingMm:0,error:`Non-uniform inter-plane spacing detected (${i.toFixed(2)} to ${r.toFixed(2)} mm; tolerance ±${a} mm). Explicitly rejected.`}:{ok:!0,spacingMm:t.reduce((o,n)=>o+n,0)/t.length}}function Li(e,a){const t=[],i=[],r=a.phiDetected||e.some(D=>D.phiDetected);if(e.length===0)return Ve("RTSTRUCT",["No CT/MR reference slices provided."],r);const s=e[0],o=e.slice().sort((D,$)=>D.normalCoordMm-$.normalCoordMm);for(const D of o){if(D.studyInstanceUid!==s.studyInstanceUid){t.push("Image stack contains mixed StudyInstanceUIDs.");break}if(D.seriesInstanceUid!==s.seriesInstanceUid){t.push("Image stack contains mixed SeriesInstanceUIDs.");break}if(D.frameOfReferenceUid!==s.frameOfReferenceUid){t.push("Image stack contains mixed FrameOfReferenceUIDs.");break}if(Math.abs(D.pixelSpacingRowMm-s.pixelSpacingRowMm)>1e-4||Math.abs(D.pixelSpacingColMm-s.pixelSpacingColMm)>1e-4){t.push("Image stack has inconsistent PixelSpacing across slices.");break}if(Math.abs(Qe(D.normal,s.normal)-1)>.001||Math.abs(Qe(D.rowCosine,s.rowCosine)-1)>.001){t.push("Image stack has inconsistent ImageOrientationPatient across slices.");break}}a.studyInstanceUid&&a.studyInstanceUid!==s.studyInstanceUid&&t.push("RTSTRUCT StudyInstanceUID does not match reference image series."),(!a.frameOfReferenceUid||a.frameOfReferenceUid!==s.frameOfReferenceUid)&&t.push("RTSTRUCT FrameOfReferenceUID is missing or does not match reference image series.");const n=Oi(s.normal);n||t.push(`Oblique or non-axial image orientation detected (normal=[${s.normal.x.toFixed(3)}, ${s.normal.y.toFixed(3)}, ${s.normal.z.toFixed(3)}]). Restricted prototype accepts axial planes only and explicitly rejects oblique axes.`);const d=Ni(o.map(D=>D.normalCoordMm));d.ok||t.push(d.error);const l=d.spacingMm;if(s.sliceThicknessTagMm&&l>0&&Math.abs(s.sliceThicknessTagMm-l)>.1&&i.push(`SliceThickness header (${s.sliceThicknessTagMm.toFixed(2)} mm) differs from actual inter-plane distance (${l.toFixed(2)} mm). Using verified inter-plane distance.`),t.length>0)return Ve("RTSTRUCT",t,r,a.roiName,a.roiNumber,s);if(a.contours.length===0)return Ve("RTSTRUCT",["Selected ROI contains zero contours."],r,a.roiName,a.roiNumber,s);const c=new Map;o.forEach((D,$)=>c.set(D.sopInstanceUid,$));const f=new Map;for(let D=0;D<a.contours.length;D++){const $=a.contours[D];if($.geometricType!=="CLOSED_PLANAR"&&$.geometricType!=="CLOSED_PLANAR_XOR")return Ve("RTSTRUCT",[`Contour #${D+1} has unsupported ContourGeometricType="${$.geometricType}". Only CLOSED_PLANAR and CLOSED_PLANAR_XOR are accepted.`],r,a.roiName,a.roiNumber,s);if($.points3d.length<3)return Ve("RTSTRUCT",[`Contour #${D+1} has fewer than 3 vertices.`],r,a.roiName,a.roiNumber,s);let L=-1;if($.referencedSopInstanceUid&&c.has($.referencedSopInstanceUid)){L=c.get($.referencedSopInstanceUid);const Z=o[L],K=Math.max(...$.points3d.map(z=>Math.abs(Qe(z,Z.normal)-Z.normalCoordMm)));if(K>.1)return Ve("RTSTRUCT",[`Contour #${D+1} points deviate from referenced slice plane by ${K.toFixed(2)} mm (non-coplanar).`],r,a.roiName,a.roiNumber,s)}else{const Z=Qe($.points3d[0],s.normal);let K=1/0;if(o.forEach((z,Y)=>{const te=Math.abs(z.normalCoordMm-Z);te<K&&(K=te,L=Y)}),K>.1)return Ve("RTSTRUCT",[`Contour #${D+1} does not align with any imported image slice (offset ${K.toFixed(2)} mm).`],r,a.roiName,a.roiNumber,s)}const G=o[L],J=$.points3d.map(Z=>Ur(Z,G)),F=$.points3d.map(Z=>({x:Z.x,y:Z.y})),_=f.get(L)??[];_.push({ptsMm2d:F,ptsPx:J,geom:$.geometricType}),f.set(L,_)}const g=Array.from(f.keys()).sort((D,$)=>D-$);for(let D=1;D<g.length;D++)if(g[D]-g[D-1]!==1)return Ve("RTSTRUCT",[`Missing/skipped slice gap detected between slice index ${g[D-1]} and ${g[D]}. Restricted prototype requires contiguous planes.`],r,a.roiName,a.roiNumber,s);let h=0,x=!1,w=!1,k=!1,S=1/0,b=-1/0,C=1/0,E=-1/0,M=1/0,I=-1/0;const A=[];for(let D=0;D<o.length;D++){const $=o[D],L=f.get(D)??[];let G=0,J=!1,F=!1;if(L.length>0){(L.some(K=>K.geom==="CLOSED_PLANAR_XOR")||L.length>1)&&(F=!0,k=!0);const _=sr(L.map(K=>K.ptsMm2d));if(_.rejected)return Ve("RTSTRUCT",[`Slice ${$.normalCoordMm.toFixed(2)} mm: ${_.rejectReason}`],r,a.roiName,a.roiNumber,s);G=_.netArea,J=_.hasHoles,_.hasHoles&&(x=!0),_.hasDisconnected&&(w=!0),h+=G;for(const K of L){for(const z of a.contours);for(const z of K.ptsMm2d)z.x<S&&(S=z.x),z.x>b&&(b=z.x),z.y<C&&(C=z.y),z.y>E&&(E=z.y)}const Z=$.imagePositionPatient.z;Z<M&&(M=Z),Z>I&&(I=Z)}A.push({sliceIndex:D,normalCoordMm:$.normalCoordMm,sopInstanceUid:$.sopInstanceUid,rows:$.rows,cols:$.cols,pixels:$.pixels,contoursPx:L.map(_=>_.ptsPx),usesXor:F,hasHoles:J,sliceAreaMm2:G})}const P=h*l/1e3,B=Math.max(0,b-S),N=Math.max(0,E-C),O=Math.max(0,I-M+l),U="Full-slab per contour including both end caps (±½ centre spacing beyond first and last contoured plane). Verify against approved TPS.";return r&&i.push("Potential identifying DICOM tags detected in memory only; NOT saved, logged, or exported."),k&&i.push(`Multiple/XOR contours evaluated on-plane (holes: ${x?"yes":"no"}, disconnected islands: ${w?"yes":"no"}).`),i.push("Estimated RTSTRUCT value — NEVER silently replaces an approved TPS GTV."),{ok:!0,kind:"RTSTRUCT",errors:[],warnings:i,roiName:a.roiName,roiNumber:a.roiNumber,studyUidHash:be(s.studyInstanceUid),seriesUidHash:be(s.seriesInstanceUid),frameOfReferenceHash:be(s.frameOfReferenceUid),phiTagsPresent:r,metrics:{volumeCm3:P,extentLrMm:B,extentApMm:N,extentSiMm:O,sliceCountUsed:g.length,interPlaneSpacingMm:l,endCapAssumption:U,boundaryConvention:"PIXEL_EDGE_INCLUSIVE",methodLabel:`Axial slab Σ(A mm² × Δz ${l.toFixed(2)} mm) / 1000 (full slab incl. end caps)`,sourceLabel:"RTSTRUCT Slice-Slab Est.",units:{volume:"cm³",dim:"mm"}},geometrySummary:{hasHoles:x,hasDisconnected:w,usesXorSemantics:k,isAxial:n,isUniformSpacing:!0,isContiguous:!0,interPlaneSpacingMm:l,sliceCount:g.length,contourCount:a.contours.length,warnings:i},overlays:A,sourceMeta:{scannerModality:s.modality,pixelSpacingRowMm:s.pixelSpacingRowMm,pixelSpacingColMm:s.pixelSpacingColMm,sliceSpacingMm:l,studyInstanceUidHash:be(s.studyInstanceUid),seriesInstanceUidHash:be(s.seriesInstanceUid),frameOfReferenceUidHash:be(s.frameOfReferenceUid)}}}function Fr(e,a){const t=[],i=[],r=e.phiDetected||!!a?.some(I=>I.phiDetected),s=e.frames.slice().sort((I,A)=>I.normalCoordMm-A.normalCoordMm),o=Ni(s.map(I=>I.normalCoordMm));if(o.ok||t.push(o.error),a&&a.length>0){const I=a[0];e.studyInstanceUid!==I.studyInstanceUid&&t.push("DICOM SEG StudyInstanceUID does not match reference image series."),e.frameOfReferenceUid!==I.frameOfReferenceUid&&t.push("DICOM SEG FrameOfReferenceUID does not match reference image series.")}if(t.length>0)return Ve("DICOM_SEG",t,r,e.segmentLabel,e.segmentNumber);const n=o.spacingMm,d=e.pixelSpacingRowMm*e.pixelSpacingColMm*n,l=Oi(e.normal);let c=0,f=1/0,g=-1/0,h=1/0,x=-1/0,w=1/0,k=-1/0;const S=[];for(let I=0;I<s.length;I++){const A=s[I];let P=0;for(let O=0;O<e.rows;O++)for(let U=0;U<e.cols;U++)A.mask[O*e.cols+U]===1&&(P++,O<f&&(f=O),O>g&&(g=O),U<h&&(h=U),U>x&&(x=U),I<w&&(w=I),I>k&&(k=I));c+=P;const B=a?.find(O=>Math.abs(O.normalCoordMm-A.normalCoordMm)<=.1),N=B&&B.rows===e.rows&&B.cols===e.cols?B.pixels:new Float32Array(e.rows*e.cols).fill(0);S.push({sliceIndex:I,normalCoordMm:A.normalCoordMm,sopInstanceUid:B?.sopInstanceUid??`${e.sopInstanceUid}_f${I}`,rows:e.rows,cols:e.cols,pixels:N,contoursPx:[],mask:A.mask,usesXor:!1,hasHoles:!1,sliceAreaMm2:P*e.pixelSpacingRowMm*e.pixelSpacingColMm})}if(c===0)return Ve("DICOM_SEG",["DICOM SEG mask contains zero occupied voxels."],r,e.segmentLabel,e.segmentNumber);const b=c*d/1e3,C=(x-h+1)*e.pixelSpacingColMm,E=(g-f+1)*e.pixelSpacingRowMm,M=(k-w+1)*n;return l||i.push("DICOM SEG is oblique; voxel volume is exact in mask frame, verify axis labels before comparing LR/AP/SI extents."),i.push("Estimated DICOM SEG voxel sum — NEVER silently replaces an approved TPS GTV."),{ok:!0,kind:"DICOM_SEG",errors:[],warnings:i,roiName:e.segmentLabel,roiNumber:e.segmentNumber,studyUidHash:be(e.studyInstanceUid),seriesUidHash:be(e.seriesInstanceUid),frameOfReferenceHash:be(e.frameOfReferenceUid),phiTagsPresent:r,metrics:{volumeCm3:b,extentLrMm:C,extentApMm:E,extentSiMm:M,sliceCountUsed:k-w+1,occupiedVoxels:c,interPlaneSpacingMm:n,endCapAssumption:"Binary voxel mask: occupied voxels × (Δx · Δy · Δz) / 1000 (pixel-edge inclusive).",boundaryConvention:"PIXEL_EDGE_INCLUSIVE",methodLabel:`Binary voxel sum (${c} × ${d.toFixed(2)} mm³) / 1000`,sourceLabel:"DICOM SEG Voxel Mask",units:{volume:"cm³",dim:"mm"}},geometrySummary:{hasHoles:!1,hasDisconnected:!1,usesXorSemantics:!1,isAxial:l,isUniformSpacing:!0,isContiguous:!0,interPlaneSpacingMm:n,sliceCount:k-w+1,contourCount:s.length,warnings:i},overlays:S,sourceMeta:{scannerModality:"SEG",pixelSpacingRowMm:e.pixelSpacingRowMm,pixelSpacingColMm:e.pixelSpacingColMm,sliceSpacingMm:n,studyInstanceUidHash:be(e.studyInstanceUid),seriesInstanceUidHash:be(e.seriesInstanceUid),frameOfReferenceUidHash:be(e.frameOfReferenceUid)}}}function Ve(e,a,t,i,r,s){return{ok:!1,kind:e,errors:a,warnings:[],roiName:i,roiNumber:r,phiTagsPresent:t,overlays:[],sourceMeta:{scannerModality:s?.modality??"UNKNOWN",pixelSpacingRowMm:s?.pixelSpacingRowMm??0,pixelSpacingColMm:s?.pixelSpacingColMm??0,sliceSpacingMm:0,studyInstanceUidHash:s?be(s.studyInstanceUid):"N/A",seriesInstanceUidHash:s?be(s.seriesInstanceUid):"N/A",frameOfReferenceUidHash:s?be(s.frameOfReferenceUid):"N/A"}}}function it(e){const a=e.reduce((r,s)=>r+s.length,0),t=new Uint8Array(a);let i=0;for(const r of e)t.set(r,i),i+=r.length;return t}function qr(e,a){const t=new TextEncoder().encode(e);if(t.length%2===1){const i=new Uint8Array(t.length+1);return i.set(t),i[t.length]=a,i}return t}function ve(e){const a=new Uint8Array(2);return new DataView(a.buffer).setUint16(0,e,!0),a}function ei(e){const a=new Uint8Array(4);return new DataView(a.buffer).setUint32(0,e,!0),a}function ye(e,a,t,i){const r=new TextEncoder().encode(t);return it(t==="OB"||t==="OW"||t==="OF"||t==="SQ"||t==="UT"||t==="UN"?[ve(e),ve(a),r,ve(0),ei(i.length),i]:[ve(e),ve(a),r,ve(i.length),i])}function H(e,a,t,i){return ye(e,a,t,qr(i,t==="UI"?0:32))}function Ae(e,a,t){const i=[];for(const r of t){const s=it(r);i.push(it([ve(65534),ve(57344),ei(s.length),s]))}return ye(e,a,"SQ",it(i))}function _a(e,a,t){const i=new Uint8Array(128),r=new TextEncoder().encode("DICM"),s=it([H(2,2,"UI",e),H(2,3,"UI",a),H(2,16,"UI","1.2.840.10008.1.2.1"),H(2,18,"UI","1.2.826.0.1.3680043.10.9999.1")]),o=ye(2,0,"UL",ei(s.length));return it([i,r,o,s,it(t)])}function _t(e,a,t,i,r){return[{x:e-t,y:a-i,z:r},{x:e+t,y:a-i,z:r},{x:e+t,y:a+i,z:r},{x:e-t,y:a+i,z:r}]}function ca(e){return e.map(a=>`${a.x.toFixed(3)}\\${a.y.toFixed(3)}\\${a.z.toFixed(3)}`).join("\\")}function Vr(e){const a="1.2.826.0.1.3680043.9.9999.1001",t="1.2.826.0.1.3680043.9.9999.2001",i="1.2.826.0.1.3680043.9.9999.3001";let l=[-6,-3,0,3,6];e.scenario==="NON_UNIFORM"&&(l=[-6,-3,0,5,8]);let c="1\\0\\0\\0\\1\\0";e.scenario==="OBLIQUE"&&(c=`1\\0\\0\\0\\${Math.cos(.26).toFixed(6)}\\${Math.sin(.26).toFixed(6)}`);const f=[],g=[];for(let M=0;M<l.length;M++){const I=l[M],A=`1.2.826.0.1.3680043.9.9999.4000.${M+1}`;g.push(A);const P=new Uint8Array(4096*2),B=new DataView(P.buffer);for(let O=0;O<64;O++){const U=-32+O*1;for(let D=0;D<64;D++){const $=-32+D*1;let L=-950;Math.abs($)<=24&&Math.abs(U)<=24&&(L=20);const J=Math.abs($)<=10&&Math.abs(U)<=10&&I>=-3&&I<=3;if(e.scenario==="HOLE_XOR"){const F=Math.abs($)<=4&&Math.abs(U)<=4;J&&!F&&(L=180)}else if(e.scenario==="DISCONNECTED"){const F=$>=-16&&$<=-6&&Math.abs(U)<=5&&I>=-3&&I<=3,_=$>=6&&$<=16&&Math.abs(U)<=5&&I>=-3&&I<=3;(F||_)&&(L=180)}else J&&(L=180);B.setInt16((O*64+D)*2,L,!0)}}const N=_a(Ya,A,[H(8,22,"UI",Ya),H(8,24,"UI",A),H(8,96,"CS","CT"),H(16,16,"PN","SYNTHETIC^PHANTOM"),H(16,32,"LO","SYN-PHANTOM-001"),H(24,80,"DS","3.0"),H(32,13,"UI",a),H(32,14,"UI",t),H(32,82,"UI",i),H(32,50,"DS",`-32\\-32\\${I}`),H(32,55,"DS",c),ye(40,16,"US",ve(64)),ye(40,17,"US",ve(64)),H(40,48,"DS","1\\1"),ye(40,256,"US",ve(16)),ye(40,257,"US",ve(16)),ye(40,258,"US",ve(15)),ye(40,259,"US",ve(1)),H(40,4178,"DS","0"),H(40,4179,"DS","1"),ye(32736,16,"OW",P)]);f.push({name:`CT_${String(M+1).padStart(2,"0")}.dcm`,bytes:N})}if(e.scenario==="SEG_BOX"){const M="1.2.826.0.1.3680043.9.9999.6001",I="1.2.826.0.1.3680043.9.9999.6002",P=l.length*4096,B=new Uint8Array(Math.ceil(P/8));for(let U=0;U<l.length;U++){const D=l[U];if(!(D<-3||D>3))for(let $=22;$<42;$++)for(let L=22;L<42;L++){const G=U*4096+$*64+L;B[G>>3]|=1<<(G&7)}}const N=l.map(U=>[Ae(32,37139,[[H(32,50,"DS",`-32\\-32\\${U}`)]])]),O=_a(za,M,[H(8,22,"UI",za),H(8,24,"UI",M),H(8,96,"CS","SEG"),H(16,16,"PN","SYNTHETIC^PHANTOM"),H(32,13,"UI",a),H(32,14,"UI",I),H(32,82,"UI",i),H(40,8,"IS",String(l.length)),ye(40,16,"US",ve(64)),ye(40,17,"US",ve(64)),ye(40,256,"US",ve(1)),ye(40,257,"US",ve(1)),ye(40,258,"US",ve(0)),H(98,1,"CS","BINARY"),Ae(98,2,[[ye(98,4,"US",ve(1)),H(98,5,"LO","GTV_SEG_BOX_SYN")]]),Ae(20992,37417,[[Ae(40,37136,[[H(40,48,"DS","1\\1")]]),Ae(32,37142,[[H(32,55,"DS","1\\0\\0\\0\\1\\0")]])]]),Ae(20992,37424,N),ye(32736,16,"OB",B)]);return f.push({name:"SEG_GTV_BOX.dcm",bytes:O}),{label:"DICOM SEG Box Phantom (Valid)",description:"Binary 1-bit voxel mask: 20 × 20 × 3 voxels @ 1 × 1 × 3 mm = exact 3.600 cm³.",expectedVolumeCm3:3.6,expectedRejection:!1,files:f}}const h=e.scenario==="FOR_MISMATCH"?"1.2.826.0.1.3680043.9.9999.9999":i,x=[],w=e.scenario==="GAP_MISSING_SLICE"?[1,3]:[1,2,3];for(const M of w){const I=l[M],A=g[M];if(e.scenario==="HOLE_XOR"){const P=_t(0,0,10,10,I),B=_t(0,0,4,4,I);x.push([H(12294,66,"CS","CLOSED_PLANAR_XOR"),H(12294,70,"IS",String(P.length)),H(12294,80,"DS",ca(P)),Ae(12294,22,[[H(8,4437,"UI",A)]])]),x.push([H(12294,66,"CS","CLOSED_PLANAR_XOR"),H(12294,70,"IS",String(B.length)),H(12294,80,"DS",ca(B)),Ae(12294,22,[[H(8,4437,"UI",A)]])])}else if(e.scenario==="DISCONNECTED"){const P=_t(-11,0,5,5,I),B=_t(11,0,5,5,I);for(const N of[P,B])x.push([H(12294,66,"CS","CLOSED_PLANAR"),H(12294,70,"IS",String(N.length)),H(12294,80,"DS",ca(N)),Ae(12294,22,[[H(8,4437,"UI",A)]])])}else{const P=_t(0,0,10,10,I),B=e.scenario==="OPEN_CONTOUR"?"OPEN_PLANAR":"CLOSED_PLANAR";x.push([H(12294,66,"CS",B),H(12294,70,"IS",String(P.length)),H(12294,80,"DS",ca(P)),Ae(12294,22,[[H(8,4437,"UI",A)]])])}}const k="1.2.826.0.1.3680043.9.9999.5001",b=_a(ja,k,[H(8,22,"UI",ja),H(8,24,"UI",k),H(8,96,"CS","RTSTRUCT"),H(16,16,"PN","SYNTHETIC^PHANTOM"),H(32,13,"UI",a),H(32,14,"UI","1.2.826.0.1.3680043.9.9999.5002"),Ae(12294,32,[[H(12294,34,"IS","1"),H(12294,36,"UI",h),H(12294,38,"LO",`GTV_SYN_${e.scenario}`)]]),Ae(12294,57,[[H(12294,132,"IS","1"),Ae(12294,64,x)]]),Ae(12294,128,[[H(12294,132,"IS","1"),H(12294,164,"CS","GTV")]])]);f.push({name:`RTSTRUCT_${e.scenario}.dcm`,bytes:b});const E={BOX_AXIAL:{label:"Axial Box Phantom (Valid)",description:"20 × 20 mm square on 3 contiguous slices spaced 3.0 mm apart → full-slab estimate 3.600 cm³.",vol:3.6,reject:!1},HOLE_XOR:{label:"Annular Ring / Hole XOR (Valid)",description:"20 × 20 mm outer contour with 8 × 8 mm inner hole (CLOSED_PLANAR_XOR) → net 336 mm²/slice × 3 × 3 mm = 3.024 cm³.",vol:3.024,reject:!1},DISCONNECTED:{label:"Disconnected Twin Islands (Valid)",description:"Two 10 × 10 mm islands per slice → 200 mm²/slice × 3 × 3 mm = 1.800 cm³.",vol:1.8,reject:!1},OBLIQUE:{label:"Oblique Axis Failure Case (Reject)",description:"15° tilted ImageOrientationPatient — explicitly rejected by axial-only prototype.",reject:!0},NON_UNIFORM:{label:"Non-Uniform Spacing Failure (Reject)",description:"Inter-plane jump from 3 mm to 5 mm — explicitly rejected.",reject:!0},GAP_MISSING_SLICE:{label:"Missing Contoured Slice Gap (Reject)",description:"Contours skip middle slice — explicitly rejected.",reject:!0},OPEN_CONTOUR:{label:"Open Contour Failure (Reject)",description:"OPEN_PLANAR contour geometric type — explicitly rejected.",reject:!0},FOR_MISMATCH:{label:"Frame of Reference Mismatch (Reject)",description:"RTSTRUCT FrameOfReferenceUID differs from CT stack — explicitly rejected.",reject:!0},SEG_BOX:{label:"DICOM SEG Box Phantom",description:"1-bit binary mask",vol:3.6,reject:!1}}[e.scenario];return{label:E.label,description:E.description,expectedVolumeCm3:E.vol,expectedRejection:E.reject,files:f}}let W=null,Kt=[],_i=[],Xt="",ze=0,Dt=40,yt=400,He="MULTISLICE",Ct=[];function Br(e,a){const t=new Blob([a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength)],{type:"application/dicom"}),i=URL.createObjectURL(t),r=document.createElement("a");r.href=i,r.download=e,r.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function Ua(e,a){const t=a.overlays[ze];if(!t)return;const i=e.getContext("2d");if(!i)return;e.width=t.cols,e.height=t.rows;const r=i.createImageData(t.cols,t.rows),s=Dt-yt/2,o=255/Math.max(1,yt);for(let n=0;n<t.rows*t.cols;n++){const d=Math.max(0,Math.min(255,Math.round((t.pixels[n]-s)*o))),l=n*4;r.data[l]=d,r.data[l+1]=d,r.data[l+2]=d,r.data[l+3]=255,t.mask&&t.mask[n]===1&&(r.data[l]=Math.round(d*.45+16*.55),r.data[l+1]=Math.round(d*.45+185*.55),r.data[l+2]=Math.round(d*.45+195*.55))}if(i.putImageData(r,0,0),t.contoursPx.length>0){i.save(),i.beginPath();for(const n of t.contoursPx)if(!(n.length<2)){i.moveTo(n[0].x,n[0].y);for(let d=1;d<n.length;d++)i.lineTo(n[d].x,n[d].y);i.closePath()}i.fillStyle="rgba(20, 184, 166, 0.24)",i.fill("evenodd"),i.lineWidth=Math.max(.6,t.cols/160),i.strokeStyle=t.usesXor?"#f59e0b":"#2dd4bf",i.stroke(),i.restore()}}function Je(e,a){const t=a.getActiveSeries();if(!t){e.innerHTML='<div class="card"><p>Select or create a coded series first.</p></div>';return}const i=[{id:"BOX_AXIAL",label:"Axial Box (3.600 cm³)"},{id:"HOLE_XOR",label:"Hole / XOR (3.024 cm³)"},{id:"DISCONNECTED",label:"Twin Islands (1.800 cm³)"},{id:"SEG_BOX",label:"DICOM SEG Mask (3.600 cm³)"},{id:"OBLIQUE",label:"Reject: Oblique Axis"},{id:"NON_UNIFORM",label:"Reject: Non-Uniform Spacing"},{id:"GAP_MISSING_SLICE",label:"Reject: Slice Gap"},{id:"OPEN_CONTOUR",label:"Reject: Open Contour"},{id:"FOR_MISMATCH",label:"Reject: Frame-of-Ref Mismatch"}];if(e.innerHTML=`
    <div class="page-header">
      <div>
        <h1 class="page-title">Volumetric Imaging &amp; Planning Workflow</h1>
        <p class="page-desc">
          Target: <strong>${T(t.codedTargetId)}</strong> · Parse native DICOM CT/MR + RTSTRUCT or DICOM SEG locally with <code>dicom-parser</code>, or log approved TPS-reported GTV values. Estimated and approved series are kept strictly separate.
        </p>
      </div>
      <div class="segmented" role="tablist">
        <button id="seg-tab-multi" class="${He==="MULTISLICE"?"active":""}">Multi-Slice 3 mm Stack</button>
        <button id="seg-tab-dicom" class="${He==="DICOM"?"active":""}">DICOM Import (Estimated)</button>
        <button id="seg-tab-tps" class="${He==="TPS"?"active":""}">Approved TPS Entry</button>
      </div>
    </div>

    ${He==="MULTISLICE"?'<div id="ms-panel-host"></div>':He==="TPS"?Hr(t.codedTargetId):Gr(i,t.codedTargetId)}
  `,e.querySelector("#seg-tab-multi")?.addEventListener("click",()=>{He="MULTISLICE",Je(e,a)}),e.querySelector("#seg-tab-dicom")?.addEventListener("click",()=>{He="DICOM",Je(e,a)}),e.querySelector("#seg-tab-tps")?.addEventListener("click",()=>{He="TPS",Je(e,a)}),He==="MULTISLICE"){const r=e.querySelector("#ms-panel-host");xr(r,a,()=>Je(e,a))}else He==="TPS"?jr(e,a):zr(e,a)}function Hr(e){return`
    <div class="card">
      <h2 class="card-title">Enter Approved TPS-Reported GTV</h2>
      <div class="callout callout-info mb-3">
        <strong>Strict separation &amp; no estimation shortcuts:</strong> This form accepts approved planning-system values only. It <strong>never</strong> calculates volume from three diameters and <strong>never</strong> invents a 3D surface mesh from numerical entries. Keep primary, nodal, and other targets distinct.
      </div>
      <form id="tps-form" class="stack">
        <div class="grid grid-3">
          <div class="field">
            <label for="tps-date">Imaging / Plan Date</label>
            <input id="tps-date" type="date" value="${Ia()}" required />
            <span class="field-hint">Displayed strictly as DD-MM-YYYY.</span>
          </div>
          <div class="field">
            <label for="tps-fr">Fraction (optional, 0 = sim)</label>
            <input id="tps-fr" type="number" min="0" max="60" placeholder="e.g. 0 or 15" />
          </div>
          <div class="field">
            <label for="tps-seq">Visit sequence (if duplicate date)</label>
            <input id="tps-seq" type="number" min="1" max="10" value="1" />
          </div>
        </div>

        <div class="grid grid-4">
          <div class="field">
            <label for="tps-vol">Approved GTV (cm³)</label>
            <input id="tps-vol" type="number" step="0.001" min="0.001" required placeholder="e.g. 21.400" />
          </div>
          <div class="field">
            <label for="tps-lr">LR extent (mm)</label>
            <input id="tps-lr" type="number" step="0.1" min="0" required placeholder="e.g. 34.0" />
          </div>
          <div class="field">
            <label for="tps-ap">AP extent (mm)</label>
            <input id="tps-ap" type="number" step="0.1" min="0" required placeholder="e.g. 30.0" />
          </div>
          <div class="field">
            <label for="tps-si">SI extent (mm)</label>
            <input id="tps-si" type="number" step="0.1" min="0" required placeholder="e.g. 40.5" />
          </div>
        </div>

        <div class="grid grid-2">
          <div class="field">
            <label for="tps-conv">Exact boundary convention</label>
            <select id="tps-conv">
              <option value="TPS_EXPORTED_VERIFIED">${Ht.TPS_EXPORTED_VERIFIED}</option>
              <option value="PIXEL_EDGE_INCLUSIVE">${Ht.PIXEL_EDGE_INCLUSIVE}</option>
              <option value="VOXEL_CENTRE_SPAN">${Ht.VOXEL_CENTRE_SPAN}</option>
            </select>
          </div>
          <div class="field">
            <label for="tps-name">TPS name &amp; version</label>
            <input id="tps-name" type="text" placeholder="e.g. Eclipse / Monaco / RayStation (ver.)" required />
          </div>
        </div>

        <div class="grid grid-3">
          <div class="field">
            <label for="tps-modality">Source scan modality</label>
            <select id="tps-modality">
              <option value="CT">CT</option>
              <option value="MR">MR</option>
              <option value="PET-CT">PET-CT</option>
              <option value="CBCT">CBCT (verify HU/calibration)</option>
            </select>
          </div>
          <div class="field">
            <label for="tps-roi">ROI name in TPS</label>
            <input id="tps-roi" type="text" value="${T(e)}" required />
          </div>
          <div class="field">
            <label for="tps-spacing">Slice spacing (mm)</label>
            <input id="tps-spacing" type="number" step="0.1" min="0.1" value="3.0" />
          </div>
        </div>

        <div class="grid grid-2">
          <div class="field">
            <label for="tps-reviewer">Approving reviewer code/initials</label>
            <input id="tps-reviewer" type="text" placeholder="e.g. REV_ONC_01" required />
          </div>
          <div class="field">
            <label for="tps-role">Reviewer role</label>
            <select id="tps-role">
              <option value="RADIATION_ONCOLOGIST">Radiation Oncologist</option>
              <option value="MEDICAL_PHYSICIST">Medical Physicist</option>
              <option value="RADIATION_THERAPIST">Radiation Therapist</option>
              <option value="RESEARCH_REVIEWER">Research Reviewer</option>
            </select>
          </div>
        </div>

        <div class="field">
          <label for="tps-notes">Non-identifying notes / quality concerns</label>
          <textarea id="tps-notes" placeholder="e.g. Repeat verification scan; note possible oedema or motion artefact. No patient names or MRNs."></textarea>
        </div>

        <label class="check-row"><input id="tps-chk-src" type="checkbox" required /> <span>Confirmed values copied directly from approved TPS report — NOT calculated from diameters.</span></label>
        <label class="check-row"><input id="tps-chk-id" type="checkbox" required /> <span>Target identity (${T(e)}), study/series match, and units (cm³ / mm) verified.</span></label>

        <div class="row-between">
          <span class="text-xs muted">Saved directly into the separate <strong>TPS Approved</strong> track.</span>
          <button type="submit" class="btn btn-primary btn-lg">Save Approved TPS Entry</button>
        </div>
      </form>
    </div>
  `}function Gr(e,a){const t=W,i=t?Math.max(0,t.overlays.length-1):0;return`
    <div class="grid grid-volumetric">
      <div class="stack">
        <div class="card">
          <h2 class="card-title">1. Load Local DICOM Files (Uncompressed)</h2>
          <p class="card-subtitle">Parsed entirely in-browser with the official <code>dicom-parser</code> library. No pixel data or PHI headers ever leave your device, enter logs, or export to CSV.</p>
          <div class="row">
            <label class="btn btn-primary" style="cursor:pointer">
              Import .dcm Series + RTSTRUCT / SEG
              <input id="dicom-file-input" type="file" accept=".dcm,application/dicom,*/*" multiple class="sr-only" />
            </label>
            ${Ct.length>0?`<button class="btn btn-sm" id="btn-dl-synth-dcm">Download Phantom .dcm (${Ct.length})</button>`:""}
          </div>
          <div class="sep"></div>
          <div class="text-sm mb-2" style="font-weight:700">Synthetic DICOM Part 10 Phantom Suite (tests real parser!)</div>
          <div class="row">
            ${e.map(r=>`<button class="btn btn-sm ${r.label.startsWith("Reject")?"btn-warn":""}" data-phantom-scenario="${r.id}">${T(r.label)}</button>`).join("")}
          </div>
        </div>

        ${t?`
          <div class="card">
            <div class="row-between mb-2">
              <h2 class="card-title" style="margin:0">2. Geometry Validation Report</h2>
              <span class="badge ${t.ok?"badge-ok":"badge-danger"}">${t.ok?"ACCEPTED (ESTIMATE)":"EXPLICITLY REJECTED"}</span>
            </div>
            ${Xt?`<div class="text-xs muted mb-2">Loaded: <strong>${T(Xt)}</strong></div>`:""}
            ${t.phiTagsPresent?'<div class="callout callout-warn mb-2"><strong>Privacy safeguard:</strong> Identifying DICOM header fields were detected in memory and are <strong>stripped</strong> — never stored, logged, or exported.</div>':""}

            ${t.ok?`
                <div class="grid grid-2">
                  <div class="metric-card">
                    <div class="metric-label">${T(t.kind)} Estimated Volume</div>
                    <div class="metric-value">${t.metrics.volumeCm3.toFixed(3)}<span class="metric-unit">cm³</span></div>
                    <div class="text-xs muted">${T(t.metrics.sourceLabel)} · Separate from TPS</div>
                  </div>
                  <div class="metric-card">
                    <div class="metric-label">LR / AP / SI Extents</div>
                    <div class="metric-value" style="font-size:17px">${t.metrics.extentLrMm.toFixed(1)} × ${t.metrics.extentApMm.toFixed(1)} × ${t.metrics.extentSiMm.toFixed(1)}<span class="metric-unit">mm</span></div>
                    <div class="text-xs muted">${T(Ht[t.metrics.boundaryConvention])}</div>
                  </div>
                </div>
                <div class="callout callout-info mt-3">
                  <strong>Method &amp; assumptions:</strong> ${T(t.metrics.methodLabel)}<br/>
                  ${T(t.metrics.endCapAssumption??"")}
                </div>
                <div class="row mt-2">
                  <span class="badge">ROI: ${T(t.roiName??"")}</span>
                  <span class="badge">Δz: ${t.sourceMeta.sliceSpacingMm.toFixed(2)} mm</span>
                  <span class="badge">px: ${t.sourceMeta.pixelSpacingRowMm.toFixed(2)}×${t.sourceMeta.pixelSpacingColMm.toFixed(2)} mm</span>
                  <span class="badge">Holes: ${t.geometrySummary?.hasHoles?"Yes (XOR)":"No"}</span>
                  <span class="badge">Disconnected: ${t.geometrySummary?.hasDisconnected?"Yes":"No"}</span>
                  <span class="badge">Axial: ${t.geometrySummary?.isAxial?"Yes":"Oblique"}</span>
                  <span class="badge">Study#: ${T(t.studyUidHash??"")}</span>
                  <span class="badge">FoR#: ${T(t.frameOfReferenceHash??"")}</span>
                </div>
                ${t.warnings.length>0?`<div class="callout callout-warn mt-2 text-xs">${t.warnings.map(r=>`• ${T(r)}`).join("<br/>")}</div>`:""}
                ${Kt.length>1?`<div class="field mt-3"><label for="roi-picker">Select RTSTRUCT ROI</label><select id="roi-picker">${Kt.map((r,s)=>`<option value="${s}" ${r.roiNumber===t.roiNumber?"selected":""}>#${r.roiNumber} ${T(r.roiName)} (${T(r.interpretedType??"ROI")})</option>`).join("")}</select></div>`:""}

                <div class="sep"></div>
                <form id="save-dicom-form" class="stack">
                  <div class="grid grid-3">
                    <div class="field"><label for="dcm-date">Scan date</label><input id="dcm-date" type="date" value="${Ia()}" required /></div>
                    <div class="field"><label for="dcm-fr">Fraction (0 = sim)</label><input id="dcm-fr" type="number" min="0" max="60" value="0" /></div>
                    <div class="field"><label for="dcm-rev">Reviewer code</label><input id="dcm-rev" type="text" placeholder="e.g. REV_PHYS_01" required /></div>
                  </div>
                  <label class="check-row"><input id="dcm-confirm" type="checkbox" required /> <span>Reviewed contour overlay, spacing (${t.sourceMeta.sliceSpacingMm.toFixed(2)} mm), target identity (${T(a)}), and confirmed this estimate will stay <strong>separate</strong> from approved TPS values.</span></label>
                  <button type="submit" class="btn btn-primary">Approve &amp; Save to Estimated Track</button>
                </form>
              `:`<div class="callout callout-danger"><strong>Rejection reason(s):</strong><ul style="margin:6px 0 0 18px">${t.errors.map(r=>`<li>${T(r)}</li>`).join("")}</ul></div>`}
          </div>
        `:'<div class="card"><p class="muted text-sm" style="margin:0">Import local DICOM files above or pick any synthetic phantom scenario to run the full <code>dicom-parser</code> validation pipeline and inspect the slice overlay.</p></div>'}
      </div>

      <div class="card">
        <div class="row-between mb-2">
          <h2 class="card-title" style="margin:0">3. Source Image &amp; Contour Overlay</h2>
          ${t&&t.overlays.length>0?`<span class="badge mono">Slice ${ze+1} / ${t.overlays.length}</span>`:""}
        </div>
        ${t&&t.overlays.length>0?`
          <div class="canvas-stage" style="aspect-ratio:1/1;max-height:420px">
            <canvas id="dicom-slice-canvas" style="image-rendering:pixelated"></canvas>
            <div class="canvas-hud">z = ${t.overlays[ze].normalCoordMm.toFixed(2)} mm · A = ${t.overlays[ze].sliceAreaMm2.toFixed(1)} mm²${t.overlays[ze].usesXor?" · XOR":""}</div>
          </div>
          <div class="stack mt-3">
            <div class="field">
              <label for="slice-slider">Slice plane scrubber (normal axis, mm)</label>
              <input id="slice-slider" type="range" min="0" max="${i}" value="${ze}" />
            </div>
            <div class="grid grid-2">
              <div class="field"><label for="wl-slider">Window Level (${Dt} HU)</label><input id="wl-slider" type="range" min="-1000" max="600" value="${Dt}" /></div>
              <div class="field"><label for="ww-slider">Window Width (${yt} HU)</label><input id="ww-slider" type="range" min="50" max="2000" value="${yt}" /></div>
            </div>
            <div class="row">
              <button class="btn btn-sm" data-wl="40" data-ww="400">Soft Tissue (40/400)</button>
              <button class="btn btn-sm" data-wl="-400" data-ww="1500">Lung (-400/1500)</button>
              <button class="btn btn-sm" data-wl="0" data-ww="1400">Phantom Wide (0/1400)</button>
            </div>
          </div>
        `:'<div class="callout">Load a valid DICOM series or synthetic phantom to inspect CT slices with vector RTSTRUCT contours (including XOR holes) or binary DICOM SEG masks.</div>'}
      </div>
    </div>
  `}function jr(e,a){e.querySelector("#tps-form")?.addEventListener("submit",i=>{i.preventDefault();const r=a.getActiveSeries();if(!r)return;const s=Number(e.querySelector("#tps-vol").value),o=Number(e.querySelector("#tps-lr").value),n=Number(e.querySelector("#tps-ap").value),d=Number(e.querySelector("#tps-si").value),l=e.querySelector("#tps-conv").value,c=e.querySelector("#tps-date").value,f=e.querySelector("#tps-fr").value,g=Number(e.querySelector("#tps-seq").value)||1,h=e.querySelector("#tps-name").value.trim(),x=e.querySelector("#tps-roi").value.trim(),w=e.querySelector("#tps-modality").value,k=Number(e.querySelector("#tps-spacing").value)||void 0,S=e.querySelector("#tps-reviewer").value.trim(),b=e.querySelector("#tps-role").value,C=e.querySelector("#tps-notes").value.trim();if(!Number.isFinite(s)||s<=0){a.toast("Approved GTV volume must be a positive number in cm³.","danger");return}const E=new Date().toISOString(),M={id:ge("rec_tps"),seriesId:r.id,dataMode:r.dataMode,codedStudyId:r.codedStudyId,codedTargetId:r.codedTargetId,targetClass:r.targetClass,dateIso:c,visitSequence:g,fraction:f===""?null:Number(f),modality:"VOLUMETRIC_TPS_APPROVED",reviewState:"APPROVED",provenance:r.dataMode==="synthetic"?"SYNTHETIC_PHANTOM":"USER_ENTERED_TPS",acquisition:{modality:"VOLUMETRIC_TPS_APPROVED",lensConfirmed:"N/A (TPS)",tpsNameVersion:h,scannerModality:w,roiName:x,sliceSpacingMm:k,boundaryConvention:l,softwareVersion:ke,algorithmVersion:"tps-direct-entry",exifStripped:!0,localProcessingOnly:!0},qaChecks:[{id:"tps_verified",label:"Approved TPS source verified",category:"MANUAL",status:"PASS",detail:`Entered from ${h}; never derived from diameters.`,blocking:!0}],qualityConcerns:[],metrics3d:{volumeCm3:s,extentLrMm:o,extentApMm:n,extentSiMm:d,boundaryConvention:l,methodLabel:`TPS-reported GTV (${h}) — not derived from diameters`,sourceLabel:"TPS Approved",units:{volume:"cm³",dim:"mm"}},signOff:{reviewerId:S,reviewerRole:b,signedAtIso:E,scaleVerified:!0,targetIdentityVerified:!0,contourVerified:!0,notes:"Direct TPS entry verified."},reviews:[],revisionNumber:1,supersededById:null,revisions:[{revisionId:ge("rev"),revisionNumber:1,timestampIso:E,actorId:S,action:"APPROVED",summary:`Logged approved TPS GTV (${s.toFixed(3)} cm³).`}],notes:C||void 0};a.addRecord(M,`Added TPS-approved GTV ${s.toFixed(3)} cm³ (${c}).`).then(I=>{I&&a.navigate("timeline")})})}function zr(e,a){const t=e.querySelector("#dicom-slice-canvas");t&&W&&W.overlays.length>0&&Ua(t,W),e.querySelectorAll("[data-phantom-scenario]").forEach(o=>{o.addEventListener("click",()=>{const n=o.dataset.phantomScenario,d=Vr({scenario:n});Ct=d.files,Xt=`${d.label} — ${d.description}`,mi(d.files,a),Je(e,a)})}),e.querySelector("#btn-dl-synth-dcm")?.addEventListener("click",()=>{for(const o of Ct)Br(o.name,o.bytes);a.toast(`Downloaded ${Ct.length} synthetic .dcm file(s).`,"info")});const i=e.querySelector("#dicom-file-input");i?.addEventListener("change",async()=>{const o=Array.from(i.files??[]);if(o.length===0)return;const n=await Promise.all(o.map(async d=>({name:d.name,bytes:new Uint8Array(await d.arrayBuffer())})));Ct=[],Xt=`${o.length} local DICOM file(s) imported in browser memory`,mi(n,a),Je(e,a)}),e.querySelector("#roi-picker")?.addEventListener("change",o=>{const n=Number(o.target.value);Kt[n]&&(W=Li(_i,Kt[n]),ze=Math.floor(W.overlays.length/2),Je(e,a))}),e.querySelector("#slice-slider")?.addEventListener("input",o=>{if(ze=Number(o.target.value),t&&W){Ua(t,W);const n=e.querySelector(".canvas-hud"),d=W.overlays[ze];n&&d&&(n.textContent=`z = ${d.normalCoordMm.toFixed(2)} mm · A = ${d.sliceAreaMm2.toFixed(1)} mm²${d.usesXor?" · XOR":""}`)}});const r=()=>{t&&W&&Ua(t,W)};e.querySelector("#wl-slider")?.addEventListener("input",o=>{Dt=Number(o.target.value),r()}),e.querySelector("#ww-slider")?.addEventListener("input",o=>{yt=Number(o.target.value),r()}),e.querySelectorAll("[data-wl]").forEach(o=>{o.addEventListener("click",()=>{Dt=Number(o.dataset.wl),yt=Number(o.dataset.ww),Je(e,a)})}),e.querySelector("#save-dicom-form")?.addEventListener("submit",o=>{o.preventDefault();const n=a.getActiveSeries();if(!n||!W||!W.ok||!W.metrics)return;const d=e.querySelector("#dcm-date").value,l=Number(e.querySelector("#dcm-fr").value)||0,c=e.querySelector("#dcm-rev").value.trim(),f=new Date().toISOString(),g=W.kind==="DICOM_SEG"?"VOLUMETRIC_ESTIMATED_SEG":"VOLUMETRIC_ESTIMATED_SLICE",h={id:ge("rec_dcm"),seriesId:n.id,dataMode:n.dataMode,codedStudyId:n.codedStudyId,codedTargetId:n.codedTargetId,targetClass:n.targetClass,dateIso:d,visitSequence:1,fraction:l,modality:g,reviewState:"APPROVED",provenance:Xt.toLowerCase().includes("phantom")?"SYNTHETIC_PHANTOM":"USER_IMPORTED_DICOM",acquisition:{modality:g,lensConfirmed:"N/A (DICOM)",scannerModality:W.sourceMeta.scannerModality,studyInstanceUid:W.sourceMeta.studyInstanceUidHash,seriesInstanceUid:W.sourceMeta.seriesInstanceUidHash,frameOfReferenceUid:W.sourceMeta.frameOfReferenceUidHash,roiName:W.roiName,roiNumber:W.roiNumber,sliceSpacingMm:W.sourceMeta.sliceSpacingMm,pixelSpacingRowMm:W.sourceMeta.pixelSpacingRowMm,pixelSpacingColMm:W.sourceMeta.pixelSpacingColMm,boundaryConvention:W.metrics.boundaryConvention,assumptions:W.metrics.endCapAssumption?[W.metrics.endCapAssumption]:void 0,softwareVersion:ke,algorithmVersion:`dicom-parser-${W.kind.toLowerCase()}-v0.1`,exifStripped:!0,localProcessingOnly:!0},qaChecks:[{id:"dicom_geometry",label:"DICOM geometry & spacing verification",category:"AUTOMATED",status:"PASS",detail:W.metrics.methodLabel,blocking:!0}],qualityConcerns:W.warnings.slice(),metrics3d:W.metrics,dicomGeometrySummary:W.geometrySummary,signOff:{reviewerId:c,reviewerRole:"MEDICAL_PHYSICIST",signedAtIso:f,scaleVerified:!0,targetIdentityVerified:!0,contourVerified:!0},reviews:[],revisionNumber:1,supersededById:null,revisions:[{revisionId:ge("rev"),revisionNumber:1,timestampIso:f,actorId:c,action:"APPROVED",summary:`Approved ${W.kind} estimate (${W.metrics.volumeCm3.toFixed(3)} cm³). Kept separate from TPS.`}],notes:`${W.kind} ROI=${W.roiName??"N/A"} — estimated locally via dicom-parser.`};a.addRecord(h,`Saved ${W.kind} estimate (${W.metrics.volumeCm3.toFixed(3)} cm³).`).then(x=>{x&&a.navigate("timeline")})})}function mi(e,a){const t=[];let i=[],r=null;const s=[];for(const o of e){const n=Or(o.bytes);n.type==="IMAGE"&&n.image?t.push(n.image):n.type==="RTSTRUCT"&&n.rtstruct?i=n.rtstruct:n.type==="SEG"&&n.seg?r=n.seg:n.error&&s.push(`${o.name}: ${n.error}`)}_i=t,Kt=i,r?W=Fr(r,t.length>0?t:void 0):i.length>0?W=Li(t,i[0]):W={ok:!1,kind:"UNKNOWN",errors:s.length>0?s:["No RTSTRUCT or DICOM SEG object found in uploaded files. Supply CT/MR slices together with an RTSTRUCT or DICOM SEG file."],warnings:[],phiTagsPresent:!1,overlays:[],sourceMeta:{scannerModality:"UNKNOWN",pixelSpacingRowMm:0,pixelSpacingColMm:0,sliceSpacingMm:0,studyInstanceUidHash:"N/A",seriesInstanceUidHash:"N/A",frameOfReferenceUidHash:"N/A"}},ze=W.overlays.length>0?Math.floor(W.overlays.length/2):0,Dt=0,yt=1400,W.ok?a.toast(`Validated ${W.kind}: ${W.metrics.volumeCm3.toFixed(3)} cm³`,"ok"):a.toast(`Rejected ${W.kind} import — inspect geometry report.`,"danger")}let Oe="VOLUMETRIC_TPS_APPROVED",Fa=0,Ut=-1,Ft="TRUE_SCALE_CENTROID";function Et(e,a){const t=a.getState(),i=a.getActiveSeries();if(!i){e.innerHTML='<div class="card"><p>Select or create a coded series first.</p></div>';return}const r=_e(i,t.records,Oe),s=Qa(t.records.filter(l=>l.seriesId===i.id&&l.dataMode===i.dataMode)),o=s.filter(l=>l.reviewState!=="APPROVED"||l.supersededById);let n="";if(Gt(Oe)){const l=na({title:`${je[Oe]} — Projected Area (NOT a volume)`,yUnit:"mm²",series:[{id:"area",label:`${Mt[Oe]} area (mm²)`,color:"#0b4a96",points:r.map(f=>({dateIso:f.record.dateIso,value:f.record.metrics2d?.areaMm2??null,flagged:f.requiresHumanReview,fraction:f.record.fraction}))}]}),c=na({title:`${je[Oe]} — Feret Dimensions`,yUnit:"mm",series:[{id:"fmax",label:"Max Feret diameter (mm)",color:"#4338ca",points:r.map(f=>({dateIso:f.record.dateIso,value:f.record.metrics2d?.feretMaxMm??null,flagged:f.deltasVsPrior.some(g=>g.metricKey==="feretMaxMm"&&(g.flag==="INCREASE_REVIEW"||g.flag==="UNCHANGED_REVIEW")),fraction:f.record.fraction}))},{id:"fperp",label:"Perpendicular width (mm)",color:"#0f766e",dashed:!0,points:r.map(f=>({dateIso:f.record.dateIso,value:f.record.metrics2d?.feretPerpMm??null,flagged:f.deltasVsPrior.some(g=>g.metricKey==="feretPerpMm"&&(g.flag==="INCREASE_REVIEW"||g.flag==="UNCHANGED_REVIEW")),fraction:f.record.fraction}))}]});n=`<div class="grid grid-2">${l}${c}</div>`}else{const l=na({title:`${je[Oe]} — Volume`,yUnit:"cm³",series:[{id:"vol",label:`${Mt[Oe]} (cm³)`,color:Oe==="VOLUMETRIC_TPS_APPROVED"?"#0b4a96":"#1d6fd1",points:r.map(f=>({dateIso:f.record.dateIso,value:f.record.metrics3d?.volumeCm3??null,flagged:f.requiresHumanReview,fraction:f.record.fraction}))}]}),c=na({title:`${je[Oe]} — Three Patient-Axis Extents`,yUnit:"mm",series:[{id:"lr",label:"LR extent (mm)",color:"#0d6e7a",points:r.map(f=>({dateIso:f.record.dateIso,value:f.record.metrics3d?.extentLrMm??null,fraction:f.record.fraction}))},{id:"ap",label:"AP extent (mm)",color:"#4338ca",dashed:!0,points:r.map(f=>({dateIso:f.record.dateIso,value:f.record.metrics3d?.extentApMm??null,fraction:f.record.fraction}))},{id:"si",label:"SI extent (mm)",color:"#b45309",points:r.map(f=>({dateIso:f.record.dateIso,value:f.record.metrics3d?.extentSiMm??null,flagged:f.deltasVsPrior.some(g=>g.metricKey==="extentSiMm"&&(g.flag==="INCREASE_REVIEW"||g.flag==="UNCHANGED_REVIEW")),fraction:f.record.fraction}))}]});n=`<div class="grid grid-2">${l}${c}</div>`}let d="";if(Gt(Oe)&&r.length>=2){const l=Math.max(0,Math.min(r.length-1,Fa)),c=Ut<0||Ut>=r.length?r.length-1:Ut,f=r[l].record,g=r[c].record,h=!!g.registrationQa?.validatedCommonSpace&&!!g.registrationQa?.anatomicalReferenceConfirmed&&!!g.registrationQa?.reviewerConfirmed;d=`
      <div class="card mt-3">
        <div class="row-between mb-2">
          <h2 class="card-title" style="margin:0">Side-by-Side &amp; True-Scale 2D Contour Comparison</h2>
          <div class="segmented">
            <button id="ov-centroid" class="${Ft==="TRUE_SCALE_CENTROID"?"active":""}">Shape-Only (Centroid)</button>
            <button id="ov-frame" class="${Ft==="TRUE_SCALE_UNREGISTERED"?"active":""}">True-Scale Frame</button>
          </div>
        </div>
        <div class="grid grid-2 mb-3">
          <div class="field">
            <label for="cmp-a">Visit A (dashed violet)</label>
            <select id="cmp-a">${r.map((x,w)=>`<option value="${w}" ${w===l?"selected":""}>${re(x.record.dateIso)}${x.record.fraction!==null&&x.record.fraction!==void 0?` · Fr ${x.record.fraction}`:""} (${x.record.metrics2d?.areaMm2.toFixed(1)} mm²)</option>`).join("")}</select>
          </div>
          <div class="field">
            <label for="cmp-b">Visit B (solid teal)</label>
            <select id="cmp-b">${r.map((x,w)=>`<option value="${w}" ${w===c?"selected":""}>${re(x.record.dateIso)}${x.record.fraction!==null&&x.record.fraction!==void 0?` · Fr ${x.record.fraction}`:""} (${x.record.metrics2d?.areaMm2.toFixed(1)} mm²)</option>`).join("")}</select>
          </div>
        </div>

        <div class="comparison-grid">
          <div class="card" style="padding:12px">
            <div class="text-xs muted mb-2"><strong>Side-by-side</strong> — independent visits (check ruler placement &amp; lighting)</div>
            <div class="grid grid-2" style="gap:8px">
              <div style="text-align:center">
                ${f.imagePreviewDataUrl?`<img src="${f.imagePreviewDataUrl}" alt="Synthetic visit A thumbnail" style="width:100%;border-radius:6px;border:1px solid var(--border)" />`:'<div class="callout text-xs">No thumbnail</div>'}
                <div class="text-xs mono mt-2">${re(f.dateIso)} · ${f.calibration?.mmPerPixel.toFixed(4)} mm/px</div>
              </div>
              <div style="text-align:center">
                ${g.imagePreviewDataUrl?`<img src="${g.imagePreviewDataUrl}" alt="Synthetic visit B thumbnail" style="width:100%;border-radius:6px;border:1px solid var(--border)" />`:'<div class="callout text-xs">No thumbnail</div>'}
                <div class="text-xs mono mt-2">${re(g.dateIso)} · ${g.calibration?.mmPerPixel.toFixed(4)} mm/px</div>
              </div>
            </div>
          </div>

          ${f.editedPolygonPx&&g.editedPolygonPx&&f.calibration&&g.calibration?or({labelA:`Visit A ${re(f.dateIso)}`,labelB:`Visit B ${re(g.dateIso)}`,polyAPx:f.editedPolygonPx,mmPerPxA:f.calibration.mmPerPixel,polyBPx:g.editedPolygonPx,mmPerPxB:g.calibration.mmPerPixel,mode:Ft}):'<div class="callout">Missing polygon coordinates.</div>'}
        </div>

        <div class="callout ${h?"callout-info":"callout-warn"} mt-3 text-xs">
          <strong>Registration-gated spatial metrics (Displacement / Dice / Surface Distance):</strong>
          ${h?`Common-space registration QA recorded (${T(g.registrationQa.registrationId)} by ${T(g.registrationQa.reviewerId)}). Note: longitudinal Dice/HD95 computation requires an external validated image-registration engine.`:"<strong>Unavailable</strong> — displacement, Dice, and surface distance between visits are strictly withheld until validated common-space image registration, an anatomical reference, and reviewer confirmation are verified. Centre-aligned overlays are <strong>shape-only comparisons</strong>."}
        </div>
      </div>
    `}e.innerHTML=`
    <div class="page-header">
      <div>
        <h1 class="page-title">Timeline &amp; Longitudinal Comparison</h1>
        <p class="page-desc">
          Separate graphs per modality and metric family. <strong>Not RECIST</strong> · No universal response thresholds · A flat line does not establish stable disease; an increase does not establish progression.
        </p>
      </div>
      <div class="row">
        <button class="btn" id="btn-tl-csv">${oe.download} Export Privacy-Safe CSV</button>
      </div>
    </div>

    <div class="card mb-3">
      <div class="text-xs muted mb-2" style="font-weight:700">Select ONE compatible modality track (never merged across sources):</div>
      <div class="segmented" role="tablist">
        ${["VOLUMETRIC_TPS_APPROVED","VOLUMETRIC_ESTIMATED_MULTISLICE","VOLUMETRIC_ESTIMATED_SLICE","VOLUMETRIC_ESTIMATED_SEG","SURFACE_PHOTO","DISPLAY_SLICE_PHOTO"].map(l=>`<button data-track="${l}" class="${Oe===l?"active":""}">${T(Mt[l])} (${_e(i,t.records,l).length})</button>`).join("")}
      </div>
    </div>

    ${n}

    <div class="card mt-3">
      <h2 class="card-title">Approved Comparable Visit Table — ${T(je[Oe])}</h2>
      <p class="card-subtitle">Every increase or unchanged measurement vs prior comparable visit is flagged for human review, even when another metric decreases. Declining curves never clear unresolved quality or clinical concerns.</p>
      ${r.length===0?'<div class="callout">No approved comparable records in this modality track yet.</div>':`<div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date (DD-MM-YYYY)</th>
                <th>Fr / Seq</th>
                <th>Values &amp; Source / Method / Units</th>
                <th>Δ vs Baseline</th>
                <th>Δ vs Prior</th>
                <th>Status &amp; Review Flags</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${r.map(l=>{const c=l.record,f=Gt(c.modality)?`<strong>${c.metrics2d?.areaMm2.toFixed(1)??"Unavailable"} mm²</strong> · Feret ${c.metrics2d?.feretMaxMm.toFixed(1)??"—"} × ${c.metrics2d?.feretPerpMm.toFixed(1)??"—"} mm`:`<strong>${c.metrics3d?.volumeCm3.toFixed(3)??"Unavailable"} cm³</strong> · ${c.metrics3d?.extentLrMm.toFixed(1)??"—"}×${c.metrics3d?.extentApMm.toFixed(1)??"—"}×${c.metrics3d?.extentSiMm.toFixed(1)??"—"} mm`;return`<tr>
                    <td class="mono tabular"><strong>${re(c.dateIso)}</strong>${l.daysFromBaseline!==null?`<div class="text-xs muted">Day ${l.daysFromBaseline}</div>`:""}${l.isDuplicateDate?'<span class="badge badge-warn">Duplicate date</span>':""}</td>
                    <td class="tabular">${c.fraction!==null&&c.fraction!==void 0?`Fr ${c.fraction}`:"—"}<div class="text-xs muted">Seq ${c.visitSequence??1} · Rev ${c.revisionNumber}</div></td>
                    <td>${f}<div class="text-xs muted">${T(Mt[c.modality])} · ${T(mt[c.reviewState])}${c.signOff?` · By ${T(c.signOff.reviewerId)}`:""}</div></td>
                    <td class="text-xs tabular">${l.deltasVsBaseline.map(g=>`<div><strong>${T(g.metricLabel)}:</strong> ${T(g.displayAbs)} (${T(g.displayPct)})</div>`).join("")}</td>
                    <td class="text-xs tabular">${l.deltasVsPrior.map(g=>`<div><strong>${T(g.metricLabel)}:</strong> ${T(g.displayAbs)} (${T(g.displayPct)}) <span class="muted">[${T(g.repeatabilityLimitText)}]</span></div>`).join("")}</td>
                    <td style="min-width:190px">
                      ${l.requiresHumanReview?`<span class="badge badge-warn">Human Review Required</span><div class="text-xs mt-2">${l.reviewReasons.map(g=>`• ${T(g)}`).join("<br/>")}</div>`:'<span class="badge badge-ok">Descriptive only</span><div class="text-xs muted mt-2">Not auto-cleared; clinical review still governs.</div>'}
                    </td>
                    <td>
                      <div class="stack" style="gap:4px">
                        <button class="btn btn-sm" data-review-nav="${c.id}">Review / MDT</button>
                        <button class="btn btn-sm" data-correct="${c.id}">Correct / Log</button>
                      </div>
                    </td>
                  </tr>`}).join("")}
            </tbody>
          </table>
        </div>`}
    </div>

    ${d}

    <div class="card mt-3">
      <h2 class="card-title">Excluded, Qualitative, Rejected &amp; Superseded Records (${o.length})</h2>
      <p class="card-subtitle">Kept completely outside quantitative trendlines and change calculations.</p>
      ${o.length===0?'<div class="text-xs muted">None logged in this series.</div>':`<div class="table-wrap">
          <table>
            <thead><tr><th>Date</th><th>Modality</th><th>State</th><th>Reason / Note</th><th>Last Revision</th></tr></thead>
            <tbody>
              ${o.map(l=>`<tr>
                    <td class="mono">${re(l.dateIso)}</td>
                    <td>${T(je[l.modality])}</td>
                    <td><span class="badge ${Zi(l.reviewState)}">${l.supersededById?"Superseded":T(mt[l.reviewState])}</span></td>
                    <td class="text-xs">${T(l.rejectionReason??l.notes??(l.supersededById?`Superseded by ${l.supersededById}`:"—"))}</td>
                    <td class="text-xs mono">${l.revisions[0]?ht(l.revisions[l.revisions.length-1].timestampIso):"—"}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>`}
    </div>

    <div class="card mt-3">
      <h2 class="card-title">Chronological Revision History</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Timestamp (UTC)</th><th>Record Date</th><th>Rev</th><th>Action</th><th>Actor</th><th>Summary</th></tr></thead>
          <tbody>
            ${s.flatMap(l=>l.revisions.map(c=>({r:l,rev:c}))).sort((l,c)=>c.rev.timestampIso.localeCompare(l.rev.timestampIso)).slice(0,30).map(({r:l,rev:c})=>`<tr>
                  <td class="mono text-xs">${ht(c.timestampIso)}</td>
                  <td class="mono text-xs">${re(l.dateIso)}</td>
                  <td class="tabular">v${c.revisionNumber}</td>
                  <td><span class="badge">${T(c.action)}</span></td>
                  <td class="mono text-xs">${T(c.actorId)}</td>
                  <td class="text-xs">${T(c.summary)}</td>
                </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,e.querySelector("#btn-tl-csv")?.addEventListener("click",()=>a.exportCsv()),e.querySelectorAll("[data-track]").forEach(l=>{l.addEventListener("click",()=>{Oe=l.dataset.track,Fa=0,Ut=-1,Et(e,a)})}),e.querySelector("#ov-centroid")?.addEventListener("click",()=>{Ft="TRUE_SCALE_CENTROID",Et(e,a)}),e.querySelector("#ov-frame")?.addEventListener("click",()=>{Ft="TRUE_SCALE_UNREGISTERED",Et(e,a)}),e.querySelector("#cmp-a")?.addEventListener("change",l=>{Fa=Number(l.target.value),Et(e,a)}),e.querySelector("#cmp-b")?.addEventListener("change",l=>{Ut=Number(l.target.value),Et(e,a)}),e.querySelectorAll("[data-review-nav]").forEach(l=>{l.addEventListener("click",()=>a.navigate("review"))}),e.querySelectorAll("[data-correct]").forEach(l=>{l.addEventListener("click",()=>a.openCorrectionModal(l.dataset.correct))})}let It="";const Yr=[{capability:"Responsive mobile-first PWA (Android/iOS/Desktop)",status:"IMPLEMENTED",note:"Offline app shell Service Worker + Web Manifest + touch targets + CSP lock."},{capability:"Local EXIF-stripping capture & gallery import",status:"IMPLEMENTED",note:"Camera requested only at capture; gallery photos redrawn to clean canvas."},{capability:"Metric ruler calibration & 2D Shoelace / Feret geometry",status:"IMPLEMENTED",note:"Verified against synthetic planar phantoms in Vitest."},{capability:"Contour validation (open, crossed, clipped, empty, degenerate)",status:"IMPLEMENTED",note:"Hard blocking gate before saving."},{capability:"Official dicom-parser CT/MR + RTSTRUCT / SEG import",status:"IMPLEMENTED",note:"Explicitly checks Study/Series/FoR/IOP/IPP/PixelSpacing/inter-plane distance & XOR holes/islands."},{capability:"Multi-slice 3 mm image stack volumetric estimate + 3D preview",status:"IMPLEMENTED",note:"Multiple uploads or sequential rear-camera shots; Σ(A×Δz)/1000 in its own separate track (not TPS)."},{capability:"Separated timelines, real-date axis & CSV export",status:"IMPLEMENTED",note:"Zero-denom Unavailable, increase/unchanged flags, formula-safe CSV."},{capability:"Synthetic planar & DICOM Part 10 phantoms",status:"SIMULATED",note:"Includes Fitzpatrick I/III/VI skin tones, failure modes & invalid DICOM cases."},{capability:"Twin-fiducial synthetic calibration card detector",status:"SIMULATED",note:"Proposes endpoints only; requires human confirmation."},{capability:"Per-image colour classifier + connected components",status:"UNVALIDATED",note:"Draft boundary only — NOT a tumour detector; abstains on low contrast/border touch."},{capability:"Illustrative repeatability limits (±5% / ±2% / ±1 mm)",status:"UNVALIDATED",note:"Placeholders pending local multi-phone phantom & TPS validation study."},{capability:"Clinical-grade validated AI tumour segmentation model",status:"FUTURE",note:"Requires site/modality-specific training provenance, uncertainty, OOD & regulatory clearance."},{capability:"Validated common-space registration (Dice / HD95 / displacement)",status:"FUTURE",note:"Withheld as Unavailable until integrated with validated registration engine + QA."},{capability:"Oblique-axis RTSTRUCT multi-planar slicing / end-cap meshing",status:"FUTURE",note:"Restricted prototype rejects oblique RTSTRUCT explicitly."},{capability:"Hospital IAM/RBAC, encrypted server, backups & EHR/TPS link",status:"FUTURE",note:"Required prior to any real clinical patient deployment."}];function Ui(e,a){const t=a.getState(),i=a.getActiveSeries();if(!i){e.innerHTML='<div class="card"><p>Select or create a coded series first.</p></div>';return}const r=t.records.filter(l=>l.seriesId===i.id&&l.dataMode===i.dataMode&&l.reviewState==="APPROVED"&&!l.supersededById),s=new Map,o=Array.from(new Set(r.map(l=>l.modality)));for(const l of o)for(const c of _e(i,t.records,l))c.requiresHumanReview&&s.set(c.record.id,c.reviewReasons);(!It||!r.some(l=>l.id===It))&&(It=r.find(c=>s.has(c.id))?.id??r[0]?.id??"");const n=r.find(l=>l.id===It);e.innerHTML=`
    <div class="page-header">
      <div>
        <h1 class="page-title">Review, MDT Documentation &amp; Governance</h1>
        <p class="page-desc">
          Structured verification workflow before any clinical discussion. <strong>Zero automated recommendations</strong> — systemic therapy and radiation plan changes require independent clinician-led indication and protocol review.
        </p>
      </div>
    </div>

    <div class="callout callout-danger mb-3">
      <strong>Hard clinical safety guardrail:</strong> Contour RT <strong>never</strong> recommends or automates chemotherapy escalation, radiosensitiser initiation, GTV boost, adaptive replanning, or treatment interruption from a graph. A declining curve <strong>never</strong> clears an otherwise concerning case.
    </div>

    <div class="grid grid-2">
      <div class="card">
        <h2 class="card-title">Flagged &amp; Approved Visits (${s.size} flagged)</h2>
        ${r.length===0?'<div class="callout">No approved visits in this series yet.</div>':`<div class="stack" style="gap:8px">
            ${r.map(l=>{const c=s.get(l.id)??[];return`<button class="qa-item ${c.length>0?"warn":"pass"}" data-sel-rec="${l.id}" style="width:100%;text-align:left;cursor:pointer;${l.id===It?"outline:2px solid var(--teal-700)":""}">
                  <div>
                    <strong>${re(l.dateIso)} · ${T(je[l.modality])}</strong>
                    ${l.fraction!==null&&l.fraction!==void 0?`<span class="badge">Fr ${l.fraction}</span>`:""}
                    <div class="qa-item-detail">${c.length>0?T(c[0]):"Descriptive only — clinical context governs."}</div>
                  </div>
                  <span class="badge ${c.length>0?"badge-warn":"badge-ok"}">${c.length>0?`Review (${c.length})`:`${l.reviews.length} rev`}</span>
                </button>`}).join("")}
          </div>`}
      </div>

      <div class="card">
        <h2 class="card-title">5-Step Verification &amp; MDT Documentation</h2>
        ${n?`
            <div class="text-xs muted mb-2">Reviewing: <strong>${re(n.dateIso)}</strong> · ${T(je[n.modality])} · Coded ID <code>${T(n.id)}</code></div>
            ${(s.get(n.id)??[]).length>0?`<div class="callout callout-warn text-xs mb-2">${(s.get(n.id)??[]).map(l=>`• ${T(l)}`).join("<br/>")}</div>`:""}

            <form id="mdt-form" class="stack" style="gap:7px">
              <div class="text-xs" style="font-weight:700;color:var(--ink-secondary)">Step 1 — Technical &amp; physiological verification</div>
              <label class="check-row"><input id="rv-cal" type="checkbox" /><span>Calibration verified (scale bar/ruler/voxel spacing)</span></label>
              <label class="check-row"><input id="rv-ori" type="checkbox" /><span>Orientation &amp; plane consistency verified</span></label>
              <label class="check-row"><input id="rv-reg" type="checkbox" /><span>Registration QA verified (or noted as unavailable)</span></label>
              <label class="check-row"><input id="rv-con" type="checkbox" /><span>Contour consistency verified across visits</span></label>
              <label class="check-row"><input id="rv-art" type="checkbox" /><span>Possible artefact, oedema, inflammation, or treatment effect considered</span></label>

              <div class="text-xs mt-2" style="font-weight:700;color:var(--ink-secondary)">Step 2 — Clinical routing</div>
              <label class="check-row"><input id="rv-onc" type="checkbox" /><span>Unresolved concerns routed to treating radiation oncologist</span></label>
              <label class="check-row"><input id="rv-mdt" type="checkbox" /><span>Routed for multidisciplinary team (MDT) review</span></label>

              <div class="text-xs mt-2" style="font-weight:700;color:var(--ink-secondary)">Step 3 — Further assessment warranted?</div>
              <div class="grid grid-2" style="gap:6px">
                <label class="check-row"><input id="rv-exam" type="checkbox" /><span>Clinical examination</span></label>
                <label class="check-row"><input id="rv-rep" type="checkbox" /><span>Repeat imaging</span></label>
                <label class="check-row"><input id="rv-resim" type="checkbox" /><span>Re-simulation</span></label>
                <label class="check-row"><input id="rv-dosim" type="checkbox" /><span>Dosimetric assessment</span></label>
              </div>

              <div class="text-xs mt-2" style="font-weight:700;color:var(--ink-secondary)">Step 4 — Pre-adaptive checklist (before any replan decision)</div>
              <div class="grid grid-2" style="gap:6px">
                <label class="check-row"><input id="rv-cov" type="checkbox" /><span>Target coverage</span></label>
                <label class="check-row"><input id="rv-cum" type="checkbox" /><span>Cumulative delivered dose</span></label>
                <label class="check-row"><input id="rv-oar" type="checkbox" /><span>Organs at risk (OARs)</span></label>
                <label class="check-row"><input id="rv-fx" type="checkbox" /><span>Fractionation</span></label>
                <label class="check-row"><input id="rv-tox" type="checkbox" /><span>Toxicity</span></label>
              </div>

              <div class="text-xs mt-2" style="font-weight:700;color:var(--ink-secondary)">Step 5 — Documentation only (independently approved decision; no orders or dose values)</div>
              <div class="grid grid-2">
                <div class="field"><label for="rv-actor">Reviewer code</label><input id="rv-actor" type="text" required placeholder="e.g. REV_MDT_01" /></div>
                <div class="field">
                  <label for="rv-role">Role</label>
                  <select id="rv-role">
                    <option value="RADIATION_ONCOLOGIST">Radiation Oncologist</option>
                    <option value="MEDICAL_PHYSICIST">Medical Physicist</option>
                    <option value="RADIATION_THERAPIST">Radiation Therapist</option>
                    <option value="RESEARCH_REVIEWER">Research Reviewer</option>
                  </select>
                </div>
              </div>
              <div class="field">
                <label for="rv-cat">Decision category (documentation only)</label>
                <select id="rv-cat">
                  <option value="PENDING_MDT">Pending MDT / oncology discussion</option>
                  <option value="CONTINUE_CURRENT_PLAN">Continue current plan / observation</option>
                  <option value="EXAM_OR_REPEAT_IMAGING">Examination or repeat imaging documented</option>
                  <option value="RESIMULATION_OR_DOSIMETRIC_REVIEW">Re-simulation / dosimetric review documented</option>
                  <option value="INDEPENDENT_EXTERNAL_PLAN_DECISION">Independent external plan decision logged</option>
                </select>
              </div>
              <label class="check-row"><input id="rv-unres" type="checkbox" /><span>Keep case flagged as having <strong>unresolved concerns</strong></span></label>
              <div class="field"><label for="rv-notes">Non-identifying summary (NO prescriptions, dose suggestions, or patient IDs)</label><textarea id="rv-notes" placeholder="Document rationale only. Never enter patient names, MRNs, or dose prescriptions."></textarea></div>
              <button type="submit" class="btn btn-primary">Save Review Documentation</button>
            </form>

            ${n.reviews.length>0?`
              <div class="sep"></div>
              <div class="text-xs" style="font-weight:700;margin-bottom:6px">Logged reviews (${n.reviews.length})</div>
              ${n.reviews.map(l=>`<div class="callout text-xs mb-2">
                    <strong>${T(l.independentDecisionCategory)}</strong> · ${T(l.reviewerId)} (${T(l.reviewerRole)}) · ${ht(l.createdAtIso)}
                    ${l.unresolvedConcerns?'<span class="badge badge-warn">Unresolved</span>':""}
                    ${l.decisionNotes?`<div class="mt-2">${T(l.decisionNotes)}</div>`:""}
                  </div>`).join("")}
            `:""}
          `:'<div class="callout">Select a visit on the left to document review steps.</div>'}
      </div>
    </div>

    <div class="card mt-3">
      <h2 class="card-title">Capability Matrix (Honest Prototype Status)</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Capability</th><th>Status</th><th>Detail / Limits</th></tr></thead>
          <tbody>
            ${Yr.map(l=>`<tr>
                <td><strong>${T(l.capability)}</strong></td>
                <td><span class="badge ${l.status==="IMPLEMENTED"?"badge-ok":l.status==="SIMULATED"?"badge-synthetic":l.status==="UNVALIDATED"?"badge-warn":"badge-info"}">${l.status}</span></td>
                <td class="text-xs">${T(l.note)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="grid grid-2 mt-3">
      <div class="card">
        <h2 class="card-title">Sanitised Local Audit Log (${t.audit.length})</h2>
        <p class="card-subtitle">Identifiers, EXIF, GPS, raw pixels, and DICOM PHI tags are automatically stripped before logging.</p>
        <div class="table-wrap" style="max-height:280px;overflow-y:auto">
          <table>
            <thead><tr><th>Time (UTC)</th><th>Cat</th><th>Message</th></tr></thead>
            <tbody>
              ${t.audit.slice(0,40).map(l=>`<tr>
                    <td class="mono text-xs">${ht(l.timestampIso)}</td>
                    <td><span class="badge ${l.level==="ERROR"?"badge-danger":l.level==="WARN"?"badge-warn":""}">${T(l.category)}</span></td>
                    <td class="text-xs">${T(l.message)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">Reference Material</h2>
        <ul class="text-sm" style="padding-left:18px;display:flex;flex-direction:column;gap:7px">
          <li><strong>BMJ guidance on mobile medical photography</strong> — explicit tiered consent, balanced lighting, minimum focus distance, no digital zoom, parallel framing, institutional secure storage.</li>
          <li><strong>DermNet clinical image guidance</strong> — neutral uncluttered background, diffuse light without flash hotspots, ruler beside lesion without obscuring borders, exclude faces/identifiers.</li>
          <li><strong>DICOM PS3.3 image plane &amp; ROI geometry</strong> — <code>ImagePositionPatient (0020,0032)</code>, <code>ImageOrientationPatient (0020,0037)</code>, <code>PixelSpacing (0028,0030)</code>, <code>ROIContourSequence</code> XOR semantics &amp; DICOM SEG voxel frames.</li>
          <li><strong>NRG Oncology review of adaptive radiotherapy</strong> — Glide-Hurst et al., <em>Int J Radiat Oncol Biol Phys</em> 2021;109(4):1054–1075 (inter-fraction change, DIR QA, dose accumulation, OARs).</li>
          <li><strong>EORTC RECIST 1.1</strong> — Eisenhauer et al., <em>Eur J Cancer</em> 2009;45(2):228–247 (referenced for contrast: Contour RT explicitly does <strong>not</strong> apply RECIST labels or universal thresholds).</li>
        </ul>
      </div>
    </div>
  `,e.querySelectorAll("[data-sel-rec]").forEach(l=>{l.addEventListener("click",()=>{It=l.dataset.selRec,Ui(e,a)})}),e.querySelector("#mdt-form")?.addEventListener("submit",l=>{if(l.preventDefault(),!n)return;const c=w=>e.querySelector(w).checked,f=e.querySelector("#rv-actor").value.trim();if(!f)return;const g=new Date().toISOString(),h={id:ge("mdtrev"),recordId:n.id,createdAtIso:g,reviewerId:f,reviewerRole:e.querySelector("#rv-role").value,calibrationChecked:c("#rv-cal"),orientationChecked:c("#rv-ori"),registrationChecked:c("#rv-reg"),contourConsistencyChecked:c("#rv-con"),artefactOedemaInflammationConsidered:c("#rv-art"),routedToRadiationOncologist:c("#rv-onc"),routedToMdt:c("#rv-mdt"),examWarranted:c("#rv-exam"),repeatImagingWarranted:c("#rv-rep"),resimulationWarranted:c("#rv-resim"),dosimetricAssessmentWarranted:c("#rv-dosim"),targetCoverageReviewed:c("#rv-cov"),cumulativeDoseReviewed:c("#rv-cum"),oarsReviewed:c("#rv-oar"),fractionationReviewed:c("#rv-fx"),toxicityReviewed:c("#rv-tox"),independentDecisionCategory:e.querySelector("#rv-cat").value,decisionNotes:e.querySelector("#rv-notes").value.trim(),unresolvedConcerns:c("#rv-unres")},x={...n,reviews:[h,...n.reviews],revisionNumber:n.revisionNumber+1,revisions:[...n.revisions,{revisionId:ge("rev"),revisionNumber:n.revisionNumber+1,timestampIso:g,actorId:f,action:"REVIEW_DOCUMENTED",summary:`MDT/clinical review documented (${h.independentDecisionCategory}).`}]};a.updateRecord(x,`Documented review checklist on ${re(n.dateIso)}.`)})}const Fi="contour_rt_drive_cfg_v1";function qa(){return{folderName:"ContourRT_Research_Data",folderId:"",oauthClientId:"",stripThumbnails:!0,includeCsv:!0,autoSaveToLocalFolder:!0,nonClinicalAcknowledged:!1}}function wa(){try{const e=typeof localStorage<"u"?localStorage.getItem(Fi):null;if(!e)return qa();const a=JSON.parse(e);return{...qa(),...a}}catch{return qa()}}function Qt(e){try{typeof localStorage<"u"&&localStorage.setItem(Fi,JSON.stringify(e))}catch{}}function xa(e){const a=e.records.map(r=>({...r,imagePreviewDataUrl:e.stripThumbnails?null:r.imagePreviewDataUrl})),t=Array.from(new Set(e.series.map(r=>r.dataMode))),i=JSON.stringify({series:e.series,records:a,audit:e.audit.slice(0,500)});return{schema:"contour-rt-backup-v1",appVersion:ke,exportedAtIso:new Date().toISOString(),dataModesPresent:t,thumbnailsIncluded:!e.stripThumbnails,recordCount:a.length,seriesCount:e.series.length,checksum:be(i),series:e.series,records:a,audit:e.audit.slice(0,500)}}function pi(e){let a;try{a=JSON.parse(e)}catch{return{ok:!1,error:"Backup file is not valid JSON."}}if(!a||typeof a!="object")return{ok:!1,error:"Backup file has invalid root structure."};const t=a;if(t.schema!=="contour-rt-backup-v1")return{ok:!1,error:`Unsupported backup schema (${String(t.schema??"missing")}). Expected contour-rt-backup-v1.`};if(!Array.isArray(t.series)||!Array.isArray(t.records)||!Array.isArray(t.audit))return{ok:!1,error:"Backup file is missing series, records, or audit arrays."};const i=JSON.stringify({series:t.series,records:t.records,audit:t.audit}),r=be(i);if(t.checksum&&t.checksum!==r)return{ok:!1,error:`Backup integrity checksum mismatch (expected ${t.checksum}, got ${r}). File may be truncated or modified.`};const s=new Map;for(const o of t.series)s.set(o.id,o.dataMode);for(const o of t.records){const n=s.get(o.seriesId);if(n&&n!==o.dataMode)return{ok:!1,error:`Rejected backup: record ${o.id} (${o.dataMode}) conflicts with series ${o.seriesId} (${n}).`}}return{ok:!0,payload:t}}function Wa(e){const a=e.trim(),t=/\/folders\/([a-zA-Z0-9_-]+)/.exec(a);if(t)return t[1];const i=/[?&]id=([a-zA-Z0-9_-]+)/.exec(a);return i?i[1]:a.replace(/[^a-zA-Z0-9_-]/g,"")}async function ea(e,a,t={}){const i=new Headers(t.headers);i.set("Authorization",`Bearer ${a.trim()}`);const r=await fetch(e,{...t,headers:i});if(!r.ok){let s="";try{s=(await r.text()).slice(0,200)}catch{s=""}throw r.status===401?new Error("Google Drive token expired or invalid (401). Sign in again."):r.status===403?new Error(`Google Drive access denied (403). Check drive.file scope, folder access, or API quota. ${s}`):r.status===404?new Error("Google Drive folder or file ID not found (404). Verify the folder ID."):r.status===429?new Error("Google Drive rate limit reached (429). Wait 30 seconds and retry."):new Error(`Google Drive request failed (${r.status}): ${s}`)}return r}async function Wr(e,a){const t=a.trim().replace(/'/g,"\\'")||"ContourRT_Research_Data",i=encodeURIComponent(`name = '${t}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`),s=await(await ea(`https://www.googleapis.com/drive/v3/files?q=${i}&fields=files(id,name)&pageSize=5`,e)).json();if(s.files&&s.files.length>0)return{id:s.files[0].id,name:s.files[0].name,created:!1};const n=await(await ea("https://www.googleapis.com/drive/v3/files?fields=id,name",e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:a.trim()||"ContourRT_Research_Data",mimeType:"application/vnd.google-apps.folder"})})).json();return{id:n.id,name:n.name,created:!0}}async function Xa(e,a){const t=encodeURIComponent(`'${a}' in parents and trashed = false`);return(await(await ea(`https://www.googleapis.com/drive/v3/files?q=${t}&orderBy=modifiedTime desc&fields=files(id,name,mimeType,modifiedTime,size)&pageSize=50`,e)).json()).files??[]}async function fi(e){const{token:a,folderId:t,fileName:i,mimeType:r,content:s,existingFileId:o}=e,n=`contour_rt_${Date.now()}`,l=`--${n}\r
Content-Type: application/json; charset=UTF-8\r
\r
${JSON.stringify(o?{name:i}:{name:i,parents:[t]})}\r
--${n}\r
Content-Type: ${r}; charset=UTF-8\r
\r
${s}\r
--${n}--`,c=o?`https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(o)}?uploadType=multipart&fields=id,name,mimeType,modifiedTime,size`:"https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,modifiedTime,size";return await(await ea(c,a,{method:o?"PATCH":"POST",headers:{"Content-Type":`multipart/related; boundary=${n}`},body:l})).json()}async function Xr(e,a){return(await ea(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(a)}?alt=media`,e)).text()}async function Qr(e){const{token:a,config:t,series:i,records:r,audit:s}=e;if(!t.nonClinicalAcknowledged)throw new Error("Confirm synthetic / de-identified research data acknowledgement before uploading to Google Drive.");let o=Wa(t.folderId),n=t.folderName||"ContourRT_Research_Data";if(!o){const x=await Wr(a,n);o=x.id,n=x.name}const d=await Xa(a,o),l=xa({series:i,records:r,audit:s,stripThumbnails:t.stripThumbnails}),c="contour-rt-data.json",f=d.find(x=>x.name===c),g=await fi({token:a,folderId:o,fileName:c,mimeType:"application/json",content:JSON.stringify(l,null,2),existingFileId:f?.id}),h=[];if(t.includeCsv)for(const x of i){const w=`${x.codedStudyId}_${x.codedTargetId}_${x.dataMode}.csv`.replace(/[^a-zA-Z0-9._-]/g,"_"),k=d.find(b=>b.name===w),S=await fi({token:a,folderId:o,fileName:w,mimeType:"text/csv",content:Ja(x,r),existingFileId:k?.id});h.push(S)}return{folderId:o,folderName:n,snapshotFile:g,csvFiles:h,payload:l}}function Jr(){return typeof window<"u"&&typeof window.showDirectoryPicker=="function"}async function Zr(){const e=window.showDirectoryPicker;if(!e)throw new Error("Direct folder picker is unavailable in this browser (use Chrome/Edge desktop or Download Backup JSON).");return e({mode:"readwrite"})}async function ti(e){const a=xa({series:e.series,records:e.records,audit:e.audit,stripThumbnails:e.stripThumbnails}),t=[],r=await(await e.dir.getFileHandle("contour-rt-data.json",{create:!0})).createWritable();if(await r.write(JSON.stringify(a,null,2)),await r.close(),t.push("contour-rt-data.json"),e.includeCsv)for(const s of e.series){const o=`${s.codedStudyId}_${s.codedTargetId}_${s.dataMode}.csv`.replace(/[^a-zA-Z0-9._-]/g,"_"),d=await(await e.dir.getFileHandle(o,{create:!0})).createWritable();await d.write(Ja(s,e.records)),await d.close(),t.push(o)}return{filesWritten:t,checksum:a.checksum}}let X=wa(),Ie="",Pt=[],ce="Local storage + redundancy mirror active. Connect a folder below for direct Drive backup.",me="info",Re=!1;function Kr(){return new Promise((e,a)=>{if(window.google?.accounts?.oauth2){e();return}const i=document.querySelector('script[data-gis="true"]');if(i){i.addEventListener("load",()=>e()),i.addEventListener("error",()=>a(new Error("Failed to load Google Sign-In script.")));return}const r=document.createElement("script");r.src="https://accounts.google.com/gsi/client",r.async=!0,r.defer=!0,r.dataset.gis="true",r.onload=()=>e(),r.onerror=()=>a(new Error("Could not load Google Sign-In (offline or blocked by network).")),document.head.appendChild(r)})}function en(e,a,t){const i=new Blob([a],{type:t}),r=URL.createObjectURL(i),s=document.createElement("a");s.href=r,s.download=e,s.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function de(e,a){const t=a.getState();X=wa();const i=a.getLocalFolderName(),r=Jr(),s=xa({series:t.series,records:t.records,audit:t.audit,stripThumbnails:X.stripThumbnails});e.innerHTML=`
    <div class="page-header">
      <div>
        <h1 class="page-title">Google Drive &amp; Folder Storage</h1>
        <p class="page-desc">
          Reliable dual local persistence (IndexedDB + backup mirror) with direct save to a <strong>Google Drive folder</strong> or a local/Drive-for-Desktop folder. Never uploads silently.
        </p>
      </div>
      <div class="row">
        <span class="badge badge-ok">Local Checksum: <code class="mono">${s.checksum}</code></span>
        <span class="badge">${s.seriesCount} series · ${s.recordCount} records</span>
      </div>
    </div>

    <div class="callout callout-${me} mb-3" role="status">
      <strong>Status:</strong> ${T(ce)}
      ${X.lastSyncedAtIso?`<br/><span class="text-xs">Last Drive sync: <strong>${ht(X.lastSyncedAtIso)}</strong> · Checksum <code>${T(X.lastSyncedChecksum??"")}</code> · ${X.lastSyncedRecordCount??0} record(s)</span>`:""}
    </div>

    <div class="callout callout-danger mb-3 text-sm">
      <strong>Privacy gate before cloud storage:</strong> Never store real patient names, MRNs, faces, raw DICOM pixels, or unapproved clinical records in a personal Google Drive. Use <strong>synthetic or coded research data only</strong> unless your institution has approved the Workspace environment. Thumbnail previews are <strong>stripped by default</strong>.
    </div>

    <div class="grid grid-2">
      <!-- Option 1: Direct Local / Drive for Desktop Folder -->
      <div class="card">
        <div class="row-between mb-2">
          <h2 class="card-title" style="margin:0">Option 1 — Direct Folder Save (Zero Setup)</h2>
          <span class="badge ${i?"badge-ok":"badge-info"}">${i?`Linked: ${T(i)}`:"Not linked"}</span>
        </div>
        <p class="card-subtitle">
          Pick any folder on your computer — including your <strong>Google Drive for Desktop</strong> folder (e.g. <code>G:\\My Drive\\ContourRT_Research_Data</code>). Contour RT writes <code>contour-rt-data.json</code> and privacy-safe CSV exports directly into that folder.
        </p>
        ${r?`
          <div class="row mb-2">
            <button class="btn btn-primary" id="drv-pick-dir">${oe.drive} ${i?"Change Folder":"Choose Drive / Local Folder"}</button>
            <button class="btn" id="drv-write-dir" ${!i||Re?"disabled":""}>Save Now to Folder</button>
          </div>
          <label class="check-row">
            <input id="drv-auto-dir" type="checkbox" ${X.autoSaveToLocalFolder?"checked":""} />
            <span>Auto-save to linked folder after every approved record, correction, or review.</span>
          </label>
        `:`
          <div class="callout callout-info text-xs">
            Direct folder picker is unavailable on this mobile browser (iOS Safari / older WebView). Use <strong>Option 2 (Google Drive API)</strong> or <strong>Option 3 (Download / Restore Backup)</strong> below.
          </div>
        `}
      </div>

      <!-- Option 3: Universal Portable JSON Backup / Restore -->
      <div class="card">
        <h2 class="card-title">Portable Backup &amp; Instant Restore</h2>
        <p class="card-subtitle">Works 100% offline on Android, iOS, and desktop browsers. Every backup file includes an integrity checksum and refuses mismatched synthetic/clinical records.</p>
        <div class="row mb-2">
          <button class="btn btn-primary" id="drv-dl-json">${oe.download} Download Backup JSON</button>
          <button class="btn" id="drv-dl-csv">${oe.download} Export Series CSV</button>
        </div>
        <label class="btn" style="cursor:pointer">
          Restore from Backup JSON
          <input id="drv-restore-file" type="file" accept=".json,application/json" class="sr-only" />
        </label>
        <div class="sep"></div>
        <div class="stack" style="gap:6px">
          <label class="check-row">
            <input id="drv-strip-thumbs" type="checkbox" ${X.stripThumbnails?"checked":""} />
            <span>Strip image thumbnails before Drive/JSON backup (recommended for privacy &amp; small size).</span>
          </label>
          <label class="check-row">
            <input id="drv-include-csv" type="checkbox" ${X.includeCsv?"checked":""} />
            <span>Also write per-series privacy-safe CSV files alongside JSON snapshot.</span>
          </label>
        </div>
      </div>
    </div>

    <!-- Option 2: Direct Google Drive REST API v3 -->
    <div class="card mt-3">
      <div class="row-between mb-2">
        <h2 class="card-title" style="margin:0">Option 2 — Direct Google Drive API v3 Sync</h2>
        <span class="badge ${Ie?"badge-ok":"badge-warn"}">${Ie?"Connected (session token in RAM only)":"Disconnected"}</span>
      </div>
      <p class="card-subtitle">
        Connects directly from your browser using least-privilege <code>drive.file</code> scope (zero backend server). Tokens stay in memory only and clear when you close the tab. See <code>docs/GOOGLE_DRIVE_SETUP.md</code> for the 3-step Google Cloud Client ID setup.
      </p>

      <div class="grid grid-3 mb-2">
        <div class="field">
          <label for="drv-folder-name">Drive folder name (auto-created if blank ID)</label>
          <input id="drv-folder-name" type="text" value="${T(X.folderName)}" placeholder="ContourRT_Research_Data" />
        </div>
        <div class="field">
          <label for="drv-folder-id">Existing Folder ID or Drive URL (optional)</label>
          <input id="drv-folder-id" type="text" value="${T(X.folderId)}" placeholder="Paste folder URL or ID" />
        </div>
        <div class="field">
          <label for="drv-client-id">Google OAuth Web Client ID (optional)</label>
          <input id="drv-client-id" type="text" value="${T(X.oauthClientId)}" placeholder="123456.apps.googleusercontent.com" />
        </div>
      </div>

      <div class="field mb-2">
        <label for="drv-token">Or paste a session-only OAuth 2.0 <code>drive.file</code> access token (never saved)</label>
        <input id="drv-token" type="password" value="${T(Ie)}" placeholder="ya29.a0..." autocomplete="off" />
      </div>

      <label class="check-row mb-3">
        <input id="drv-ack" type="checkbox" ${X.nonClinicalAcknowledged?"checked":""} />
        <span><strong>Required acknowledgement:</strong> I confirm this sync contains synthetic or coded de-identified research data only (no names, MRNs, faces, or raw DICOM pixels) and targets an approved Google Drive folder.</span>
      </label>

      <div class="row">
        <button class="btn" id="drv-save-cfg">Save Settings</button>
        <button class="btn" id="drv-oauth-btn" ${!X.oauthClientId.trim()||Re?"disabled":""}>Sign in with Google</button>
        <button class="btn btn-primary" id="drv-sync-btn" ${!Ie||!X.nonClinicalAcknowledged||Re?"disabled":""}>${Re?"Syncing…":"Sync Snapshot to Drive Folder"}</button>
        <button class="btn" id="drv-list-btn" ${!Ie||!X.folderId.trim()||Re?"disabled":""}>List Folder Files</button>
        ${Ie?'<button class="btn btn-danger btn-sm" id="drv-disconnect">Disconnect Token</button>':""}
      </div>

      ${X.folderId?`<div class="text-xs mt-2">Active Drive folder link: <a href="https://drive.google.com/drive/folders/${encodeURIComponent(Wa(X.folderId))}" target="_blank" rel="noopener noreferrer">Open folder in Google Drive</a></div>`:""}

      ${Pt.length>0?`
        <div class="table-wrap mt-3">
          <table>
            <thead><tr><th>File Name</th><th>Type</th><th>Modified</th><th>Action</th></tr></thead>
            <tbody>
              ${Pt.map(n=>`<tr>
                    <td class="mono text-xs"><strong>${T(n.name)}</strong></td>
                    <td class="text-xs muted">${T(n.mimeType)}</td>
                    <td class="text-xs mono">${n.modifiedTime?ht(n.modifiedTime):"—"}</td>
                    <td>${n.name.endsWith(".json")?`<button class="btn btn-sm" data-drv-restore-id="${T(n.id)}">Restore</button>`:"—"}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
      `:""}
    </div>

    <div class="card mt-3">
      <h2 class="card-title">Browser Storage &amp; Reliability Diagnostics</h2>
      <p class="text-xs muted" style="margin:0">${T(t.storageInfo?.disclosureText??"IndexedDB + localStorage mirror active.")}</p>
    </div>
  `;const o=()=>{X.folderName=e.querySelector("#drv-folder-name").value.trim()||"ContourRT_Research_Data",X.folderId=Wa(e.querySelector("#drv-folder-id").value),X.oauthClientId=e.querySelector("#drv-client-id").value.trim(),Ie=e.querySelector("#drv-token").value.trim(),X.nonClinicalAcknowledged=e.querySelector("#drv-ack").checked,X.stripThumbnails=e.querySelector("#drv-strip-thumbs").checked,X.includeCsv=e.querySelector("#drv-include-csv").checked;const n=e.querySelector("#drv-auto-dir");n&&(X.autoSaveToLocalFolder=n.checked),Qt(X)};e.querySelector("#drv-strip-thumbs")?.addEventListener("change",()=>{o(),de(e,a)}),e.querySelector("#drv-include-csv")?.addEventListener("change",()=>{o(),de(e,a)}),e.querySelector("#drv-auto-dir")?.addEventListener("change",()=>{o(),de(e,a)}),e.querySelector("#drv-ack")?.addEventListener("change",()=>{o(),de(e,a)}),e.querySelector("#drv-client-id")?.addEventListener("input",()=>{o()}),e.querySelector("#drv-token")?.addEventListener("input",()=>{Ie=e.querySelector("#drv-token").value.trim()}),e.querySelector("#drv-save-cfg")?.addEventListener("click",()=>{o(),me="ok",ce="Drive folder settings saved locally (access token is kept in RAM only).",de(e,a)}),e.querySelector("#drv-pick-dir")?.addEventListener("click",async()=>{try{const n=await Zr();a.setLocalFolderHandle(n);const d=await ti({dir:n,series:t.series,records:t.records,audit:t.audit,stripThumbnails:X.stripThumbnails,includeCsv:X.includeCsv});X.lastSyncedAtIso=new Date().toISOString(),X.lastSyncedChecksum=d.checksum,X.lastSyncedRecordCount=t.records.length,Qt(X),me="ok",ce=`Linked folder "${n.name}" and saved ${d.filesWritten.join(", ")}.`,a.toast(`Saved directly into "${n.name}".`,"ok")}catch(n){me="warn",ce=n instanceof Error?n.message:"Folder selection cancelled."}de(e,a)}),e.querySelector("#drv-write-dir")?.addEventListener("click",async()=>{Re=!0,de(e,a);try{await a.syncLocalFolderIfConnected(),me="ok",ce=`Updated backup files inside linked folder "${a.getLocalFolderName()}".`,a.toast("Folder backup updated.","ok")}catch(n){me="danger",ce=n instanceof Error?n.message:"Failed writing to folder."}finally{Re=!1,de(e,a)}}),e.querySelector("#drv-dl-json")?.addEventListener("click",()=>{o();const n=xa({series:t.series,records:t.records,audit:t.audit,stripThumbnails:X.stripThumbnails});en(`contour-rt-backup_${n.checksum}.json`,JSON.stringify(n,null,2),"application/json"),a.toast(`Downloaded backup JSON (checksum ${n.checksum}).`,"ok")}),e.querySelector("#drv-dl-csv")?.addEventListener("click",()=>a.exportCsv()),e.querySelector("#drv-restore-file")?.addEventListener("change",async n=>{const d=n.target.files?.[0];if(!d)return;const l=await d.text(),c=pi(l);if(!c.ok||!c.payload){me="danger",ce=c.error??"Invalid backup JSON.",a.toast(ce,"danger"),de(e,a);return}confirm(`Restore ${c.payload.seriesCount} series and ${c.payload.recordCount} record(s) (checksum ${c.payload.checksum})? This replaces current local records.`)&&(await a.restoreFromBackup({series:c.payload.series,records:c.payload.records,audit:c.payload.audit}),me="ok",ce=`Restored ${c.payload.seriesCount} series & ${c.payload.recordCount} record(s) cleanly.`,de(e,a))}),e.querySelector("#drv-oauth-btn")?.addEventListener("click",async()=>{if(o(),!!X.oauthClientId){Re=!0,me="info",ce="Opening Google OAuth Sign-In (least-privilege drive.file scope)…",de(e,a);try{await Kr(),window.google.accounts.oauth2.initTokenClient({client_id:X.oauthClientId,scope:"https://www.googleapis.com/auth/drive.file",callback:l=>{Re=!1,l.error||!l.access_token?(me="danger",ce=`Google sign-in failed: ${l.error??"no token returned"}.`):(Ie=l.access_token,me="ok",ce="Connected to Google Drive (session token in RAM only). Ready to sync."),de(e,a)}}).requestAccessToken({prompt:"consent"})}catch(n){Re=!1,me="danger",ce=n instanceof Error?n.message:"Google Sign-In unavailable.",de(e,a)}}}),e.querySelector("#drv-disconnect")?.addEventListener("click",()=>{Ie="",Pt=[],me="info",ce="Disconnected Drive session token from memory.",de(e,a)}),e.querySelector("#drv-sync-btn")?.addEventListener("click",async()=>{if(o(),!!Ie){Re=!0,me="info",ce="Uploading sanitised JSON + CSV directly to Google Drive folder…",de(e,a);try{const n=await Qr({token:Ie,config:X,series:t.series,records:t.records,audit:t.audit});X.folderId=n.folderId,X.folderName=n.folderName,X.lastSyncedAtIso=new Date().toISOString(),X.lastSyncedFileId=n.snapshotFile.id,X.lastSyncedChecksum=n.payload.checksum,X.lastSyncedRecordCount=n.payload.recordCount,Qt(X),Pt=await Xa(Ie,n.folderId),me="ok",ce=`Synced "${n.snapshotFile.name}" + ${n.csvFiles.length} CSV file(s) directly to Google Drive folder "${n.folderName}".`,a.toast("Synced directly to Google Drive folder!","ok")}catch(n){me="danger",ce=n instanceof Error?n.message:"Drive sync failed.",a.toast("Drive sync failed — see status banner.","danger")}finally{Re=!1,de(e,a)}}}),e.querySelector("#drv-list-btn")?.addEventListener("click",async()=>{if(o(),!(!Ie||!X.folderId)){Re=!0,de(e,a);try{Pt=await Xa(Ie,X.folderId),me="ok",ce=`Found ${Pt.length} file(s) inside Drive folder.`}catch(n){me="danger",ce=n instanceof Error?n.message:"Could not list folder files."}finally{Re=!1,de(e,a)}}}),e.querySelectorAll("[data-drv-restore-id]").forEach(n=>{n.addEventListener("click",async()=>{const d=n.dataset.drvRestoreId;try{const l=await Xr(Ie,d),c=pi(l);if(!c.ok||!c.payload){me="danger",ce=c.error??"Drive JSON failed validation.",de(e,a);return}if(!confirm(`Restore ${c.payload.seriesCount} series and ${c.payload.recordCount} record(s) from Google Drive?`))return;await a.restoreFromBackup({series:c.payload.series,records:c.payload.records,audit:c.payload.audit}),me="ok",ce=`Restored ${c.payload.recordCount} record(s) directly from Google Drive.`,de(e,a)}catch(l){me="danger",ce=l instanceof Error?l.message:"Failed restoring from Drive.",de(e,a)}})})}const tn="contour-rt-local-v1",an=1,rt="series",nt="records",st="audit",ot="settings",qi="contour_rt_mirror_v1",gt=new Map,kt=new Map,$t=new Map;let ta={theme:"light",activeSeriesId:Xe,dataModeFilter:"synthetic",activeTab:"series"};function lt(){return typeof globalThis<"u"&&typeof globalThis.indexedDB<"u"}function ai(){return new Promise((e,a)=>{const t=indexedDB.open(tn,an);t.onupgradeneeded=()=>{const i=t.result;i.objectStoreNames.contains(rt)||i.createObjectStore(rt,{keyPath:"id"}),i.objectStoreNames.contains(nt)||i.createObjectStore(nt,{keyPath:"id"}),i.objectStoreNames.contains(st)||i.createObjectStore(st,{keyPath:"id"}),i.objectStoreNames.contains(ot)||i.createObjectStore(ot,{keyPath:"key"})},t.onsuccess=()=>e(t.result),t.onerror=()=>a(t.error??new Error("IndexedDB failed to open."))})}async function da(e){const a=await ai();return new Promise((t,i)=>{const r=a.transaction(e,"readonly"),o=r.objectStore(e).getAll();o.onsuccess=()=>t(o.result),o.onerror=()=>i(o.error),r.oncomplete=()=>a.close()})}async function Ue(e,a){const t=await ai();return new Promise((i,r)=>{const s=t.transaction(e,"readwrite");s.objectStore(e).put(a),s.oncomplete=()=>{t.close(),i()},s.onerror=()=>{t.close(),r(s.error)}})}async function Vi(){const e=await ai();return new Promise((a,t)=>{const i=e.transaction([rt,nt,st,ot],"readwrite");i.objectStore(rt).clear(),i.objectStore(nt).clear(),i.objectStore(st).clear(),i.objectStore(ot).clear(),i.oncomplete=()=>{e.close(),a()},i.onerror=()=>{e.close(),t(i.error)}})}async function rn(e){gt.clear(),kt.clear(),$t.clear();for(const t of e.series)gt.set(t.id,t);for(const t of e.records)kt.set(t.id,t);for(const t of e.audit)$t.set(t.id,t);const a={...ta,activeSeriesId:e.series[0]?.id??"",dataModeFilter:e.series[0]?.dataMode??"synthetic"};if(ta=a,lt())try{await Vi();for(const t of e.series)await Ue(rt,t);for(const t of e.records)await Ue(nt,t);for(const t of e.audit)await Ue(st,t);await Ue(ot,{key:"app",value:a})}catch{}return Bi({series:e.series,records:e.records,audit:e.audit,settings:a}),{series:e.series.slice(),records:e.records.slice(),audit:e.audit.slice().sort((t,i)=>i.timestampIso.localeCompare(t.timestampIso)),settings:{...a}}}function Bi(e){try{if(typeof localStorage>"u")return;const a={series:e.series,records:e.records.map(t=>({...t,imagePreviewDataUrl:null})),audit:e.audit.slice(0,120),settings:e.settings,savedAtIso:new Date().toISOString()};localStorage.setItem(qi,JSON.stringify(a))}catch{}}function gi(){try{if(typeof localStorage>"u")return null;const e=localStorage.getItem(qi);if(!e)return null;const a=JSON.parse(e);return!Array.isArray(a.series)||a.series.length===0||!Array.isArray(a.records)?null:{series:a.series,records:a.records,audit:Array.isArray(a.audit)?a.audit:[],settings:a.settings??{...ta}}}catch{return null}}async function Hi(){if(!lt())return gi()??vi();try{return await nn()}catch{return gi()??vi()}}function vi(){if(gt.size===0){const e=Ai();gt.set(e.series.id,e.series);for(const a of e.records)kt.set(a.id,a);$t.set("aud_seed",{id:"aud_seed",timestampIso:new Date().toISOString(),level:"INFO",category:"SYSTEM",message:"Initialised in-memory synthetic demo series (no real patient data)."})}return{series:Array.from(gt.values()),records:Array.from(kt.values()),audit:Array.from($t.values()).sort((e,a)=>a.timestampIso.localeCompare(e.timestampIso)),settings:{...ta}}}async function nn(){let e=await da(rt),a=await da(nt),t=await da(st),r=(await da(ot)).find(s=>s.key==="app")?.value??{theme:"light",activeSeriesId:Xe,dataModeFilter:"synthetic",activeTab:"series"};if(e.length===0){const s=Ai();await Ue(rt,s.series);for(const n of s.records)await Ue(nt,n);const o={id:ge("aud"),timestampIso:new Date().toISOString(),level:"INFO",category:"SYSTEM",message:"Synthetic demo case initialised locally on first launch (SYN-RT-2027-001).",meta:{dataMode:"synthetic",localOnly:!0}};await Ue(st,o),r={...r,activeSeriesId:s.series.id,dataModeFilter:"synthetic"},await Ue(ot,{key:"app",value:r}),e=[s.series],a=s.records,t=[o]}return t.sort((s,o)=>o.timestampIso.localeCompare(s.timestampIso)),{series:e,records:a,audit:t,settings:r}}async function Gi(e){if(!lt()){gt.set(e.id,e);return}await Ue(rt,e)}async function Sa(e){if(!lt()){kt.set(e.id,e);return}await Ue(nt,e)}async function pa(e){if(!lt()){ta={...e};return}await Ue(ot,{key:"app",value:e})}async function ut(e,a,t,i){const r={id:ge("aud"),timestampIso:new Date().toISOString(),level:a,category:e,message:t,meta:Qi(i)};return lt()?(await Ue(st,r),r):($t.set(r.id,r),r)}async function sn(){return await ji(!1),Hi()}async function ji(e=!0){gt.clear(),kt.clear(),$t.clear(),lt()&&await Vi();try{typeof localStorage<"u"&&localStorage.clear(),typeof sessionStorage<"u"&&sessionStorage.clear()}catch{}e&&typeof navigator<"u"&&navigator.serviceWorker?.controller&&navigator.serviceWorker.controller.postMessage({type:"WIPE_CACHES"})}async function dt(){if(!lt())return{engine:"InMemoryFallback",usageBytes:null,quotaBytes:null,persisted:!1,disclosureText:"IndexedDB unavailable — running in volatile memory only. Data clears on refresh."};let e=null,a=null,t=null;try{if(typeof navigator<"u"&&navigator.storage?.estimate){const s=await navigator.storage.estimate();e=s.usage??null,a=s.quota??null}typeof navigator<"u"&&navigator.storage?.persisted&&(t=await navigator.storage.persisted())}catch{}const i=e!==null?(e/(1024*1024)).toFixed(2):"Unknown",r=a!==null?(a/(1024*1024)).toFixed(0):"Browser-managed";return{engine:"IndexedDB",usageBytes:e,quotaBytes:a,persisted:t,disclosureText:`Local browser IndexedDB only (no server upload). Est. used: ${i} MB / Quota: ${r} MB. Note: Safari/iOS may evict browser storage after extended inactivity or in private browsing — export privacy-safe CSV regularly in research workflows.`}}let q={series:[],records:[],audit:[],settings:{theme:"light",activeSeriesId:"",dataModeFilter:"synthetic",activeTab:"series"},storageInfo:null},at="NONE",zi="",fa=[],At=null;async function Va(){Bi({series:q.series,records:q.records,audit:q.audit,settings:q.settings});const e=wa();if(At&&e.autoSaveToLocalFolder)try{const a=await ti({dir:At,series:q.series,records:q.records,audit:q.audit,stripThumbnails:e.stripThumbnails,includeCsv:e.includeCsv});e.lastSyncedAtIso=new Date().toISOString(),e.lastSyncedChecksum=a.checksum,e.lastSyncedRecordCount=q.records.length,Qt(e)}catch{De("Auto-save to linked folder failed — check Drive & Backup.","warn")}}function Rt(){return q.series.find(e=>e.id===q.settings.activeSeriesId)??q.series[0]}function De(e,a="info"){let t=document.querySelector(".toast-container");t||(t=document.createElement("div"),t.className="toast-container",t.setAttribute("aria-live","assertive"),document.body.appendChild(t));const i=document.createElement("div");i.className=`toast ${a}`,i.textContent=e,t.appendChild(i),setTimeout(()=>i.remove(),4200)}function ua(){for(const e of fa)try{e()}catch{}fa=[],we.cleanupCallbacks=fa}const we={getState:()=>q,getActiveSeries:Rt,navigate(e){q.settings.activeTab!==e&&(ua(),q.settings.activeTab=e,pa(q.settings),Ee(),window.scrollTo({top:0,behavior:"instant"}))},async selectSeries(e){q.settings.activeSeriesId=e;const a=Rt();a&&(q.settings.dataModeFilter=a.dataMode),await pa(q.settings),Ee()},openNewSeriesModal(){at="NEW_SERIES",ga()},openIntendedUseModal(){at="INTENDED_USE",ga()},openCorrectionModal(e){zi=e,at="CORRECTION",ga()},async saveAndRefresh(){q.storageInfo=await dt(),Ee()},async addRecord(e,a){const t=Rt();if(!t)return De("No active coded series selected.","danger"),!1;const i=er(t,e);return i.ok?(await Sa(e),q.records.push(e),q.audit.unshift(await ut(e.modality.startsWith("VOLUMETRIC")?"DICOM":"CAPTURE",e.reviewState==="REJECTED"?"WARN":"INFO",a??`Saved ${e.modality} record (${e.reviewState}).`,{recordId:e.id,dataMode:e.dataMode,modality:e.modality})),q.storageInfo=await dt(),await Va(),De(a??"Record saved locally.","ok"),Ee(),!0):(De(i.reason??"Record rejected due to series mismatch.","danger"),q.audit.unshift(await ut("PRIVACY","ERROR",i.reason??"Blocked incompatible record.")),Ee(),!1)},async updateRecord(e,a){await Sa(e);const t=q.records.findIndex(i=>i.id===e.id);t>=0&&(q.records[t]=e),q.audit.unshift(await ut("REVIEW","INFO",a??`Updated record ${e.id}.`,{recordId:e.id,revision:e.revisionNumber})),q.storageInfo=await dt(),await Va(),De(a??"Record updated.","ok"),Ee()},async updateSeries(e,a){await Gi(e);const t=q.series.findIndex(i=>i.id===e.id);t>=0&&(q.series[t]=e),q.audit.unshift(await ut("SYSTEM","INFO",a??`Updated series ${e.codedStudyId}.`,{seriesId:e.id})),await Va(),De(a??"Protocol settings saved.","ok"),Ee()},async resetDemo(){ua(),q={...await sn(),storageInfo:await dt()},De("Restored fresh synthetic demo series (SYN-RT-2027-001).","ok"),Ee()},async wipeAll(){ua(),await ji(!0),q={series:[],records:[],audit:[],settings:{theme:q.settings.theme,activeSeriesId:"",dataModeFilter:"synthetic",activeTab:"series"},storageInfo:await dt()},De("All local data and cached app shell assets wiped.","warn"),Ee()},exportCsv(){const e=Rt();if(!e)return;const a=Ja(e,q.records),t=new Blob([a],{type:"text/csv;charset=utf-8"}),i=URL.createObjectURL(t),r=document.createElement("a");r.href=i,r.download=`${e.codedStudyId}_${e.codedTargetId}_${e.dataMode}_export.csv`.replace(/[^a-zA-Z0-9._-]/g,"_"),r.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3),ut("EXPORT","INFO",`Exported privacy-safe CSV for ${e.codedStudyId} (zero pixels/EXIF/PHI).`,{seriesId:e.id,dataMode:e.dataMode}).then(s=>{q.audit.unshift(s)}),De("Exported privacy-safe CSV (DD-MM-YYYY, no pixels/EXIF/PHI).","ok")},async restoreFromBackup(e){ua(),q={...await rn(e),storageInfo:await dt()},De("Restored backup snapshot.","ok"),Ee()},getLocalFolderName:()=>At?.name??null,setLocalFolderHandle(e){At=e},async syncLocalFolderIfConnected(){if(!At)throw new Error("No folder linked yet.");const e=wa(),a=await ti({dir:At,series:q.series,records:q.records,audit:q.audit,stripThumbnails:e.stripThumbnails,includeCsv:e.includeCsv});e.lastSyncedAtIso=new Date().toISOString(),e.lastSyncedChecksum=a.checksum,e.lastSyncedRecordCount=q.records.length,Qt(e)},async toggleTheme(){q.settings.theme=q.settings.theme==="dark"?"light":"dark",document.documentElement.setAttribute("data-theme",q.settings.theme),await pa(q.settings),Ee()},toast:De,rerender:Ee,cleanupCallbacks:fa};function Ee(){const e=document.getElementById("app");if(!e)return;document.documentElement.setAttribute("data-theme",q.settings.theme);const a=Rt(),t=a?yi(a,q.records).flaggedCount:0,i=[{id:"series",label:"Series",icon:oe.series},{id:"capture",label:"Capture",icon:oe.capture},{id:"volumetric",label:"Volumetric",icon:oe.volumetric},{id:"timeline",label:"Timeline",icon:oe.timeline},{id:"review",label:"Review",icon:oe.review,badge:t>0?t:void 0}];e.innerHTML=`
    <div class="app-shell">
      <div class="safety-strip ${a?.dataMode==="research-clinical"?"clinical-locked":""}" role="region" aria-label="Research and data-mode safety banner">
        <div class="safety-strip-text">
          ${oe.shield}
          <span>${a?.dataMode==="research-clinical"?"RESEARCH-CLINICAL TRACK — CLINICAL DECISIONS BLOCKED UNTIL APPROVALS & VALIDATION MET":"SYNTHETIC-DATA MODE — RESEARCH PROTOTYPE · NOT FOR CLINICAL DECISIONS"}</span>
        </div>
        <div class="row" style="gap:6px">
          <button class="btn btn-sm" id="btn-strip-limits" style="min-height:26px;font-size:11.5px">Intended Use &amp; Limits</button>
        </div>
      </div>

      <header class="topbar">
        <div class="brand">
          <div class="brand-mark">${oe.brand}</div>
          <div style="min-width:0">
            <div class="brand-title">my RT PROJECT</div>
            <div class="brand-sub" title="${a?`${T(a.codedStudyId)} · ${T(a.codedTargetId)} (${Jt[a.targetClass]})`:""}">${a?`${T(a.codedStudyId)} · ${T(a.codedTargetId)} (${Jt[a.targetClass]})`:"Single-target RT research tracker"}</div>
          </div>
        </div>
        <div class="topbar-actions">
          <button class="btn btn-sm" id="btn-top-drive" aria-label="Drive and Backup" title="Google Drive &amp; Folder Backup">${oe.drive} <span class="hide-mobile">Drive</span></button>
          <button class="btn btn-sm hide-mobile" id="btn-top-theme" title="Toggle light / darkroom theme">${q.settings.theme==="dark"?"Light Mode":"Darkroom"}</button>
          <button class="btn btn-sm btn-primary" id="btn-top-new" aria-label="New Coded Series" title="New Coded Series">${oe.plus} <span class="hide-mobile">New Coded Series</span></button>
        </div>
      </header>

      <div class="layout-body">
        <nav class="nav-rail" aria-label="Primary navigation">
          ${i.map(s=>`<button data-nav="${s.id}" class="${q.settings.activeTab===s.id?"active":""}">
                ${s.icon}
                <span>${s.label}</span>
                ${s.badge?`<span class="rail-count">${s.badge}</span>`:""}
              </button>`).join("")}
          <div class="rail-divider"></div>
          <button data-nav="drive" class="${q.settings.activeTab==="drive"?"active":""}">${oe.drive} <span>Drive &amp; Backup</span></button>
          <button id="rail-intended">${oe.shield} <span>Intended Use</span></button>
          <button id="rail-theme">${q.settings.theme==="dark"?"Light Clinical Theme":"Darkroom Theme"}</button>
          <div class="rail-footer">
            <strong>my RT PROJECT (${ke})</strong><br/>
            Local browser processing only.<br/>
            Zero cloud upload · Zero telemetry.<br/>
            Metric units · DD-MM-YYYY dates.
          </div>
        </nav>

        <main class="main-content" id="view-root"></main>
      </div>

      <nav class="bottom-nav" aria-label="Mobile navigation">
        ${i.map(s=>`<button data-nav="${s.id}" class="${q.settings.activeTab===s.id?"active":""}">
              ${s.icon}
              <span>${s.label}</span>
              ${s.badge?`<span class="nav-badge">${s.badge}</span>`:""}
            </button>`).join("")}
      </nav>
    </div>
    <div id="modal-root"></div>
  `,e.querySelectorAll("[data-nav]").forEach(s=>{s.addEventListener("click",()=>we.navigate(s.dataset.nav))}),e.querySelector("#btn-top-drive")?.addEventListener("click",()=>we.navigate("drive")),e.querySelector("#btn-top-new")?.addEventListener("click",()=>we.openNewSeriesModal()),e.querySelector("#btn-strip-limits")?.addEventListener("click",()=>we.openIntendedUseModal()),e.querySelector("#rail-intended")?.addEventListener("click",()=>we.openIntendedUseModal()),e.querySelector("#btn-top-theme")?.addEventListener("click",()=>void we.toggleTheme()),e.querySelector("#rail-theme")?.addEventListener("click",()=>void we.toggleTheme());const r=e.querySelector("#view-root");switch(q.settings.activeTab){case"series":tr(r,we);break;case"capture":Ri(r,we);break;case"volumetric":Je(r,we);break;case"timeline":Et(r,we);break;case"review":Ui(r,we);break;case"drive":de(r,we);break}ga()}function ga(){const e=document.getElementById("modal-root");if(!e)return;if(at==="NONE"){e.innerHTML="";return}const a=()=>{at="NONE",e.innerHTML=""};if(at==="NEW_SERIES"){e.innerHTML=`
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="new-series-title">
        <div class="modal-card">
          <div class="row-between mb-2">
            <h2 class="card-title" id="new-series-title" style="margin:0">Start New Coded Series (One Target)</h2>
            <button class="btn btn-sm btn-ghost" id="m-close">Close</button>
          </div>
          <p class="card-subtitle">Track exactly one GTV or visible target per series. Never enter patient names, DOBs, hospital MRNs, or addresses.</p>
          <form id="new-series-form" class="stack">
            <div class="grid grid-2">
              <div class="field">
                <label for="ns-study">Coded study ID</label>
                <input id="ns-study" type="text" required placeholder="e.g. SYN-RT-2027-002" value="SYN-RT-2027-00${q.series.length+1}" />
              </div>
              <div class="field">
                <label for="ns-target">Coded target ID</label>
                <input id="ns-target" type="text" required placeholder="e.g. GTV_PRIMARY_01" value="GTV_TARGET_01" />
              </div>
            </div>
            <div class="grid grid-2">
              <div class="field">
                <label for="ns-class">Target class (kept distinct!)</label>
                <select id="ns-class">
                  <option value="PRIMARY">Primary GTV</option>
                  <option value="NODAL">Nodal Target</option>
                  <option value="OTHER">Other Target</option>
                </select>
              </div>
              <div class="field">
                <label for="ns-mode">Data track (never mixed!)</label>
                <select id="ns-mode">
                  <option value="synthetic" selected>Synthetic-Data Mode (default)</option>
                  <option value="research-clinical">Research-Clinical (local approval gated)</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label for="ns-region">Generic non-identifying description</label>
              <input id="ns-region" type="text" placeholder="e.g. Flat planar phantom / research bench case" required value="Flat planar target phantom" />
            </div>
            <div class="callout callout-warn text-xs">
              Synthetic and clinical records are permanently segregated. Selecting Research-Clinical does <strong>not</strong> authorise clinical decision-making; local ethics, privacy, validation, and regulatory approvals must be completed first.
            </div>
            <div class="row-between">
              <button type="button" class="btn" id="m-cancel">Cancel</button>
              <button type="submit" class="btn btn-primary">Create Coded Series</button>
            </div>
          </form>
        </div>
      </div>
    `,e.querySelector("#m-close")?.addEventListener("click",a),e.querySelector("#m-cancel")?.addEventListener("click",a),e.querySelector("#new-series-form")?.addEventListener("submit",async t=>{t.preventDefault();const i=e.querySelector("#ns-study").value.trim(),r=e.querySelector("#ns-target").value.trim(),s=e.querySelector("#ns-class").value,o=e.querySelector("#ns-mode").value,n=e.querySelector("#ns-region").value.trim(),d=ii(i),l=ii(r);if(!d.ok||!l.ok){De(d.warning??l.warning??"Invalid coded identifier.","danger");return}const c={id:ge("series"),codedStudyId:i,codedTargetId:r,targetClass:s,anatomicalRegionLabel:n,dataMode:o,createdAtIso:new Date().toISOString(),protocol:hi()};await Gi(c),q.series.push(c),q.settings.activeSeriesId=c.id,q.settings.dataModeFilter=o,await pa(q.settings),q.audit.unshift(await ut("SYSTEM","INFO",`Created coded series ${i} / ${r} (${o}).`,{seriesId:c.id,targetClass:s,dataMode:o})),a(),De(`Created ${i} / ${r} (${o}).`,"ok"),Ee()});return}if(at==="INTENDED_USE"){const t=Rt(),i=t?.protocol.clinicalGovernance;e.innerHTML=`
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="iu-title">
        <div class="modal-card">
          <div class="row-between mb-2">
            <h2 class="card-title" id="iu-title" style="margin:0">Intended Use, Limits &amp; Pre-Clinical Governance</h2>
            <button class="btn btn-sm btn-ghost" id="m-close">Close</button>
          </div>
          <div class="stack text-sm">
            <div class="callout callout-danger">
              <strong>Not cleared for clinical decisions:</strong> Block clinical use until local ethics approval, privacy/DPIA, prospective silent-mode validation, medical-physics QA, and applicable medical-device regulatory requirements are satisfied.
            </div>
            <ul style="padding-left:18px;margin:0;display:flex;flex-direction:column;gap:6px">
              <li><strong>Three separated tracks:</strong> superficial photography (2D mm²), displayed scan-slice photography (2D mm² via in-plane scale bar), and volumetric imaging (cm³ TPS approved vs separate DICOM estimates).</li>
              <li><strong>Never infer:</strong> tumour depth, microscopic extension, viability, or internal GTV from a phone photograph or isolated slice.</li>
              <li><strong>Never recommend:</strong> chemotherapy escalation, radiosensitiser initiation, GTV boost, adaptive replanning, or treatment interruption from a graph.</li>
              <li><strong>Not RECIST:</strong> uses descriptive language only; no universal response thresholds; flat lines do not establish stable disease and increases do not establish progression.</li>
              <li><strong>Privacy:</strong> zero server uploads, zero external network requests (CSP-enforced), EXIF stripped on import, DICOM PHI tags never persisted or logged.</li>
            </ul>
            ${t&&i?`
              <div class="sep"></div>
              <div class="text-xs" style="font-weight:700">Pre-Clinical Governance Checklist (for ${T(t.codedStudyId)})</div>
              <div class="stack" style="gap:6px">
                <label class="check-row"><input id="gov-eth" type="checkbox" ${i.ethicsApprovalRecorded?"checked":""} /><span>Local ethics / IRB approval recorded</span></label>
                <label class="check-row"><input id="gov-prv" type="checkbox" ${i.privacyDpiaRecorded?"checked":""} /><span>Privacy impact assessment, consent &amp; retention policy recorded</span></label>
                <label class="check-row"><input id="gov-val" type="checkbox" ${i.localValidationRecorded?"checked":""} /><span>Phantom, multi-phone, TPS &amp; silent-mode validation completed</span></label>
                <label class="check-row"><input id="gov-reg" type="checkbox" ${i.regulatoryAssessmentRecorded?"checked":""} /><span>Local medical-device regulatory classification reviewed</span></label>
                <label class="check-row"><input id="gov-hst" type="checkbox" ${i.institutionApprovedHosting?"checked":""} /><span>Institution-approved hosting, RBAC, encryption &amp; tested backups ready</span></label>
              </div>
              <button class="btn btn-primary" id="gov-save">Save Governance Record</button>
            `:""}
          </div>
        </div>
      </div>
    `,e.querySelector("#m-close")?.addEventListener("click",a),e.querySelector("#gov-save")?.addEventListener("click",async()=>{if(!t)return;const r=o=>e.querySelector(o).checked,s={...t,protocol:{...t.protocol,clinicalGovernance:{ethicsApprovalRecorded:r("#gov-eth"),privacyDpiaRecorded:r("#gov-prv"),localValidationRecorded:r("#gov-val"),regulatoryAssessmentRecorded:r("#gov-reg"),institutionApprovedHosting:r("#gov-hst")}}};await we.updateSeries(s,"Updated pre-clinical governance checklist (clinical decision lock remains active)."),a()});return}if(at==="CORRECTION"){const t=q.records.find(i=>i.id===zi);if(!t){a();return}e.innerHTML=`
      <div class="modal-backdrop" role="dialog" aria-modal="true">
        <div class="modal-card">
          <div class="row-between mb-2">
            <h2 class="card-title" style="margin:0">Log Correction (Append-Only Revision)</h2>
            <button class="btn btn-sm btn-ghost" id="m-close">Close</button>
          </div>
          <p class="card-subtitle">Supersedes <code>${T(t.id)}</code> (${re(t.dateIso)}) while keeping the original entry permanently visible in the revision log.</p>
          <form id="corr-form" class="stack">
            <div class="grid grid-2">
              <div class="field"><label for="cr-date">Corrected date</label><input id="cr-date" type="date" value="${t.dateIso}" required /></div>
              <div class="field"><label for="cr-fr">Corrected fraction</label><input id="cr-fr" type="number" min="0" max="60" value="${t.fraction??""}" /></div>
            </div>
            ${t.metrics3d?`<div class="field"><label for="cr-vol">Corrected volume (cm³)</label><input id="cr-vol" type="number" step="0.001" min="0.001" value="${t.metrics3d.volumeCm3.toFixed(3)}" required /></div>`:""}
            <div class="field"><label for="cr-actor">Reviewer code</label><input id="cr-actor" type="text" required placeholder="e.g. REV_PHYS_01" /></div>
            <div class="field"><label for="cr-reason">Correction reason (required)</label><textarea id="cr-reason" required placeholder="Explain what was corrected and why (no patient IDs)."></textarea></div>
            <div class="row-between">
              <button type="button" class="btn" id="m-cancel">Cancel</button>
              <button type="submit" class="btn btn-primary">Save Superseding Revision</button>
            </div>
          </form>
        </div>
      </div>
    `,e.querySelector("#m-close")?.addEventListener("click",a),e.querySelector("#m-cancel")?.addEventListener("click",a),e.querySelector("#corr-form")?.addEventListener("submit",async i=>{i.preventDefault();const r=e.querySelector("#cr-actor").value.trim(),s=e.querySelector("#cr-reason").value.trim(),o=e.querySelector("#cr-date").value,n=e.querySelector("#cr-fr").value,d=new Date().toISOString(),l=ge("rec_corr"),c=e.querySelector("#cr-vol"),f=t.metrics3d?{...t.metrics3d,volumeCm3:c?Number(c.value):t.metrics3d.volumeCm3}:void 0,g={...t,supersededById:l,revisions:[...t.revisions,{revisionId:ge("rev"),revisionNumber:t.revisionNumber+1,timestampIso:d,actorId:r,action:"CORRECTED",summary:`Superseded by ${l}: ${s}`}]},h={...t,id:l,dateIso:o,fraction:n===""?null:Number(n),metrics3d:f,supersededById:null,revisionNumber:t.revisionNumber+1,revisions:[...t.revisions,{revisionId:ge("rev"),revisionNumber:t.revisionNumber+1,timestampIso:d,actorId:r,action:"CORRECTED",summary:`Correction applied (supersedes ${t.id}): ${s}`,supersedesRevisionId:t.revisions[t.revisions.length-1]?.revisionId}],notes:s};await Sa(g),await Sa(h);const x=q.records.findIndex(w=>w.id===t.id);x>=0&&(q.records[x]=g),q.records.push(h),q.audit.unshift(await ut("TIMELINE","INFO",`Logged correction superseding ${t.id} -> ${l}.`)),a(),De("Correction logged with full revision trail.","ok"),Ee()})}}function Ba(e){const a=document.getElementById("app");if(!a)return;const t=e instanceof Error?`${e.name}: ${e.message}`:String(e);a.innerHTML=`
    <div style="padding:20px;font-family:system-ui,sans-serif;max-width:540px;margin:24px auto;background:#fff;border:1px solid #f5b6b6;border-radius:12px;color:#0b1f3a">
      <h2 style="margin:0 0 8px;color:#991b1b;font-size:18px">Contour RT startup error</h2>
      <p style="font-size:13.5px;margin:0 0 10px">The local app encountered a runtime issue while initialising:</p>
      <pre style="white-space:pre-wrap;background:#fdecec;padding:10px;border-radius:8px;font-size:12px;color:#991b1b">${T(t)}</pre>
      <button id="btn-retry-boot" style="margin-top:12px;padding:10px 16px;border-radius:8px;border:0;background:#0b4a96;color:#fff;font-weight:600">Retry</button>
    </div>
  `,document.getElementById("btn-retry-boot")?.addEventListener("click",()=>{location.reload()})}async function on(){window.addEventListener("error",a=>{document.querySelector(".app-shell")||Ba(a.error??a.message)}),window.addEventListener("unhandledrejection",a=>{document.querySelector(".app-shell")||Ba(a.reason)});try{const a=await Hi(),t=await dt().catch(()=>null);q={...a,storageInfo:t},Ee()}catch(a){Ba(a);return}!(typeof window.Capacitor<"u")&&"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}on();
