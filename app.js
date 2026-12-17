const profile={email:"muhammadzulqarnain1559@gmail.com",socials:[["GitHub","@Mzaq1559","https://github.com/Mzaq1559"],["LinkedIn","Professional profile","https://www.linkedin.com/in/muhammad-zulqarnain-abdullah/"],["LeetCode","Problem solving","https://leetcode.com/u/Mzaq1559/"],["Kaggle","Data & notebooks","https://www.kaggle.com/mzaq1559"],["Hugging Face","Models & spaces","https://huggingface.co/mzaq1559"]]};
const projects=[
["01","MediBook AI","AGENTIC AI · HEALTHCARE WORKFLOWS","A virtual clinic receptionist combining conversational tool use, medical knowledge retrieval, and real clinic workflows. Emergency checks run before the agent, and every write action follows a backend-enforced propose → confirm → execute flow.","Three independently runnable implementations trace the evolution from deterministic flows to RAG and agentic RAG.",["React 18","FastAPI","Groq tool calling","ChromaDB","PostgreSQL"],"https://github.com/Mzaq1559/MEDIBOOK_AI","medibook",true],
["02","Maritime Sentinel AI","AGENTIC SYSTEMS · AWS","A rule-constrained maritime decision-support prototype that produces sourced, timestamped marine-condition briefings for a coordinate, explains triggered screening criteria, and refuses requests outside its scope.","Four allowlisted tools, deterministic hazard screening, and provenance-aware output validation. AWS AgentCore deployment remains pending.",["Python","FastAPI","Amazon Bedrock","AgentCore","Open-Meteo"],"https://github.com/Mzaq1559/maritime-sentinel-ai","maritime"],
["03","TrafficVision AI","COMPUTER VISION · VIDEO ANALYTICS","A video-analysis prototype that detects vehicles, associates detections across frames, maintains per-track trajectories, estimates image-plane direction and displacement-based speed, and produces traffic summaries.","Ultralytics YOLO with ByteTrack through Supervision. Speed is an estimate; physical interpretation requires calibration and is not perspective-corrected.",["Python","YOLO","ByteTrack","OpenCV","Streamlit"],"https://github.com/Mzaq1559/trafficvision-ai","traffic"],
["04","RippleNet AI","CLIMATE TECH · MULTI-AGENT SYSTEMS","A flood-relief coordination prototype for assistance requests, camp operations, volunteers, and request status. Five narrowly scoped AI agents provide advisory analysis while deterministic triage and human operators retain control.","Combines weather evidence, road-network distance estimates, inventory matching, and persisted analysis. AI suggestions do not dispatch resources or reserve stock.",["Next.js 16","React 19","TypeScript","PostgreSQL","Groq"],"https://github.com/Mzaq1559/RIPPLENET","ripple","https://ripplenet.vercel.app"],
["05","Makmal Poket","EDTECH · MOBILE SENSORS","A pocket physics laboratory that turns an Android phone into an instrument for hands-on experiments, then connects practice to syllabus topics so students and teachers can identify gaps.","Collaborative project. Its README describes bilingual Bahasa Melayu and English learning, smartphone sensor experiments, and syllabus-tracked practice.",["React 18","TypeScript","Vite","MediaPipe","PWA"],"https://github.com/yapwenmin/Makmal-Poket","makmal","https://makmal-poket.vercel.app"],
["06","Job Application MCP","DEVELOPER TOOLS · MCP","A remote Model Context Protocol server that turns an AI assistant into a structured job-application workspace for profile, resume, job analysis, application tracking, and interview history.","The v1.0.0 README documents 21 tools, Streamable HTTP, OAuth 2.1, Auth0, Docker, and Azure Container Apps deployment. Commercial-use restrictions apply.",["Python 3.12","MCP","Starlette","SQLAlchemy","Auth0"],"https://github.com/Mzaq1559/job-application-mcp","mcp"]
];
const art={
medibook:'<div class="visual medibook"><div class="flow-window"><div class="window-top">● ● ● <span>CLINIC / ASSISTANT FLOW</span></div><div class="flow-node emergency">01 <b>Emergency check</b></div><div class="flow-line"></div><div class="flow-node">02 <b>Agent reasoning</b><small>tool selection · grounded retrieval</small></div><div class="flow-branches"><span>Doctor lookup</span><span>RAG knowledge</span><span>Availability</span></div><div class="flow-line"></div><div class="flow-node confirm">03 <b>Propose → Confirm → Execute</b></div></div><label>BACKEND-ENFORCED WORKFLOW</label></div>',
maritime:'<div class="visual maritime"><div class="sea-grid"></div><div class="radar-ring"></div><div class="radar-ring inner"></div><div class="radar-cross"></div><i class="radar-point one"></i><i class="radar-point two"></i><div class="radar-readout">MARINE BRIEF / 01<strong>LAT 24.86° N</strong><strong>LON 67.01° E</strong><small>SCREENING · NOT NAVIGATION</small></div><label>SOURCED CONDITIONS / DETERMINISTIC SCREENING</label></div>',
traffic:'<div class="visual traffic"><div class="road"><div class="lane"></div><i class="car c1"></i><i class="car c2"></i><i class="car c3"></i><span class="tag t1">ID 04</span><span class="tag t2">ID 12</span><span class="tag t3">ID 19</span></div><label>DETECTION → TRACKING → TRAJECTORY</label></div>',
ripple:'<div class="visual ripple"><div class="map"><i class="river"></i><i class="roadline"></i><b class="maptag m1">CAMP 01</b><b class="maptag m2">REQUEST</b><b class="maptag m3">VOLUNTEER</b><div class="mapcopy"><small>COORDINATION LAYER</small><strong>Observe / Analyze / Respond</strong></div></div><label>HUMAN-CONTROLLED RELIEF COORDINATION</label></div>',
makmal:'<div class="visual makmal"><div class="phone"><i></i><span>ACCELERATION</span><strong>9.81</strong><small>m/s²</small><div class="bars">▂ ▅ ▃ ▆ ▄ ▇ ▃</div></div><div class="labcopy"><small>EXPERIMENT 04</small><strong>Motion &amp;<br>forces</strong><small>KSSM · PHYSICS</small><hr></div><label>PHONE SENSOR → REAL EXPERIMENT</label></div>',
mcp:'<div class="visual mcp"><div class="stack"><div>AI CLIENT <small>Claude Web / MCP</small></div><div class="darklayer">REMOTE MCP SERVER <small>OAuth 2.1 · Streamable HTTP</small></div><aside>PROFILE　 RESUME　 JOBS　 APPLICATIONS　 INTERVIEWS</aside><div>PERSISTENT WORKSPACE <small>SQLite / PostgreSQL</small></div></div><label>21 TOOLS · USER-CONTROLLED WORKFLOWS</label></div>'
};
document.querySelector("#project-grid").innerHTML=projects.map(p=>'<article class="project-card '+(p[8]===true?"wide":"")+' reveal"><a class="project-visual" href="'+p[6]+'" target="_blank" rel="noreferrer" aria-label="Open '+p[1]+' repository">'+art[p[7]]+'<span class="project-open">↗</span></a><div class="project-content"><div class="project-meta"><span>'+p[0]+' / 06</span><span>'+p[2]+'</span></div><h3><a href="'+p[6]+'" target="_blank" rel="noreferrer">'+p[1]+'</a></h3><p>'+p[3]+'</p><p class="detail">'+p[4]+'</p><div class="stack">'+p[5].map(x=>'<span>'+x+'</span>').join("")+'</div><div class="project-links"><a href="'+p[6]+'" target="_blank" rel="noreferrer">' + (p[1]==="Makmal Poket"?"Team repo (private) ↗":"GitHub ↗") + '</a>'+(typeof p[9]==="string"?'<a href="'+p[9]+'" target="_blank" rel="noreferrer">Live ↗</a>':'')+'</div></div></article>').join("");
document.querySelector("#social-links").innerHTML=profile.socials.map((s,i)=>'<a class="social-link" href="'+s[2]+'" target="_blank" rel="noreferrer"><span>0'+(i+1)+'</span><b>'+s[0]+'</b><small>'+s[1]+'</small><strong>↗</strong></a>').join("");
document.querySelector("#email-link").href="mailto:"+profile.email;document.querySelector("#year").textContent=new Date().getFullYear();
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector("#primary-nav");menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")==="true";menu.setAttribute("aria-expanded",String(!open));menu.setAttribute("aria-label",open?"Open navigation":"Close navigation");nav.classList.toggle("is-open",!open)});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.setAttribute("aria-expanded","false");nav.classList.remove("is-open")}));
const bar=document.querySelector("#scroll-progress");let queued=false;function progress(){const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform="scaleX("+(max>0?scrollY/max:0)+")";queued=false}addEventListener("scroll",()=>{if(!queued){requestAnimationFrame(progress);queued=true}},{passive:true});progress();

