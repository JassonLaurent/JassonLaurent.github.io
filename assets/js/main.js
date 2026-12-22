'use strict';
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const plus = '<span class="plus">'+icon('plus')+'</span>';
const menu = $('.menu'), bar = $('#bar');
function openMenu(v){
  menu.setAttribute('aria-expanded',v);
  menu.setAttribute('aria-label',v?'Close navigation':'Open navigation');
  bar.classList.toggle('open',v);
}
menu.onclick=()=>{
  openMenu(!bar.classList.contains('open'));
  if(bar.classList.contains('open'))$('#links a').focus({preventScroll:true});
};
bar.addEventListener('focusout',e=>{if(!bar.contains(e.relatedTarget)&&e.relatedTarget)openMenu(false)});
document.addEventListener('click',e=>{if(!menu.contains(e.target))openMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){openMenu(false);menu.focus()}});
window.addEventListener('resize',()=>{if(window.innerWidth>890)openMenu(false)});
const sections = $$('main>section'), links = $$('#links a');
let active='';
function locate(){
  bar.classList.toggle('docked',scrollY>30);
  const id=sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.37).at(-1)?.id||'home';
  bar.style.setProperty('--progress',(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100)+'%');
  if(active===id)return;
  active=id;
  links.forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
locate();addEventListener('scroll',locate,{passive:true});
const stamp = new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Asia/Jakarta'});
function clock(){$('#clock').textContent=stamp.format(new Date())+' WIB'}
clock();setInterval(clock,1000);

