const $ = selector => document.querySelector(selector);
const home = $("#home"), cv = $("#cv"), nav = $("nav");
const cvURL = profile.cv || "#cv";
const iconPaths = {
  github: '<path fill="currentColor" stroke="none" d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.04c-3.06.66-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.47-2.45-.28-5.02-1.22-5.02-5.44 0-1.2.43-2.19 1.13-2.96-.12-.28-.49-1.4.11-2.91 0 0 .92-.3 3.03 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.51.23 2.63.11 2.91a4.3 4.3 0 0 1 1.13 2.96c0 4.23-2.58 5.15-5.03 5.43.4.34.75 1.01.75 2.04v3.01c0 .3.2.64.76.53A11 11 0 0 0 12 1Z"/>',
  cv: '<path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6"/>',
  email: '<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
  scholar: '<path d="M2 9 12 3l10 6-10 5zM6 12v5q6 5 12 0v-5M22 9v8"/>',
  youtube: '<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M4.6 3.6h14.8a4.6 4.6 0 0 1 4.6 4.6v7.6a4.6 4.6 0 0 1-4.6 4.6H4.6A4.6 4.6 0 0 1 0 15.8V8.2a4.6 4.6 0 0 1 4.6-4.6ZM9.6 8.4 16 12l-6.4 3.6Z"/>',
  linkedin: '<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 11v6m0-10v.2m4 10V11m0 3a3 3 0 0 1 6 0v3"/>',
};
function element(parent, type, className="", text="") {
  const node = document.createElement(type);
  node.className = className;
  node.textContent = text;
  parent.append(node);
  return node;
}
function link(parent, text, href, icon) {
  const a = element(parent,"a","",text);
  a.href = href;
  if (icon) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 24 24");
    svg.setAttribute("aria-hidden","true");
    svg.innerHTML = iconPaths[icon];
    a.prepend(svg);
  }
  return a;
}
function image(parent, src, cls) {
  if (!src) return;
  const img = element(parent,"img",cls);
  img.alt = "";
  img.onerror = () => img.remove();
  img.src = src;
}
function section(parent, title, id) {
  const container = element(parent,"section");
  if (id) {
    container.id = id;
    link(nav,title,"#"+id);
  }
  element(container,"h2","",title);
  return container;
}
function intro(container, isCV) {
  const heading = element(container,"h1","",profile.name);
  heading.lang = "en";
  const sub = [profile.role,profile.affiliation].filter(Boolean).join("  ·  ");
  if (sub) element(container,"p","role",sub);
  if (!isCV) {
    const lab = profile.lab;
    for (const paragraph of profile.bio) {
      const p = element(container,"p","bio");
      const start = lab?.name && lab.url ? paragraph.indexOf(lab.name) : -1;
      if (start === -1) {
        p.textContent = paragraph;
        continue;
      }
      p.append(paragraph.slice(0, start));
      link(p, lab.name, lab.url);
      p.append(paragraph.slice(start + lab.name.length));
    }
  }
  if (profile.interests.length) {
    const tags = element(container,"ul","interests");
    for (const t of profile.interests) element(tags,"li","",t);
  }
  const links = element(container,"div","links");
  if (profile.email) link(links,isCV ? profile.email : "Email","mailto:"+profile.email,"email");
  if (profile.scholar) link(links,"Google Scholar",profile.scholar,"scholar");
  if (profile.github) link(links,"GitHub",profile.github,"github");
  if (profile.linkedin) link(links,"LinkedIn",profile.linkedin,"linkedin");
  if (!isCV) link(links,"Curriculum Vitae",cvURL,"cv");
  if (!isCV && profile.youtube) link(links,"YouTube",profile.youtube,"youtube");
}
function timeline(parent,title,entries,id,showEmpty=false) {
  if (!entries.length && !showEmpty) return;
  const group = section(parent,title,id);
  if (!entries.length) return;
  const list = element(group,"ul","timeline");
  for (const entry of entries) {
    const row = element(list,"li");
    element(row,"span","date",entry.date);
    const info = element(row,"div");
    if (entry.detail) {
      element(info,"strong","",entry.text);
      if (entry.event) {
        info.append(", ");
        if (entry.url) link(info,entry.event,entry.url);
        else info.append(entry.event);
      }
      element(info,"p","job-meta",entry.detail);
    } else if (entry.url) link(info,entry.text,entry.url);
    else info.textContent = entry.text;
  }
}
function records(parent,heading,entries,id) {
  if (!id && !entries.length) return;
  const group = section(parent,heading,id);
  for (const entry of entries) {
    const row = element(group,"article","job");
    if (entry.logo && id) image(element(row,"div","job-logo"),entry.logo);
    const info = element(row,"div","info");
    const title = element(info,"h3");
    if (entry.url) link(title,entry.text,entry.url);
    else title.textContent = entry.text;
    const subtitle = entry.degree || entry.organization;
    if (subtitle) element(info,"p","",subtitle);
    if (entry.date) element(info,"p","job-meta",entry.date);
    if (entry.location) element(info,"p","job-meta",entry.location);
    if (entry.details?.length) {
      const list = element(info,"ul","job-details");
      for (const detail of entry.details) element(list,"li","",detail);
    }
  }
}
function publications(parent,isCV) {
  if (isCV && !profile.publications.length) return;
  const group = section(parent,"Publications",isCV ? "" : "publications");
  for (const pub of profile.publications) {
    const row = element(group,"article","paper");
    if (!isCV) image(row,pub.image,"teaser");
    const info = element(row,"div","info");
    element(info,"h3","",pub.title);
    element(info,"p","",pub.authors);
    element(info,"p","venue",pub.venue);
    const links = element(info,"div","resources");
    for (const key of ["paper","code","website"]) {
      if (pub[key]) link(links,key[0].toUpperCase()+key.slice(1),pub[key]);
    }
    if (isCV) continue;
    for (const key of ["abstract","bibtex"]) {
      if (!pub[key]) continue;
      const detail = element(info,"details");
      element(detail,"summary","",key==="bibtex" ? "BibTeX" : "Abstract");
      element(detail,key==="bibtex" ? "pre" : "p","",pub[key]);
    }
  }
}
function projectDescription(card, line) {
  const paragraph = element(card,"p");
  let start = 0;
  for (const match of line.matchAll(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g)) {
    paragraph.append(line.slice(start,match.index));
    link(paragraph,match[1],match[2]);
    start = match.index + match[0].length;
  }
  paragraph.append(line.slice(start));
}
function projects(parent,isCV) {
  if (!profile.projects.length) return;
  const area = section(parent,"Projects",isCV ? "" : "projects");
  const options = [...new Set(profile.projects.map(p => p.status).filter(Boolean))];
  const filter = element(area,"div","filter");
  const grid = element(area,"div","grid");
  for (const p of profile.projects) {
    const card = element(grid,"article","project");
    card.dataset.status = p.status || "";
    if (!isCV) image(card,p.image,"cover");
    const title = element(card,"h3");
    if (p.website) link(title,p.title+" ↗",p.website);
    else title.textContent = p.title;
    const lines = Array.isArray(p.description) ? p.description : [p.description];
    for (const line of lines) {
      if (line?.trim()) projectDescription(card,line);
    }
    if (p.date) element(card,"p","date",p.date);
    if (p.code) link(card,"Code ↗",p.code);
  }
  if (!isCV && options.length > 1) {
    for (const option of ["All",...options]) {
      const button = element(filter,"button","",option);
      button.setAttribute("aria-pressed",option==="All");
      button.onclick = () => {
        for (const b of filter.children) b.setAttribute("aria-pressed", b === button);
        for (const card of grid.children) card.hidden = option!=="All" && card.dataset.status!==option;
      };
    }
  }
}
link(nav,"About","#about");
const about = element(home,"section");
about.id = "about";
intro(element(about,"div","intro"),false);
if (profile.photo) {
  const frame = element(about,"div","portrait");
  frame.style.setProperty("--zoom", Math.max(1, Number(profile.photoZoom) || 1));
  const portrait = element(frame,"img");
  portrait.alt = profile.name;
  portrait.onerror = () => frame.remove();
  portrait.src = profile.photo;
}
records(home,"Education",profile.education,"education");
timeline(home,"News",profile.news,"news");
publications(home,false);
projects(home,false);
timeline(home,"Honors & Awards",profile.honors,"honors",true);
records(home,"Experience",profile.experience,"experience");
link(nav,"CV",cvURL);
const toolbar = element(cv,"div","toolbar");
link(toolbar,"← Home","#about");
element(toolbar,"button","","Print / Save PDF").onclick = () => window.print();
intro(cv,true);
records(cv,"Education",profile.education);
records(cv,"Experience",profile.experience);
publications(cv,true);
projects(cv,true);
timeline(cv,"Honors & Awards",profile.honors);
$("footer span").textContent = "© " + new Date().getFullYear() + " " + profile.name;

