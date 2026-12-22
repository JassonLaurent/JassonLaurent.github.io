'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* Experience and projects, based on Jasson’s portfolio and CV. */
const ROLES = [
  {id:'mis', when:'Nov 2025 – Present', title:'Full-Stack Developer, Manufacturing Information System', short:'MIS Full-Stack Developer', tag:'Promoted',
   org:'PT Indofood CBP Sukses Makmur Tbk · Packaging Division · Jakarta',
   desc:'I lead internal application development for the Packaging Division, from connecting machinery to building the tools supervisors use during a shift.',
   points:['Connected production lines to a .NET API and a Next.js dashboard that shows machine status, speed history and alerts.','Built a search platform that lets operators verify AI answers against original procedures.','Developed tools for packaging traceability, spare-part inspections and project tracking.'],
   projects:['p-mon','p-rag','p-asset','p-gravure','p-kanban']},
  {id:'analyst', when:'Dec 2024 – Nov 2025', title:'Manufacturing Data Analyst', short:'Manufacturing Data Analyst',
   org:'Indofood CBP · Team Work Management · Purwakarta plant',
   desc:'Manufacturing data analyst for the Purwakarta packaging plant.',
   points:['Monitored and reported daily production performance: OEE, downtime, waste, efficiency and output.','Prepared reports and analyses that supported plant management in day-to-day decisions.','Worked with production and engineering teams on the drivers behind performance gaps.'],
   out:'Hands-on exposure to plant data that shaped the monitoring systems I build now.',
   projects:[]},
  {id:'taze', when:'Jan 2023 – Present', title:'Freelance Full-Stack Developer', short:'Freelance Full-Stack Developer',
   org:'PT Taze Lab Internasional · Remote',
   desc:'Freelance full-stack work for the company’s digital channels and internal operations.',
   points:['Built an integrated internal web application covering sales, production, warehouse and HR.','Developed the e-commerce website with online payment, shipping integration and an admin dashboard.','Created a product landing page with a store locator for finding the nearest retailer.'],
   projects:['p-hris','p-shop','p-keteng']},
  {id:'astra', when:'Mar 2023 – Feb 2024', title:'Application Developer Intern', short:'Application Developer Intern',
   org:'PT Asuransi Astra Buana · Jakarta · Hybrid',
   desc:'A year-long certified internship with the IT application team.',
   points:['Designed, developed and maintained internal enterprise web applications used across business units.','Turned user requirements into UI designs and working features, then supported testing until release.','Monitored quality after go-live and resolved user-reported issues with the support team.'],
   projects:[]},
  {id:'design', when:'Sep 2019 – Sep 2024', title:'Graphic Design & Social Media', short:'Freelance Graphic Designer',
   org:'ABOUTVAPE.ID & ABOUTDRIPS.ID · Jakarta',
   desc:'I co-founded ABOUTVAPE.ID and later led graphic design for both ABOUTVAPE.ID and ABOUTDRIPS.ID alongside my studies.',
   points:['Created product visuals, promotional campaigns and social media content.','Planned content calendars and wrote copy for the brands’ channels.'],
   out:'The visual consistency that later shaped how I design user interfaces.',
   projects:[]},
  {id:'binus', when:'2020 – Oct 2024', title:'Bachelor of Computer Science (S.Kom.)', short:'Bachelor of Computer Science', tag:'Education',
   org:'BINUS University · Software Engineering · GPA 3.56 / 4.00',
   desc:'School of Computer Science, Software Engineering stream. Graduated in October 2024.',
   points:['Coursework in software engineering, database systems, artificial intelligence, and web and mobile programming.','Enrichment Program: a one-year certified internship at PT Asuransi Astra Buana.'],
   projects:['earlier']}
];


