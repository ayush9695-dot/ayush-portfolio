
const menu=document.getElementById('menu'),links=document.getElementById('links');
menu.addEventListener('click',()=>links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit',e=>{
e.preventDefault();
if(!e.currentTarget.reportValidity())return;
const d=new FormData(e.currentTarget);
const subject=encodeURIComponent('Portfolio enquiry: '+d.get('purpose'));
const body=encodeURIComponent('Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\nPhone: '+(d.get('phone')||'Not provided')+'\nPurpose: '+d.get('purpose')+'\n\nMessage:\n'+d.get('message'));
document.getElementById('formnote').textContent='Opening your email app… If it does not open, email me at mishra639062ayush@gmail.com.';
location.href='mailto:mishra639062ayush@gmail.com?subject='+subject+'&body='+body;
});

// Automatically load public GitHub projects
(async function loadGithubProjects(){
const container=document.getElementById('githubProjects');
const note=document.getElementById('projectsNote');
if(!container)return;
const username='ayush9695-dot';
const safe=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
try{
const response=await fetch('https://api.github.com/users/'+username+'/repos?type=owner&sort=updated&per_page=100',{headers:{'Accept':'application/vnd.github+json'}});
if(!response.ok)throw new Error('GitHub could not load projects. Please try again later.');
const repos=await response.json();
const projects=repos.filter(r=>!r.fork&&!r.archived).sort((a,b)=>new Date(b.pushed_at||b.updated_at)-new Date(a.pushed_at||a.updated_at));
if(!projects.length){
container.innerHTML='<p>No public projects yet.</p>';
return;
}
container.innerHTML=projects.map((r,i)=>{
const demo=r.homepage&&/^https?:\/\//i.test(r.homepage.trim())?'<a class="project-link" href="'+safe(r.homepage.trim())+'" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>':'';
return '<article class="project-card"><div class="project-card-top"><span class="project-index">'+String(i+1).padStart(2,'0')+'</span><span class="project-mark">✳</span></div><h3>'+safe(r.name.replace(/[-_]/g,' '))+'</h3><p class="project-description">'+safe(r.description||'A project by Ayush Mishra. Visit the repository to explore the source code.')+'</p><div class="project-tags"><span>'+safe(r.language||'Open source')+'</span>'+(r.stargazers_count?'<span>★ '+r.stargazers_count+'</span>':'')+'</div><div class="project-actions"><a class="project-link" href="'+safe(r.html_url)+'" target="_blank" rel="noopener noreferrer">GitHub ↗</a>'+demo+'</div></article>';
}).join('');
if(note)note.textContent='Showing '+projects.length+' public GitHub projects. Updated automatically.';
}catch(error){
container.innerHTML='<p>Projects could not load. <a href="https://github.com/'+username+'?tab=repositories">View GitHub repositories ↗</a></p>';
if(note)note.textContent=error.message;
}
})();