const featured = {
  'p-mon': {title:'Real-time Machine Monitoring', tag:'Industrial IoT',desc:'Live machine status, downtime detection and process alerts for production teams.'},
  'p-rag': {title:'AI Knowledge Platform', tag:'Applied AI / RAG',desc:'A search tool that answers operational questions and links back to the source documents.'},
  'p-asset': {title:'Engineering Asset Care', tag:'Maintenance',desc:'Scan a spare part’s QR label to check service life and track inspection findings through resolution.'}
};
const actions = {'p-mon':'Simulate a line stop','p-rag':'Verify a sample answer','p-asset':'Try an inspection'};
const projectOrder = ['p-mon','p-rag','p-asset','p-gravure','p-kanban','p-hris','p-shop','p-keteng'];
const detail = {
  'p-kanban': ['The IT team kept project lists in spreadsheets. People needed a shared view of progress and a way to see their own priorities.', 'I built a board where teammates can drag tasks between stages. Each person sees overdue work first in their own view. Roles control access, and spreadsheet import and export keep existing lists usable.'],
  'p-asset': ['Engineering teams need to follow the service life of a spare part and see which inspection findings still need attention.', 'I built a mobile interface that connects QR codes to spare-part records. Engineers can check part lifetime and follow each inspection finding from the initial report through resolution.'],
  'p-gravure': ['The team relied on legacy applications to manage printing inks and gravure cylinders.', 'I reorganized the applications into a modular platform. Structured reports help teams review records consistently, and an audit trail lets them trace changes.'],
  'p-hris': ['Sales, production, warehouse and HR teams needed to use a shared application while retaining different levels of access.', 'I brought the four workflows into one internal web application. Role-based permissions control which parts of the system each team can use.'],
  'p-shop': ['Online customers need to place orders and pay for delivery. The team fulfilling those orders also needs to track stock.', 'I built the storefront with payment and shipping integrations, voucher support and an administration dashboard for orders and inventory.'],
  'p-keteng': ['Visitors browsing the product on a phone needed a quick way to find a nearby retailer.', 'I designed a mobile-first landing page with a location-based store finder and added a simple analytics dashboard for the team.']
};
function renderProjects(){
  $('#features').innerHTML=Object.entries(featured).map(([id,p])=>`
    <button class="feature" data-project="${id}" aria-label="View ${esc(p.title)}">
      <span class="cover">${COVERS[id]}</span>
      <span class="meta mono">Indofood CBP <i></i> ${esc(p.tag)}</span>
      <span class="feature-title">${esc(p.title)}${plus}</span>
      <span class="feature-desc">${esc(p.desc)}</span><span class="preview-action">${icon(id==="p-mon"?"play":"doc")}${actions[id]}</span>
    </button>`).join('');
  $('#others').innerHTML=projectOrder.slice(3).map(id=>{
    const p=projById[id];
    return `<button class="project-row" data-project="${id}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[p.icon]}</svg><span>${esc(p.title)}</span><span class="org">${esc(p.org)}</span>${plus}</button>`;
  }).join('');
  $('#earlier').innerHTML=EARLIER.map(([name,kind,description])=>`<div><span class="mono">${esc(kind)}</span><h3>${esc(name)}</h3><p>${esc(description)}</p></div>`).join('');
}
function filterProjects(v){
  $$('[data-org]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.org===v)));
  const sets={Industrial:['p-mon'],AI:['p-rag'],Ops:['p-asset','p-kanban','p-gravure','p-hris'],Web:['p-shop','p-keteng','p-hris']};
  $$('.feature,.project-row').forEach(b=>b.hidden=v!=='All'&&!sets[v]?.includes(b.dataset.project));
  $('#features').hidden=!$('.feature:not([hidden])');
  $('#others').hidden=!$('.project-row:not([hidden])');
  $('#archive').hidden=v!=='All';
  $('#privacy').hidden=$('#features').hidden;
}
const show = id => {
  const d=$(id);
  if(!d.open)d.showModal();
  d.scrollTop=0;
};
const labels={
  'p-mon':['SQL Server','.NET','Next.js'],
  'p-rag':['Blazor','.NET','RAG','Training'],
  'p-kanban':['Kanban','Task management','Role-based access'],
  'p-gravure':['Legacy modernization','Audit trail'],
  'p-asset':['QR codes','Asset care','Mobile web'],
  'p-hris':['Manufacturing','HRIS','Access control'],
  'p-shop':['E-commerce','Payments','Logistics'],
  'p-keteng':['Store locator','Mobile web','Analytics']
};
const scenarios = {
  'p-mon':['How can a supervisor investigate a stop?', 'I connected production lines to a monitoring database. A .NET API feeds a Next.js dashboard so supervisors can see when a line stopped and check its speed history during the same shift.'],
  'p-asset':['What needs attention on this machine?', 'I built a mobile web app that connects a QR label to a spare-part record. Engineers can check service life and follow each inspection finding from the initial report through resolution.'],
  'p-rag':['Can an operator check the source?', 'I built a search and training platform that retrieves relevant passages before generating an answer. Operators can open the original procedure to verify it. The same platform hosts training modules and online assessments.']
};
const paths={
  'p-mon':[
    ['Machines','Machines expose measurements such as line speed. The dashboard needs the measured speed as well as the target to show what actually happened.'],
    ['Data collection','A collection layer gathers readings from production equipment and feeds the monitoring system.'],
    ['SQL Server','Timestamped readings preserve the speed trend before a stop. A single current value would lose that context.'],
    ['.NET API','The service reads plant data for the dashboard. It separates the web application from the equipment interface.'],
    ['Next.js','The dashboard places the current state beside speed history and alerts. Try stopping the simulated line to see how they change together.']],
  'p-rag':[
    ['Question','An operator asks about a procedure in plain language. The sample questions use fictional training documents.'],
    ['Retrieval','The system finds passages in the operating documents that are relevant to the question.'],
    ['Answer','The platform generates an answer using the retrieved text. The public demo uses prepared examples.'],
    ['Source check','An operator can open the supporting passage and check the original wording before acting.']],
  'p-asset':[
    ['QR label','A scan opens the record for the specific part so the engineer can identify the correct component.'],
    ['Part life','The example displays hours used against planned service life. An inspection may still be necessary before that limit.'],
    ['Finding','The engineer records the issue against the part, keeping the observation together with its status.'],
    ['Resolution','The team can review which findings are still open and which have been resolved.']]
};
function pathway(id){
  const steps=paths[id];
  return `<section class="pathway"><h3>${id==='p-mon'?'System architecture':'How it works'}</h3><div class="steps">${steps.map(([s],i)=>`<button data-step="${i}" aria-pressed="${!i}">${esc(s)}</button>`).join('')}</div><p id="stepNote" aria-live="polite">${esc(steps[0][1])}</p></section>`;
}
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-step]');if(!button)return;
  $$('.steps button').forEach(n=>n.setAttribute('aria-pressed',String(n===button)));
  $('#stepNote').textContent=paths[routeKey()||'p-mon'][+button.dataset.step][1];
});
function assetDemo(){
  const d=$('#demo');
  d.innerHTML=`<span class="mono">Inspection · Sample record</span><h3>Conveyor 4 · Roller bearing</h3><div id="meter"><span></span></div><p>740 of 1,000 planned hours used</p><section class="finding" aria-live="polite"></section><div class="examples"><button id="inspect" class="mini"></button><button class="mini" id="again">Reset</button></div>`;
  let step=0;
  const steps=[['Inspection due','An inspector notices a vibration at the roller bearing.','Log finding'],['Open finding','The vibration is logged against this part. A technician can now review it.','Start review'],['In review','The technician has checked the bearing and recorded the follow-up.','Mark resolved'],['Resolved','The finding is closed. The hours tracked on the part remain unchanged.','Start again']];
  function draw(){const [title,s,btn]=steps[step];$('.finding',d).innerHTML='<strong>'+title+'</strong><p>'+s+'</p>';$('#inspect').textContent=btn}
  $('#inspect').onclick=()=>{step=(step+1)%steps.length;draw()};$('#again').onclick=()=>{step=0;draw()};draw();
}
let cleanupDemo=()=>{};
const caseDialog=$('#case');
const route=key=>'#sys-'+key;
const routeKey=()=>projectOrder.find(k=>route(k)===location.hash);
function openProject(id,historyMode='push'){
  if(!projectOrder.includes(id))return;
  cleanupDemo();cleanupDemo=()=>{};
  const p=projById[id];
  const demo=!!scenarios[id], shot=SHOTS[id];
  const [problem,solution]=scenarios[id]||detail[id];
  const next=projectOrder[(projectOrder.indexOf(id)+1)%projectOrder.length];
  if(historyMode==='push' && location.hash!==route(id)){
    const context={study:true,from:history.state?.study?history.state.from:location.hash};
    try{
      if(caseDialog.open)history.replaceState(context,'',route(id));
      else history.pushState(context,'',route(id));
    }catch{}
  }
  caseDialog.classList.toggle('wide',demo||!!shot);
  $('#case-type').textContent=p.org;
  $('#case-body').innerHTML=`
    <h2 id="case-title">${esc(featured[id]?.title||p.title)}<span>.</span></h2>
    <div class="case-layout">
      <div class="case-story">
        ${demo?'<h3>'+esc(problem)+'</h3>':'<p class="case-brief">'+esc(problem)+'</p><h3>What I built</h3>'}
        <p>${esc(solution)}</p>
        <div class="topics">${labels[id].map(label=>'<span>'+esc(label)+'</span>').join('')}</div>
      </div>
      ${demo?'<div id="demo"></div>':shot?'<figure class="case-shot">'+shot+'<figcaption class="mono">Recreated screen · sample data</figcaption></figure>':''}
    </div>
    ${demo?pathway(id):''}<div class="case-end"><span>${p.internal?'Internal project':'Client project'}</span><button class="next-case" data-project="${next}">Next project</button></div>`;
  if(id==='p-mon')monitorDemo();
  if(id==='p-rag')knowledgeDemo();
  if(id==='p-asset')assetDemo();
  show('#case');
  caseDialog.querySelector('.close').focus({preventScroll:true});
}
function dismissCase(back=true){
  cleanupDemo();cleanupDemo=()=>{};
  if(caseDialog.open)caseDialog.close();
  if(!routeKey())return;
  if(back&&history.state?.study){history.back();return}
  try{history.replaceState(null,'',history.state?.from || '#work')}catch{}
}
caseDialog.addEventListener('cancel',e=>{e.preventDefault();dismissCase()});
window.addEventListener('popstate',()=>{
  if(routeKey())openProject(routeKey(),'restore');
  else if(caseDialog.open){cleanupDemo();caseDialog.close()}
});
function monitorDemo(){
  const root=$('#demo');
  root.innerHTML=`<div class="demo-head"><span class="mono">Line speed · Simulation</span><button id="freeze" aria-label="Pause simulation" title="Pause simulation">${icon('pause')}</button></div>
    <div class="readout"><b><span id="speed"></span> <small>m/min</small></b><span id="condition"></span></div>
    <svg id="plot" viewBox="0 0 420 142" role="img" aria-label="Simulated speed in meters per minute over the last 60 seconds">
      <defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="#ff6928" stop-opacity=".42"/><stop offset="1" stop-color="#ff6928" stop-opacity=".01"/></linearGradient></defs>
      <path d="M0 13H420M0 54H420M0 95H420M0 136H420" stroke="#ffffff30" stroke-dasharray="3 5" stroke-width="1"/>
      <path id="area" stroke="none" fill="url(#fill)"/><path id="curve" stroke="var(--orange)" stroke-width="2.7"/><circle cx="417" id="reading" r="4.3" fill="#ff9556" stroke="#ffc198"/>
    </svg>
    <div class="times"><span>−60 s</span><span>−30 s</span><span>Now</span></div>
    <div class="line-buttons"><button class="mini" id="change-line">Simulate stop</button><button class="mini" id="reset-demo">Reset</button></div>
    <div id="event" role="status">The line is running. Simulate a stop to see the alert.</div>`;
  const wave=n=>Math.round(129+4*Math.sin(n*.69)+5*Math.sin(n*.35)+2.7*Math.cos(n*2.1));
  let data,tick=60,running=true,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,stoppedAt=0;
  function graph(){
    const path=data.map((v,i)=>(i?'L':'M')+(i*6.95).toFixed(2)+' '+(136-v*.83).toFixed(2)).join(' ');
    $('#area').setAttribute('d',path+'L417 136H0Z');
    $('#curve').setAttribute('d',path);
    $('#speed').textContent=data.at(-1);
    $('#reading').setAttribute('cy',136-data.at(-1)*.83);
    $('#condition').textContent=running?'Running':'Stopped';
    $('#condition').classList.toggle('stopped',!running);
  }
  function step(){tick++;data.shift();data.push(running?wave(tick):0);graph()}
  function reset(){
    tick=60;running=true;data=Array.from({length:61},(_,i)=>wave(i));
    $('#change-line').textContent='Simulate stop';
    $('#event').textContent='The line is running. Simulate a stop to see the alert.';graph()
  }
  function freeze(){
    const b=$('#freeze');
    b.title=paused?'Play simulation':'Pause simulation';
    b.setAttribute('aria-label',b.title);
    b.innerHTML=icon(paused?'play':'pause');
  }
  $('#change-line').onclick=()=>{
    running=!running;
    if(!running)stoppedAt=tick+1;
    step();
    $('#change-line').textContent=running?'Simulate stop':'Resume line';
    $('#event').textContent=running?'Line restarted. Recorded downtime was '+(tick-stoppedAt)+' s in this simulation.':'Downtime detected at 0 m/min. A supervisor would receive an alert.';
  };
  $('#freeze').onclick=()=>{paused=!paused;freeze()};
  $('#reset-demo').onclick=reset;
  reset();freeze();
  const timer=setInterval(()=>{if(!paused&&!document.hidden&&caseDialog.open)step()},1000);
  cleanupDemo=()=>clearInterval(timer);
}
function knowledgeDemo(){
  const topics=[
    ['Shift handover','What belongs in a shift handover?', 'Record the line status, unresolved issues and the person responsible for each follow-up.', 'Shift handover guide', '§ 2.1', 'At the end of each shift, list the current line status. For each open issue, name the person who will follow up.'],
    ['Training','Where can I see my assessment results?', 'Open Training History and select the completed module to see your result.', 'Training guide','§ 4.2','Training History lists completed modules. Select a module to view the result of your assessment.'],
    ['Inspections','How do I check an inspection finding?', 'Open the inspection log and select a finding to see its status and assigned engineer.', 'Inspection log guide','§ 3.1','Select a finding in the inspection log to display its current status and the engineer assigned to it.']
  ];
  $('#demo').innerHTML=`<span class="mono">Sample Q&amp;A · Fictional documents</span><div class="examples">${topics.map((q,i)=>`<button class="mini" data-question="${i}">${esc(q[0])}</button>`).join('')}</div><div id="passage" aria-live="polite"></div>`;
  function select(i){
    const q=topics[i];
    $$('[data-question]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    $('#passage').innerHTML=`<strong>${esc(q[1])}</strong><p>${esc(q[2])}</p><details><summary>View source · ${esc(q[4])}</summary><blockquote><b>${esc(q[3])}</b>“${esc(q[5])}”</blockquote></details>`;
  }
  $$('[data-question]').forEach((b,j)=>b.onclick=()=>select(j));select(0);
}
function renderExperience(){
  $('#roles').innerHTML=ROLES.map(r=>`
    ${r.id==='binus'?'<h3 class="education">Education</h3>':''}<details id="role-${r.id}" class="role" ${r.id==='mis'?'open':''}>
      <summary><span class="date">${esc(r.when)}</span>
        <span class="job">${r.id==='mis'?'<span class="promoted mono">Promoted to head office</span>':''}<b>${esc(r.title)}</b><small>${esc(r.org)}</small></span>
        ${plus}</summary>
      <div class="role-details"><p>${esc(r.desc)}</p><ul>${r.points.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
      ${r.out?`<p>${esc(r.out)}</p>`:''}
      ${r.projects.length?`<div class="related">${r.projects.slice(0,3).map(id=>id==='earlier'?'<button data-jump="#earlier" class="item-link">View earlier work</button>':`<button data-project="${id}" class="item-link">${esc(projById[id].title)}</button>`).join('')}</div>`:''}</div>
    </details>`).join('');
}
$('#copyEmail').onclick=async function(){
  const email=$('#contact a[href^="mailto"]').href.slice(7);
  try{await navigator.clipboard.writeText(email);this.textContent='Email copied';setTimeout(()=>this.textContent='Copy email address',2500)}
  catch{this.textContent=email;const range=document.createRange();range.selectNodeContents(this);window.getSelection().removeAllRanges();window.getSelection().addRange(range)}
};
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!$('dialog[open]')&&!/INPUT|TEXTAREA/.test(e.target.tagName)){
    e.preventDefault();$('.searchBtn').click()
  }
});
function jump(href){
  if(href.startsWith('#sys-'))return openProject(href.slice(5));
  if(href==='#top')href='#home';
  if(href==='#work')filterProjects('All');
  if(href==='#earlier'){filterProjects('All');$('#archive').open=true;href='#archive'}
  if(href==='#ask'){$('.how').open=true;return show('#ask')}
  const dest=$(href);
  if(!dest)return;
  if(dest.tagName==='DETAILS')dest.open=true;
  if(location.hash!==href){try{history.pushState(null,'',href)}catch{}}
  dest.scrollIntoView({block:'start'});
  const target=dest.matches('details')?dest.querySelector('summary'):dest;
  if(target===dest)target.setAttribute('tabindex','-1');
  target.focus({preventScroll:true});
}
const examples=['How does machine monitoring work?', 'What does Jasson do at Indofood?', 'What is his tech stack?', 'How does the AI platform work?', 'What’s his latest project?', 'How can I contact him?'];
$('#suggestions').innerHTML=examples.map(s=>`<button class="mini">${esc(s)}</button>`).join('');
function ask(q){
  if(!q.trim())return $('#askInput').focus();
  const out=respond(q.trim());
  $('#answer').innerHTML='<p>'+esc(out.text)+'</p>'+out.res.map(m=>`<button class="source" data-jump="${m.d.href}">${esc(m.d.src)}</button>`).join('');
  $('#ask').scrollTop=0;
}
$('#askForm').onsubmit=e=>{e.preventDefault();ask($('#askInput').value)};
$('#suggestions').onclick=e=>{let b=e.target.closest('button');if(b){$('#askInput').value=b.textContent;ask(b.textContent)}};
$('#askInput').oninput=e=>{if(!e.currentTarget.value.trim())$('#answer').replaceChildren()};
document.querySelectorAll('dialog').forEach(d=>{
  const close=()=>{if(d===caseDialog)dismissCase();else d.close()};
  d.querySelector('.close').onclick=close;
  d.addEventListener('click',e=>{if(e.target===d)close()});
});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const {org,jump:dest,project}=b.dataset;
  if(b.hasAttribute('data-ask')){show('#ask');$('#askInput').focus({preventScroll:true});return}
  if(org){filterProjects(org);return}
  if(project){openProject(project);return}
  if(dest){
    if(b.closest('dialog')===caseDialog)dismissCase(false);
    else if(dest!=='#ask')b.closest('dialog')?.close();
    jump(dest);return;
  }
});
renderProjects();renderExperience();
if(routeKey()){document.getElementById('work').scrollIntoView({behavior:'instant'});openProject(routeKey(),'restore')}
else if(/^#role-[a-z]+$/.test(location.hash))jump(location.hash);
locate();