function highlight(id) {
  for (const item of nav.children) {
    if (item.hash==="#"+id) item.setAttribute("aria-current","location");
    else item.removeAttribute("aria-current");
  }
}
function route() {
  const id = location.hash.slice(1) || "about";
  const showCV = id === "cv";
  home.hidden = showCV;
  cv.hidden = !showCV;
  document.title = profile.name + (showCV ? " | CV" : "");
  if (showCV || id==="about") window.scrollTo(0,0);
  else document.getElementById(id)?.scrollIntoView();
  highlight(showCV || document.getElementById(id) ? id : "about");
}
window.addEventListener("hashchange",route);
window.addEventListener("scroll",() => {
  if (home.hidden) return;
  const rows = [...home.children];
  const active = rows.filter(s => s.getBoundingClientRect().top < 130).pop();
  const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight-2;
  const target = rows.find(row => "#"+row.id === location.hash);
  const pinned = atEnd && target && target.getBoundingClientRect().top >= 60;
  highlight(pinned ? target.id : atEnd ? rows.at(-1).id : active?.id || "about");
},{passive:true});
route();
const theme = $("#theme"), root = document.documentElement;
theme.setAttribute("aria-pressed",root.dataset.theme==="dark");
theme.onclick = () => {
  root.dataset.theme = root.dataset.theme==="dark" ? "light" : "dark";
  theme.setAttribute("aria-pressed",root.dataset.theme==="dark");
  try { localStorage.setItem("theme",root.dataset.theme); } catch {}
};