const ICONS = {
  kanban:'<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M9 4v16M15 4v16"/><path d="M5 7.5h2M5 10.5h2M5 13.5h2M11 7.5h2M11 10.5h2M17 7.5h2"/>',
  monitor:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M6 11h3l1.5-3 3 6 1.5-3H18"/><path d="M9 20h6M12 16v4"/>',
  book:'<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h5M9 12.5h3"/><circle cx="18" cy="17" r="3"/><path d="m20.2 19.2 1.8 1.8"/>',
  qr:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM6 6h1M17 6h1M6 17h1"/>',
  cyl:'<ellipse cx="12" cy="6" rx="7" ry="2.5"/><path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6"/><path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>',
  tree:'<rect x="9" y="3" width="6" height="4"/><rect x="3" y="17" width="6" height="4"/><rect x="15" y="17" width="6" height="4"/><path d="M12 7v5M6 17v-5h12v5"/>',
  cart:'<path d="M3 4h2l2.4 11h10.2L20 8H6.2"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
  pin:'<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>'
};
const PROJECTS = [
  {id:'p-kanban', title:'Project Tracker & Kanban Board', org:'Indofood CBP', icon:'kanban', internal:1,
   desc:'An internal project tracker built to replace spreadsheet-based project lists with a single, always up-to-date view for the IT teams. It features a drag-and-drop kanban board, a personal task view that puts overdue items first, role-based access, and spreadsheet import and export.'},
  {id:'p-mon', title:'Real-time Machine Monitoring System', org:'Indofood CBP', icon:'monitor', internal:1,
   desc:'Production teams can see which machines are running, spot downtime and get alerts when a process moves outside its limits.'},
  {id:'p-rag', title:'AI Knowledge Management Platform (RAG)', org:'Indofood CBP', icon:'book', internal:1,
   desc:'Employees ask questions about operating procedures and get answers linked to the original documents. The platform also hosts training and assessments.'},
  {id:'p-asset', title:'Engineering Asset Care & Spare Part Monitoring', org:'Indofood CBP', icon:'qr', internal:1,
   desc:'A mobile-friendly application that helps engineering teams track spare-part lifetime through QR codes and manage inspection findings from report to resolution.'},
  {id:'p-gravure', title:'Gravure Ink & Cylinder Apps', org:'Indofood CBP', icon:'cyl', internal:1,
   desc:'Modernization of legacy ink and cylinder management applications into a modular platform with structured reporting and a complete audit trail.'},
  {id:'p-hris', title:'Taze Manufacturing & HRIS', org:'Taze Lab', icon:'tree',
   desc:'An integrated internal application that brings sales, production, warehouse and HR processes into a single platform with role-based access.'},
  {id:'p-shop', title:'Taze E-commerce Website', org:'Taze Lab', icon:'cart',
   desc:'A complete online store with integrated payment and shipping, promotional vouchers and an admin dashboard for order and stock management.'},
  {id:'p-keteng', title:'KETENG Landing Page & Store Finder', org:'Taze Lab', icon:'pin',
   desc:'A mobile-first product landing page with a location-based store finder and a simple analytics dashboard.'}
];
const projById = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
const EARLIER = [
  ['Plan N Go','2024 · Undergraduate thesis','Our thesis project, built as a team of three: a Laravel web app that helps travelers plan trips to tourist villages, with budgeting and itinerary planning.'],
  ['CGP Cinema','2022 · Android app','A final course project: an Android app for browsing trending films with ratings and synopses.'],
  ['reWaste','2022 · UI/UX prototype','A team prototype of an app where users recycle waste, earn points and redeem voucher rewards.'],
  ['Menoekuu.','2022 · UI/UX prototype','A prototype of a restaurant app for browsing menus and ordering dine-in or take-away.'],
  ['SembuhCovid','2022 · Website','A telemedicine website where Covid-positive patients report symptoms so doctors can assess them quickly.'],
  ['Caffeine Line','2021 · Website','A responsive website for an online café selling coffee, tea and snacks.'],
  ['Clean&Co','2021 · UI/UX prototype','A prototype for booking cleaning services for homes and offices.']
];

