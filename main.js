(function(){

const S=(s)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const row=(t,p,c)=>`<div class="row"><span class="t">${t}</span>${p?`<span class="pill ${c||''}">${p}</span>`:''}</div>`;
const head=(a,b)=>`<div class="row h"><span class="t">${a}</span><span>${b}</span></div>`;
const tabs=(list,on)=>list.map(t=>`<span class="${t===on?'on':''}">${t}</span>`).join('');

/* hero role views */
const R={
 emp:{name:'Compliance portal',role:'Signed in as Employee',bell:false,tabs:['Home','Policies','Employee compliance','Project guidance','Marketing review'],on:'Home',
  v:`<div class="tiles"><div class="tile big"><b>29 days</b><small>Q1 certification due</small></div><div class="tile"><b>1</b><small>Request in review</small></div><div class="tile"><b>4.0</b><small>CE hours this year</small></div></div>
  <div class="rows">${row('Trade request: XMPL, buy 50','Approved','ok')+row('Outside business activity: nonprofit board','More info needed','warn')+row('Marketing: Example Fund I webinar deck','In review','warn')}</div>
  <div class="who">Sample Employee 0142. Only your own records are shown.</div>`},
 cmp:{name:'Compliance portal',role:'Signed in as Compliance',bell:true,tabs:['Home','Policies','Regulatory changes','Employee compliance','Certifications','Marketing review','Filings','Annual reviews','Complaints','Books and records'],on:'Employee compliance',
  v:`<div class="tiles"><div class="tile"><b>31</b><small>Certs outstanding</small></div><div class="tile"><b>6</b><small>Requests pending</small></div><div class="tile"><b>3</b><small>Ads due today</small></div></div>
  <div class="rows">${head('Alerts waiting on Compliance','Type')+row('Marketing: Example Fund I one pager','Rush','flag')+row('Resubmitted OBA disclosure, Employee 0218','Request','warn')+row('Late certification, Employee 0077','COE','flag')+row('Filing section answered by Operations','Filing','ok')}</div>`},
 hr:{name:'Compliance portal',role:'Signed in as HR',bell:false,tabs:['HR'],on:'HR',
  v:`<div class="search">Add a new employee &nbsp;·&nbsp; Remove an employee</div>
  <div class="rows">${head('My submissions','Status')+row('New hire: Employee 0301, start Jan 6','Applied','ok')+row('New hire: Employee 0302, registered','More info needed','warn')+row('Departure: Employee 0119, last day Dec 31','Received','warn')}</div>`},
 lgl:{name:'Legal portal',role:'Signed in as Legal',bell:false,tabs:['Documents','Entities','Review tables','Playbook review','Compare','Draft','Settings'],on:'Documents',
  v:`<div class="search">Ask: Which vendor contracts auto renew in Q1?</div>
  <div class="ans">Two vendor contracts renew automatically in Q1 unless notice is given 60 days before.<small>Sources: Vendor A services agreement, Section 14.2. Vendor C license agreement, Section 10.1</small></div>
  <div class="rows">${head('Coming up in 120 days','Date')+row('Vendor A notice deadline','Feb 1','warn')+row('Sample Holdings LLC incumbency certificate','Mar 15','warn')}</div>`}
};
const setRole=r=>{const x=R[r];document.getElementById('pname').textContent=x.name;document.getElementById('prole').textContent=x.role;
 document.getElementById('bell').hidden=!x.bell;document.getElementById('ptabs').innerHTML=tabs(x.tabs,x.on);document.getElementById('roleview').innerHTML=x.v;
 document.querySelectorAll('.roles button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.role===r))};



if(document.getElementById('roleview')){document.querySelectorAll('.roles button').forEach(b=>b.addEventListener('click',()=>setRole(b.dataset.role)));setRole('emp');}
if(document.getElementById('inq')){
document.getElementById('inq').addEventListener('submit',e=>{e.preventDefault();
 const v=id=>document.getElementById(id).value.trim();
 const body=`Name: ${v('f-name')}\nTitle: ${v('f-title')}\nFirm: ${v('f-firm')}\nFirm type: ${v('f-type')}\nEmail: ${v('f-email')}\n\n${v('f-msg')}`;
 const href='mailto:hello@greenpointcompliance.com?subject='+encodeURIComponent('Compliance Portal demo request: '+v('f-firm'))+'&body='+encodeURIComponent(body);
 const o=document.getElementById('out');o.hidden=false;
 o.innerHTML=`Your inquiry is ready. <a href="${S(href)}">Open it in your email app</a>, or send these details to <b>hello@greenpointcompliance.com</b>.`});
}
})();
