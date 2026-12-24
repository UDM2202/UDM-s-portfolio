const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const d=require('docx'),cv=require('./cv.js');
const out=path.join(__dirname,'..','assets'),base='Daniel_Ulokaji_Software_Engineer_CV';
const F='Calibri',INK='1B2A4A';
const run=(t,o={})=>new d.TextRun({text:t,font:F,size:21,...o});
const link=(l,o={})=>new d.ExternalHyperlink({link:l[1],children:[run(l[0],{color:'1F4FBF',...o})]});
const P=(children,o={})=>new d.Paragraph({children,spacing:{after:40},...o});
const H=t=>new d.Paragraph({heading:'Heading1',children:[new d.TextRun(t)],border:{bottom:{style:'single',size:6,color:INK,space:2}}});
const B=t=>P([run(t)],{numbering:{reference:'b',level:0},spacing:{after:30}});
const tab=[{type:'right',position:10204}];
const k=[];
k.push(new d.Paragraph({heading:'Title',children:[new d.TextRun(cv.name)]}));
k.push(P([run(cv.title,{bold:true,size:24})]));
k.push(P(cv.contact.flatMap((c,i)=>[...(i?[run('  |  ')]:[]),c[1]?link(c):run(c[0])])));
k.push(H('Professional Summary'),P([run(cv.summary)]));
k.push(H('Technical Skills'),...cv.skills.map(([a,b])=>P([run(a+': ',{bold:true}),run(b)])));
const entry=(head,e)=>{
  k.push(P([run(head,{bold:true,size:22}),...(e.date?[run('\t'+e.date)]:[])],{tabStops:tab,keepNext:true,spacing:{before:120,after:20}}));
  if(e.org||e.link)k.push(P([...(e.org?[run(e.org)]:[]),...(e.org&&e.link?[run('  |  ')]:[]),...(e.link?[link(e.link)]:[])],{keepNext:true,spacing:{after:20}}));
  if(e.stack)k.push(P([run('Technologies: ',{bold:true}),run(e.stack)],{keepNext:true,spacing:{after:30}}));
  k.push(...e.points.map(B));
};
k.push(H('Professional Experience'));cv.experience.forEach(e=>entry(e.role,e));
k.push(H('Projects'));cv.projects.forEach(e=>entry(e.name,e));
k.push(H('Education'),P([run(cv.education[0],{bold:true}),run('\t'+cv.education[2])],{tabStops:tab,keepNext:true}),P([run(cv.education[1])],{keepNext:true}),P([run(cv.education[3])]));
k.push(H('Certifications'),...cv.certs.map(B));
const hs=(size,before,after)=>({run:{font:F,size,bold:true,color:INK},paragraph:{spacing:{before,after},keepNext:true}});
const doc=new d.Document({title:cv.name+' CV',creator:cv.name,styles:{default:{title:hs(40,0,20),heading1:hs(25,180,80)}},
 numbering:{config:[{reference:'b',levels:[{level:0,format:'bullet',text:'•',alignment:'left',style:{paragraph:{indent:{left:300,hanging:200}}}}]}]},
 sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:851,bottom:851,left:851,right:851}}},children:k}]});
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),a=l=>l[1]?`<a href="${l[1]}">${esc(l[0])}</a>`:esc(l[0]);
const ul=p=>`<ul>${p.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const ent=(h,e)=>`<section><div class=k><div class=r><h3>${esc(h)}</h3><span>${e.date||''}</span></div>${e.org||e.link?`<p>${[e.org&&esc(e.org),e.link&&a(e.link)].filter(Boolean).join(' &nbsp;|&nbsp; ')}</p>`:''}${e.stack?`<p><b>Technologies:</b> ${esc(e.stack)}</p>`:''}</div>${ul(e.points)}</section>`;
const html=`<!doctype html><html lang=en><meta charset=utf-8><title>${cv.name} CV</title><style>
@page{size:A4;margin:15mm}*{box-sizing:border-box}body{font:10.5pt/1.28 Calibri,Carlito,Arial,sans-serif;margin:0;color:#111}
h1{font-size:20pt;margin:0;color:#1b2a4a}h2{font-size:12.5pt;color:#1b2a4a;border-bottom:1px solid #1b2a4a;margin:10pt 0 4pt;break-after:avoid}h3{font-size:11pt;margin:0}
p{margin:0 0 2pt}ul{margin:2pt 0 0;padding-left:14pt}li{margin:0 0 1.5pt;break-inside:avoid}a{color:#1f4fbf;text-decoration:none}.t{font-size:12pt;font-weight:bold}
.r{display:flex;justify-content:space-between;gap:12pt}.r span{white-space:nowrap}.k{break-inside:avoid;break-after:avoid}section{margin-top:6pt}</style>
<h1>${cv.name}</h1><p class=t>${esc(cv.title)}</p><p>${cv.contact.map(a).join(' &nbsp;|&nbsp; ')}</p>
<h2>Professional Summary</h2><p>${esc(cv.summary)}</p><h2>Technical Skills</h2>${cv.skills.map(([x,y])=>`<p><b>${x}:</b> ${esc(y)}</p>`).join('')}
<h2>Professional Experience</h2>${cv.experience.map(e=>ent(e.role,e)).join('')}<h2>Projects</h2>${cv.projects.map(e=>ent(e.name,e)).join('')}
<h2>Education</h2><div class=r><h3>${esc(cv.education[0])}</h3><span>${cv.education[2]}</span></div><p>${cv.education[1]}</p><p>${esc(cv.education[3])}</p>
<h2>Certifications</h2>${ul(cv.certs)}</html>`;
(async()=>{
  fs.writeFileSync(path.join(out,base+'.docx'),await d.Packer.toBuffer(doc));
  const tmp=path.join(require('os').tmpdir(),'cv-build.html');fs.writeFileSync(tmp,html);
  const b=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
  execFileSync(b,['--headless=new','--disable-gpu','--no-pdf-header-footer','--user-data-dir='+path.join(require('os').tmpdir(),'cv-chrome'),'--print-to-pdf='+path.join(out,base+'.pdf'),'file:///'+tmp.replace(/\\/g,'/')],{stdio:'ignore',timeout:60000});
  console.log('Built',base);
})();