/* ---------- ask: browser-only retrieval (BM25) ---------- */
const KB = [
  {src:'Experience & CV',href:'#experience',kw:'resume cv download curriculum vitae unduh',
    a:'Select Download CV in Experience for Jasson’s professional CV with his latest roles, technical skills, education and contact details.'},
  {src:'Experience', href:'#experience', kw:'career timeline employment professional background experience pengalaman karier history',
   a:'Jasson started in graphic design, completed an application development internship at Asuransi Astra, and joined Indofood CBP as a manufacturing data analyst. In November 2025, he moved to the head office to develop manufacturing software. He also works with Taze Lab as a freelance full-stack developer.'},
  {src:'About', href:'#about', kw:'who jasson about summary introduce profile background overview person jasson laurent introduction',
   a:'Jasson Laurent is a full-stack developer (.NET · Next.js) who builds software for smart manufacturing. He turns factory-floor data into tools people use every day: real-time machine monitoring, OEE analytics and AI (RAG) apps.'},
  {src:'Experience · Indofood CBP, MIS', href:'#role-mis', kw:'current role job now indofood head office mis manufacturing information system full stack position promoted promotion lead',
   a:'Jasson is a full-stack developer in Manufacturing Information System at Indofood CBP’s Packaging Division in Jakarta. Since his promotion in November 2025, he has led the design and development of internal applications, including machine monitoring and AI search.'},
  {src:'Experience · Indofood CBP, analyst', href:'#role-analyst', kw:'analyst data purwakarta plant oee downtime waste output reporting first job previous',
   a:'From December 2024 to November 2025 he was a manufacturing data analyst at the Purwakarta packaging plant. He reported daily OEE, downtime, waste, efficiency and output, and worked with production and engineering on the causes behind performance gaps.'},
  {src:'Experience · Taze Lab', href:'#role-taze', kw:'taze lab freelance side client ecommerce hris nextjs mongodb remote',
   a:'Since January 2023 he has worked as a freelance full-stack developer for PT Taze Lab Internasional. He built an integrated internal app for sales, production, warehouse and HR, the company’s e-commerce website, and a product landing page with a store finder.'},
  {src:'Experience · Asuransi Astra', href:'#role-astra', kw:'astra internship intern insurance enterprise asuransi',
   a:'From March 2023 to February 2024 he completed a year-long certified internship as an Application Developer at PT Asuransi Astra Buana, building and maintaining internal enterprise web applications and supporting testing and fixes after go-live.'},
  {src:'Experience · Freelance design', href:'#role-design', kw:'design graphic social media aboutvape aboutdrips creative visual photoshop illustrator',
   a:'Before engineering, he did freelance graphic design and social media work (2019–2024) for two Jakarta-based online retail brands. That background keeps him focused on interfaces people enjoy using.'},
  {src:'Education · BINUS University', href:'#role-binus', kw:'education ipk gpa grade binus bachelor computer science software engineering coursework',
   a:'Jasson graduated from BINUS University in October 2024 with a Bachelor of Computer Science (S.Kom.), specializing in Software Engineering. His GPA was 3.56 out of 4.00.'},
  {src:'Systems', href:'#work', kw:'projects list portfolio shipped featured all',
   a:'The portfolio covers five internal systems for Indofood CBP and three projects for Taze Lab. They cover machine monitoring, AI search, asset care, ink and cylinder management, project tracking, HR, online shopping and a store finder.'},
  {src:'System · Project Tracker', href:'#sys-p-kanban', kw:'project tracker kanban board task tasks overdue spreadsheet import export drag drop team latest newest',
   a:'The Project Tracker & Kanban Board replaces spreadsheet-based project lists with one always up-to-date view for the IT teams. It has a drag-and-drop kanban board, a personal task view that puts overdue items first, role-based access, and spreadsheet import and export.'},
  {src:'System · Machine Monitoring', href:'#sys-p-mon', kw:'monitoring machine realtime live downtime alert status deviation notify',
   a:'The Real-time Machine Monitoring System gives production teams one live view of machine status. It detects downtime and process deviations automatically and notifies the right people instantly.'},
  {src:'System · AI Knowledge Platform', href:'#sys-p-rag', kw:'rag knowledge documents answers training assessment platform',
   a:'The AI Knowledge Management Platform uses retrieval-augmented generation (RAG) to help employees find accurate answers in operational documents, with every answer linked to its source. It also includes training modules and online assessments.'},
  {src:'System · Asset Care', href:'#sys-p-asset', kw:'asset care spare part lifetime qr inspection engineering maintenance',
   a:'The Engineering Asset Care & Spare Part Monitoring app is mobile-friendly. Engineering teams use it to track spare-part lifetime through QR codes and manage inspection findings from report to resolution.'},
  {src:'System · Gravure Ink & Cylinder', href:'#sys-p-gravure', kw:'gravure ink cylinder legacy modernization audit trail reporting',
   a:'Gravure Ink & Cylinder Apps modernizes legacy ink and cylinder management applications into a modular platform with structured reporting and a complete audit trail.'},
  {src:'System · Taze HRIS', href:'#sys-p-hris', kw:'hris hr sales production warehouse internal erp role access',
   a:'Taze Manufacturing & HRIS brings sales, production, warehouse and HR processes into one platform with role-based access.'},
  {src:'System · Taze E-commerce', href:'#sys-p-shop', kw:'ecommerce shop store online payment shipping voucher admin',
   a:'The Taze E-commerce Website is a complete online store with integrated payment and shipping, promotional vouchers and an admin dashboard for orders and stock.'},
  {src:'System · KETENG', href:'#sys-p-keteng', kw:'keteng landing page store finder locator map retailer',
   a:'The KETENG Landing Page & Store Finder is a mobile-first product page with a location-based store finder and a simple analytics dashboard.'},
  {src:'Skills', href:'#skills', kw:'skills backend frontend database csharp dotnet aspnet blazor nextjs react typescript nodejs python sqlserver mongodb docker',
   a:'Jasson works primarily with C#, ASP.NET Core, Blazor, Next.js and TypeScript. He also uses React.js, Node.js, Python, SQL Server, MongoDB and Docker. His industrial work includes OEE analysis and retrieval-augmented generation.'},
  {src:'Skills', href:'#skills', kw:'manufacturing oee industry factory smart domain production plant',
   a:'He combines software engineering with manufacturing know-how: OEE, downtime analysis and Industry 4.0. He started on the plant floor as an analyst, so he builds tools around how production teams actually work.'},
  {src:'System · AI Knowledge Platform', href:'#sys-p-rag', kw:'ai artificial intelligence rag experience generative',
   a:'Jasson built a knowledge platform using retrieval-augmented generation (RAG). It retrieves relevant passages from operational documents, generates an answer from those passages and links back to its sources.'},
  {src:'Contact', href:'#contact', kw:'contact linkedin github connect message talk',
   a:'Email Jasson at jassonlaurent29@gmail.com or message him on LinkedIn at linkedin.com/in/jasson-laurentt. His GitHub profile is github.com/JassonLaurent. His phone number is in the downloadable CV.'},
  {src:'Earlier work', href:'#earlier', kw:'student earlier old laravel figma prototype university college projects thesis skripsi kuliah',
   a:'Earlier work covers Jasson’s university projects: Plan N Go (his team’s undergraduate thesis, a Laravel travel-planning app), SembuhCovid (a telemedicine website), Caffeine Line, CGP Cinema and several UI/UX prototypes.'},
  {src:'Ask', href:'#ask', kw:'how assistant bot yourself retrieval work answer',
   a:'Portfolio search runs in your browser. It ranks passages using BM25 and displays the closest match with a source link. Your question stays on this device.'},
  {src:'About', href:'#about', kw:'where location based city jakarta indonesia',
   a:'He is based in Jakarta, Indonesia.'}
];
const STOP = new Set('a an the is are was were be been of to in on at for and or with what which whom how does do did has have had his him he her she it its this that these those me my i you your can could would should about tell show give please any some there their them from by as into than then so just also more most much many very jasson laurent jl'.split(' '));
const SYN = {bekerja:'role',perusahaan:'role',posisi:'role',riwayat:'career',pabrik:'factory',produk:'projects',proyeknya:'projects',projek:'projects',dibuat:'projects',membuat:'projects',belajar:'education',kuliahnya:'education',kampus:'education',menghubungi:'contact',terhubung:'contact',manufaktur:'manufacturing',keahliannya:'skills',kemampuan:'skills',pengetahuan:'knowledge',kecerdasan:'ai',buatan:'ai',sistem:'projects',stack:'skills', tech:'skills', technology:'skills', technologies:'skills', tools:'skills', language:'skills', languages:'skills', framework:'skills', frameworks:'skills', skill:'skills', keahlian:'skills',
  llm:'ai', chatbot:'ai', genai:'ai', gpt:'ai', ml:'ai',
  kerjaan:'role',karir:'role',pekerjaan:'role',job:'role', work:'role', worked:'role',working:'role', works:'role', position:'role', company:'role', employer:'role', role:'role', kerja:'role', pengalaman:'role', experience:'role',
  currently:'current', now:'current', today:'current', sekarang:'current',
  university:'education', college:'education', degree:'education', study:'education', studied:'education', graduate:'education', graduated:'education', kuliah:'education', school:'education',
  touch:'contact',connect:'contact',message:'contact',email:'contact', reach:'contact', phone:'contact', hire:'contact', kontak:'contact', whatsapp:'contact',
  project:'projects', apps:'projects', app:'projects', systems:'projects', system:'projects', built:'projects', build:'projects', builds:'projects', proyek:'projects',
  machines:'machine', monitor:'monitoring', designer:'design', graphic:'design', intern:'internship', freelancer:'freelance', siapa:'who',pendidikan:'education',terbaru:'latest',mesin:'machine',teknologi:'skills',tinggal:'location',lokasi:'location',pemantauan:'monitoring',magang:'internship'};
