(() => {
  const BASE_WIDTH = 1280;
  const GITHUB = "https://github.com/Mzaq1559";
  const LINKS = {
    medibook: "https://github.com/Mzaq1559/MEDIBOOK_AI",
    traffic: "https://github.com/Mzaq1559?tab=repositories",
    maritime: "https://github.com/Mzaq1559/maritime-sentinel-ai",
    linkedin: "https://www.linkedin.com/in/muhammad-zulqarnain-abdullah/",
    leetcode: "https://leetcode.com/u/Mzaq1559/",
    kaggle: "https://www.kaggle.com/mzaq1559",
    huggingface: "https://huggingface.co/mzaq1559",
    python: "https://www.python.org/",
    react: "https://react.dev/",
    uet: "https://www.uettaxila.edu.pk/",
    email: "mailto:muhammadzulqarnain1559@gmail.com",
    portfolioRepo: "https://github.com/Mzaq1559/portfolio1"
  };

  const pageLinks = [
    {x:312,y:488,w:156,h:48,href:GITHUB,label:"View GitHub",external:true},
    {x:116,y:1770,w:180,h:34,href:GITHUB,label:"Explore my code",external:true},
    {x:116,y:3596,w:184,h:48,href:GITHUB,label:"Explore GitHub",external:true}
  ];

  const techLinks = [
    {x:360,y:682,w:140,href:LINKS.uet,label:"UET Taxila"},
    {x:528,y:682,w:140,href:GITHUB,label:"GitHub",external:true},
    {x:696,y:682,w:140,href:LINKS.python,label:"Python",external:true},
    {x:864,y:682,w:140,href:LINKS.react,label:"React",external:true},
    {x:1032,y:682,w:150,href:LINKS.huggingface,label:"Hugging Face",external:true}
  ];

  const footerLinks = [
    {x:560,y:3790,w:120,h:28,href:"#interests",label:"Interests"},
    {x:760,y:3760,w:140,h:28,href:"#journey",label:"About me"},
    {x:760,y:3790,w:140,h:28,href:LINKS.linkedin,label:"LinkedIn",external:true},
    {x:760,y:3820,w:140,h:28,href:GITHUB,label:"GitHub",external:true},
    {x:960,y:3760,w:140,h:28,href:LINKS.portfolioRepo,label:"Docs / source",external:true},
    {x:960,y:3790,w:140,h:28,href:LINKS.leetcode,label:"LeetCode",external:true},
    {x:960,y:3820,w:140,h:28,href:LINKS.email,label:"Contact"}
  ];

  const navLinks = [
    {x:530,y:34,w:90,h:36,href:"#top",label:"Portfolio"},
    {x:722,y:34,w:90,h:36,href:"#journey",label:"Journey"},
    {x:818,y:34,w:90,h:36,href:"#contact",label:"Contact"},
    {x:1044,y:36,w:136,h:40,href:LINKS.email,label:"Contact Zulqarnain"}
  ];

  function addAnchor(parent, item, className) {
    const a = document.createElement("a");
    a.className = className;
    a.href = item.href;
    a.setAttribute("aria-label", item.label);
    a.title = item.label;
    if (item.external) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    a.style.cssText = [
      "position:absolute",
      "display:block",
      "background:transparent",
      "border-radius:7px",
      "pointer-events:auto",
      "cursor:pointer",
      "outline-offset:3px",
      "z-index:50"
    ].join(";");
    parent.appendChild(a);
    return {node:a,item};
  }

  function init() {
    const page = document.querySelector(".page");
    const nav = document.querySelector(".nav-sticky");
    if (!page || !nav || page.dataset.linksReady) return false;
    page.dataset.linksReady = "true";


    // The Selected Projects section has been removed from the visible portfolio.
    // Hide its canvas-rendered elements without touching the rest of the reference animation.
    const hideRemovedSection = () => {
      const canvas = page.querySelector(".canvas");
      if (!canvas) return;
      canvas.querySelectorAll(".el-text,.el-rect").forEach((el) => {
        const y = Number.parseFloat(el.style.top || "NaN");
        if (Number.isFinite(y) && y >= 2640 && y < 3280) {
          el.style.visibility = "hidden";
          el.style.pointerEvents = "none";
        }
      });
    };
    hideRemovedSection();
    const sectionObserver = new MutationObserver(hideRemovedSection);
    sectionObserver.observe(page, {childList:true,subtree:true,attributes:true,attributeFilter:["style"]});

    const pageLayer = document.createElement("div");
    pageLayer.setAttribute("aria-label","Portfolio navigation and project links");
    pageLayer.style.cssText = "position:absolute;inset:0;pointer-events:none;z-index:40;overflow:visible";
    page.appendChild(pageLayer);

    const navLayer = document.createElement("div");
    navLayer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:60";
    document.body.appendChild(navLayer);

    const targets = [
      ["top",0],["interests",772],["journey",2120],["contact",3280]
    ];
    const targetNodes = targets.map(([id,y]) => {
      const el=document.createElement("span");
      el.id=id;
      el.setAttribute("aria-hidden","true");
      el.style.cssText="position:absolute;left:0;width:1px;height:1px;pointer-events:none";
      pageLayer.appendChild(el);
      return {el,y};
    });

    const contentAnchors = [...pageLinks,...techLinks,...footerLinks].map(item=>addAnchor(pageLayer,item,"portfolio-hit"));
    const navAnchors = navLinks.map(item=>addAnchor(navLayer,item,"portfolio-nav-hit"));

    const update = () => {
      const width = document.documentElement.clientWidth;
      const scale = Math.min(1,width/BASE_WIDTH);
      const offset = (width - BASE_WIDTH*scale)/2;
      pageLayer.style.width = "100%";
      for (const {node,item} of contentAnchors) {
        node.style.left = (offset + item.x*scale) + "px";
        node.style.top = (item.y*scale) + "px";
        node.style.width = (item.w*scale) + "px";
        node.style.height = (item.h*scale) + "px";
      }
      for (const {el,y} of targetNodes) el.style.top=(y*scale)+"px";
      for (const {node,item} of navAnchors) {
        node.style.left = (offset + item.x*scale) + "px";
        node.style.top = (item.y*scale) + "px";
        node.style.width = (item.w*scale) + "px";
        node.style.height = (item.h*scale) + "px";
      }
    };
    update();
    window.addEventListener("resize",update,{passive:true});
    window.addEventListener("pageshow",update);
    document.fonts?.ready?.then(update);
    return true;
  }

  if (!init()) {
    const observer = new MutationObserver(() => {
      if (init()) observer.disconnect();
    });
    observer.observe(document.documentElement,{childList:true,subtree:true});
    window.addEventListener("load",init,{once:true});
  }
})();