const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
const swarmTargets=[...document.querySelectorAll(".reveal")];
if(reducedMotion||!("IntersectionObserver" in window)){
  swarmTargets.forEach(el=>el.classList.add("is-visible"));
}else{
  const palette=["#e65f48","#4b79d8","#8a62bd","#d09b35","#299b83","#db6e9e","#596c42"];
  const names=["ZUL","BUILD","DESIGN","REVIEW","SYSTEMS","VERIFY","SHIP"];
  const swarmRoot=document.createElement("div");swarmRoot.className="swarm-layer";swarmRoot.setAttribute("aria-hidden","true");
  const trailCanvas=document.createElement("canvas");trailCanvas.className="swarm-trails";swarmRoot.append(trailCanvas);document.body.append(swarmRoot);
  const ctx=trailCanvas.getContext("2d");
  const cursors=names.map((name,i)=>{const el=document.createElement("div");el.className="swarm-cursor";el.style.setProperty("--cursor-color",palette[i]);el.innerHTML='<span class="swarm-pointer"></span><span class="swarm-tag">'+name+'</span>';swarmRoot.append(el);return {el,x:innerWidth*.5,y:innerHeight*.5,tx:innerWidth*.5,ty:innerHeight*.5,trail:[],busy:false,id:i}});
  let pointer={x:innerWidth*.5,y:innerHeight*.45},lastScroll=scrollY,queue=[],running=0,frame=0;
  function resize(){const dpr=Math.min(devicePixelRatio||1,2);trailCanvas.width=innerWidth*dpr;trailCanvas.height=innerHeight*dpr;trailCanvas.style.width=innerWidth+"px";trailCanvas.style.height=innerHeight+"px";ctx.setTransform(dpr,0,0,dpr,0,0)}
  resize();addEventListener("resize",resize,{passive:true});
  addEventListener("pointermove",e=>{pointer={x:e.clientX,y:e.clientY}},{passive:true});
  const box=document.createElement("div");box.className="swarm-selection";swarmRoot.append(box);
  function drawBox(rect,color){box.style.setProperty("--selection-color",color);box.style.left=rect.left+"px";box.style.top=rect.top+"px";box.style.width=rect.width+"px";box.style.height=rect.height+"px";box.classList.add("is-active")}
  function clearBox(){box.classList.remove("is-active")}
  function enqueue(el){if(el.dataset.swarmQueued||el.classList.contains("is-visible"))return;el.dataset.swarmQueued="1";queue.push(el);dispatch()}
  function dispatch(){while(running<cursors.length&&queue.length){const agent=cursors.find(c=>!c.busy);if(!agent)break;const target=queue.shift();if(!target.isConnected)continue;agent.busy=true;running++;build(agent,target)}}
  const ease=t=>1-Math.pow(1-t,3);
  function travel(agent,x,y,duration=480){return new Promise(resolve=>{const sx=agent.x,sy=agent.y,start=performance.now();function step(now){const t=Math.min(1,(now-start)/duration),k=ease(t);agent.x=sx+(x-sx)*k;agent.y=sy+(y-sy)*k;if(t<1)requestAnimationFrame(step);else resolve()}requestAnimationFrame(step)})}
  async function build(agent,target){
    let rect=target.getBoundingClientRect();
    if(rect.bottom<0||rect.top>innerHeight){await travel(agent,Math.max(20,Math.min(innerWidth-30,rect.left+rect.width*.5)),Math.max(40,Math.min(innerHeight-40,rect.top+rect.height*.5)),360);rect=target.getBoundingClientRect()}
    const x=Math.max(12,Math.min(innerWidth-24,rect.left+Math.min(rect.width*.5,Math.max(12,rect.width*.18))));
    const y=Math.max(18,Math.min(innerHeight-24,rect.top+Math.min(rect.height*.5,24)));
    await travel(agent,x,y,Math.min(720,360+Math.hypot(x-agent.x,y-agent.y)*.35));
    rect=target.getBoundingClientRect();
    drawBox({left:Math.max(3,rect.left-5),top:Math.max(3,rect.top-5),width:Math.min(innerWidth-6,rect.width+10),height:Math.min(innerHeight-6,rect.height+10)},palette[agent.id]);
    await new Promise(r=>setTimeout(r,110));
    target.classList.add("is-visible","swarm-built");
    await new Promise(r=>setTimeout(r,250));
    clearBox();
    const nextX=Math.max(12,Math.min(innerWidth-24,rect.right-8)),nextY=Math.max(18,Math.min(innerHeight-24,rect.bottom-8));
    await travel(agent,nextX,nextY,220);
    agent.busy=false;running--;dispatch();
  }
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){enqueue(entry.target);observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:"0px 0px -8% 0px"});
  swarmTargets.forEach(el=>observer.observe(el));
  function animate(){
    ctx.clearRect(0,0,innerWidth,innerHeight);
    for(const c of cursors){
      if(!c.busy){const angle=performance.now()*.00055+c.id*(Math.PI*2/cursors.length);const radius=22+(c.id%3)*12;c.tx=pointer.x+Math.cos(angle)*radius;c.ty=pointer.y+Math.sin(angle)*radius}
      c.x+=(c.tx-c.x)* (c.busy?.22:.075);c.y+=(c.ty-c.y)*(c.busy?.22:.075);
      c.trail.push({x:c.x,y:c.y});if(c.trail.length>9)c.trail.shift();
      if(c.trail.length>2){ctx.beginPath();ctx.moveTo(c.trail[0].x,c.trail[0].y);c.trail.slice(1).forEach(p=>ctx.lineTo(p.x,p.y));ctx.strokeStyle=palette[c.id]+"55";ctx.lineWidth=1.2;ctx.stroke()}
      c.el.style.transform="translate3d("+c.x+"px,"+c.y+"px,0)";
    }
    frame=requestAnimationFrame(animate)
  }
  animate();
  addEventListener("pagehide",()=>{cancelAnimationFrame(frame);observer.disconnect()},{once:true});
}

const navSections=document.querySelectorAll("main section[id]"),navLinks=document.querySelectorAll(".primary-nav a[href^='#']");
if("IntersectionObserver" in window){const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle("is-current",link.getAttribute("href")==="#"+entry.target.id))}),{rootMargin:"-35% 0px -55% 0px"});navSections.forEach(section=>navObserver.observe(section))}