const NORM = [[/c#/g,' csharp '],[/asp\.net/g,' aspnet '],[/\.net/g,' dotnet '],[/next\.?js/g,' nextjs '],[/node\.?js/g,' nodejs '],[/react\.?js/g,' react '],[/sql server/g,' sqlserver '],[/e-commerce/g,' ecommerce '],[/real-time/g,' realtime ']];
function tokens(str,expand=false){
  let s = ' ' + str.toLowerCase() + ' ';
  for (const [re, r] of NORM) s = s.replace(re, r);
  const out = [];
  for (let w of s.split(/[^a-z0-9]+/)) {
    if (!w || STOP.has(w)) continue;
    if (w.length > 4 && w.endsWith('s') && !w.endsWith('ss') && !w.endsWith('us')) w = w.slice(0, -1);
    out.push(w); if (expand && Object.hasOwn(SYN,w)) out.push(...tokens(SYN[w]));
  }
  return out;
}
const DOCS = KB.map(d => { const t = tokens(d.kw + ' ' + d.kw + ' ' + d.src + ' ' + d.a); const tf = Object.create(null); t.forEach(w => tf[w] = (tf[w] || 0) + 1); return {d, tf, len:t.length}; });
const AVG = DOCS.reduce((a, x) => a + x.len, 0) / DOCS.length;
const DF = Object.create(null); DOCS.forEach(x => Object.keys(x.tf).forEach(w => DF[w] = (DF[w] || 0) + 1));
function search(q){
  const qt = [...new Set(tokens(q,true))];
  const has = (...terms) => terms.some(term=>qt.includes(term));
  const broad = !has('frontend','backend','sqlserver','nextjs','dotnet','aspnet','react','typescript','python','docker','csharp','ai','rag','taze','astra','monitoring','machine','hris','skill','project','asset','education','kanban','analyst','freelance','internship','design','assistant','education','university','contact','graphic','graduated','manufacturing','previous','oee','data');
  const k1 = 1.4, b = .7, N = DOCS.length;
  return DOCS.map(x => {
    let s = 0;
    for (const w of qt) { const f = x.tf[w]; if (!f) continue; const idf = Math.log(1 + (N - DF[w] + .5) / (DF[w] + .5)); s += idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * x.len / AVG)); }
    const href = x.d.href;
    if (broad && has('experience','career','pengalaman','karier') && href==='#experience')s+=18;
    else if (broad && (has('role','current','indofood','employer') || /what (does|do) (he|you|jasson) do/i.test(q)) && href==='#role-mis')s+=9;
    if (!has('role','indofood','taze','school','education','project') && has('location','based','city','jakarta','tinggal') && x.d.kw.includes('where location'))s+=6;
    if (has('project') && !has('taze','ai','rag','hris','latest','newest','tracker','kanban','earlier','student','machine','monitoring','shop','keteng','gravure','asset','qr','spare','commerce','store','past','design','ink','board') && href==='#work')s+=7;
    if (has('skill','backend','frontend','dotnet','typescript','python','csharp','sqlserver','docker','aspnet','react') && !has('ai','manufacturing','factory','taze','rag') && href==='#skills' && x.d.kw.includes('backend'))s+=6;
    if (has('education','gpa','ipk') && !has('student','earlier','project') && href==='#role-binus')s+=6;
    if (has('ai','rag','knowledge') && !has('assistant','bot','yourself','stack','skill') && href==='#sys-p-rag')s+=10;
    if (has('assistant','bot','yourself') && href==='#ask')s+=9;
    if (has('previous','analyst','purwakarta','sebelumnya','former') && href==='#role-analyst')s+=12;
    if (has('earlier','student','prototype','figma','laravel','thesis','skripsi') && href==='#earlier')s+=16;
    if (has('resume','cv','vitae') && href==='#experience')s+=15;
    if (has('contact') && href==='#contact')s+=9;
    return {d:x.d, s};
  }).sort((a, z) => z.s - a.s);
}
function respond(q){
  const shortcuts=[
    [/iiot|industrial iot|machine monitoring|line stop|pemantauan mesin/i,'#sys-p-mon','Machine monitoring','Jasson connected production lines to a monitoring system. A .NET API supplies a Next.js dashboard with machine status, speed history and alerts.'],
    [/digital transformation|transformasi digital|digitalisasi|smart manufacturing/i,'#work','Selected work','At Indofood CBP, Jasson develops internal manufacturing software. His projects include real-time machine monitoring, AI search and mobile asset inspections.'],
    [/\b(oee|waste)\b|data analyst|analis data/i,'#role-analyst','Manufacturing analytics','As a manufacturing data analyst at the Purwakarta plant, Jasson reported overall equipment effectiveness, downtime, waste and output. He investigated performance gaps with production and engineering teams.'],
    [/\brag\b|\bsop\b|retrieval|knowledge platform/i,'#sys-p-rag','AI knowledge platform','Jasson used retrieval-augmented generation to ground answers in operating procedures. Operators can open the supporting passage to check the response.'],
    [/suku cadang|spare part|inspection|\bqr\b/i,'#sys-p-asset','Engineering asset care','Engineers can scan a QR label to check part life and track an inspection finding through resolution.']
  ];
  const result=shortcuts.find(([p])=>p.test(q));
  if(result){const [,href,src,text]=result;return {text,res:[{d:{href,src}}]}}

  const res = search(/^\s*(who is )?jasson( laurent)?[?.! ]*$/i.test(q)?'profile overview':q);
  if (/^\s*(hi|hello|hey|halo|hai)\b/i.test(q) && (!res[0] || res[0].s < 1.2)) return {text:'Hi! Ask me about Jasson’s current role, the systems he has built, his stack or how to reach him.', res:[]};
  if (!res[0] || res[0].s < 1.0) return {text:'I couldn’t find that in this portfolio. Try a project name, his current role or a technology.', res:[]};
  const seen = new Set();
  const cited = res.filter(r => r.s >= res[0].s * .84).filter(r => !seen.has(r.d.href) && seen.add(r.d.href)).slice(0, 3);
  return {text:res[0].d.a, res:cited};
}
