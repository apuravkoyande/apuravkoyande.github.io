/* Layout code — you normally don't need to edit this file. */
(function () {
  const S = SITE, P = S.pi;
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const initials = n => n.split(/\s+/).filter(w => /^[A-Z]/.test(w) && !/^(Dr|Prof|Mr|Ms|Mrs)\.?$/.test(w)).slice(0, 2).map(w => w[0]).join("");
  const boldMe = a => esc(a).replace(/(Koyande,?\s*A\.?\s*K\.?\*?|Apurav Krishna Koyande\*?)/g, "<b>$1</b>");

  document.title = `${P.name} | ${S.labName}, Universiti Teknologi PETRONAS`;
  document.getElementById("brand").innerHTML = `<img src="images/logo/mark-white.svg" alt="" width="34" height="34"><span>${esc(S.labName).replace(/ Lab$/, ' <em>Lab</em>')}</span>`;

  const cvMail = P.cvRequest ? `mailto:${P.email}?subject=${encodeURIComponent(P.cvRequest.subject)}&body=${encodeURIComponent(P.cvRequest.body)}` : "";
  const cvBtn = (label) => P.cv ? `<a class="pill solid" href="${esc(P.cv)}" target="_blank">${label}</a>` : (cvMail ? `<a class="pill solid" href="${esc(cvMail)}">Request CV by email</a>` : "");
  const links = Object.entries(P.links).filter(([, u]) => u)
    .map(([k, u]) => `<a class="pill" href="${esc(u)}" target="_blank" rel="noopener">${esc(k)}</a>`).join("");
  const journals = S.publications.filter(p => p.type === "Journal").length;
  const chapters = S.publications.filter(p => p.type === "Book chapter").length;
  const current = S.people.filter(p => p.status === "Current").length;

  const home = `
  <section id="home">
    <div class="hero">
      <img src="${esc(P.photo)}" alt="${esc(P.name)}" onerror="this.outerHTML='<div class=&quot;avatar&quot; style=&quot;width:clamp(120px,30vw,200px);height:clamp(120px,30vw,200px);font-size:3rem&quot;>${initials(P.name)}</div>'">
      <div>
        ${S.labFull ? `<div class="labname">${esc(S.labName)} · <span>${esc(S.labFull)}</span></div>` : ""}<div class="tagline">${esc(S.tagline)}</div>
        <h1>${esc(P.name)}</h1>
        <div>${esc(P.title)}${(P.centres||[]).map(c => `<br>${esc(c)}`).join("")}<br><span class="muted">${esc(P.affiliation)}</span></div>
        <div class="muted" style="font-size:.9rem;margin-top:4px">${esc(P.credentials)}</div>
        <div class="links">
          ${cvBtn("Download CV")}
          <a class="pill" href="mailto:${esc(P.email)}">Email</a>${links}
        </div>
      </div>
    </div>
    ${(Array.isArray(P.bio) ? P.bio : [P.bio]).map(b => `<p>${esc(b)}</p>`).join("")}
    <div class="stats">
      <div class="stat"><b>${journals}</b><span>Journal articles</span></div>
      <div class="stat"><b>${chapters}</b><span>Book chapters</span></div>
      <div class="stat"><b>${S.projects.length}</b><span>Projects & grants</span></div>
      <div class="stat"><b>${S.collaborators.length}</b><span>Partner institutions</span></div>
    </div>
    ${S.recruiting ? `<div class="banner"><b>Join us.</b> ${esc(S.recruiting)}</div>` : ""}
    ${S.news.length ? `<h3 style="margin-top:32px">News</h3><ul class="timeline">${S.news.map(n => `<li><span class="when">${esc(n.date)}</span><span>${esc(n.text)}</span></li>`).join("")}</ul>` : ""}
  </section>`;

  const projCard = p => `<div class="card">
      ${p.image ? `<img src="${esc(p.image)}" alt="">` : ""}
      <span class="tag ${p.status === "Completed" ? "done" : ""}">${esc(p.status)}</span><span class="meta">${esc(p.years)}</span>
      <h3 style="margin-top:8px">${esc(p.title)}</h3>
      <p style="margin:0 0 8px">${esc(p.summary)}</p>
      ${p.funding ? `<div class="meta">Funding: ${esc(p.funding)}</div>` : ""}
      ${p.role ? `<div class="meta">Role: ${esc(p.role)}</div>` : ""}
    </div>`;
  const research = `
  <section id="research">
    <h2>Research</h2>
    <div class="grid" style="margin-bottom:36px">${S.themes.map(t => `<div class="card"><h3>${esc(t.title)}</h3><p style="margin:0" class="muted">${esc(t.text)}</p></div>`).join("")}</div>
    <h3>Ongoing projects</h3>
    <div class="grid" style="margin-bottom:28px">${S.projects.filter(p => p.status !== "Completed").map(projCard).join("")}</div>
    <h3>Completed projects</h3>
    <div class="grid">${S.projects.filter(p => p.status === "Completed").map(projCard).join("")}</div>
  </section>`;

  const types = ["All", ...new Set(S.people.map(p => p.type))];
  const people = `
  <section id="people">
    <h2>People</h2>
    <div class="card pi-card">
      <img src="${esc(P.photo)}" alt="${esc(P.name)}" onerror="this.style.display='none'">
      <div>
        <span class="tag">Principal Investigator</span>
        <h3 style="margin:6px 0 2px">${esc(P.name)}</h3>
        <div class="muted">${esc(P.title)}</div>${(P.centres||[]).map(c => `<div class="muted">${esc(c)}</div>`).join("")}<div class="muted">${esc(P.affiliation.split(",")[0])}</div>
        <p style="margin:8px 0 10px">Leads ${esc(S.labName)}${S.labFull ? ` (${esc(S.labFull)})` : ""}. Research on carbon dioxide removal, microalgae biorefinery, sustainable process engineering and AI in engineering education.</p>
        <a class="pill solid" href="mailto:${esc(P.email)}">Contact</a> ${cvMail ? `<a class="pill" href="${esc(cvMail)}">Request CV</a>` : `<a class="pill" href="#cv">CV</a>`}
      </div>
    </div>
    <div class="tabs" id="ptabs">${types.map((t, i) => `<button class="${i ? "" : "on"}" data-t="${esc(t)}">${esc(t === "Visiting" ? "Visiting researchers" : t === "All" ? "All" : t + " students")}</button>`).join("")}</div>
    <div id="plist"></div>
  </section>`;

  const gallery = (S.gallery||[]).length ? `
  <section id="lablife">
    <h2>Lab Life</h2>
    <div class="gallery">${S.gallery.map((g, i) => `<button class="gitem" data-i="${i}" aria-label="Open photo"><img src="${esc(g.thumb || g.src)}" alt="${esc(g.caption || (S.labName + " photo, " + g.date))}" loading="lazy">${g.caption ? `<span>${esc(g.caption)}</span>` : ""}</button>`).join("")}</div>
  </section>
  <div id="lightbox" class="lb" hidden><button class="lb-x" aria-label="Close">×</button><button class="lb-p" aria-label="Previous">‹</button><figure><img id="lbimg" alt=""><figcaption id="lbcap"></figcaption></figure><button class="lb-n" aria-label="Next">›</button></div>` : "";

  const pubTypes = [...new Set(S.publications.map(p => p.type))];
  const pubs = `
  <section id="publications">
    <h2>Publications</h2>
    <div class="pubbar">
      <input id="q" type="search" placeholder="Search title, journal or author…">
      <select id="pt"><option value="">All types</option>${pubTypes.map(t => `<option>${esc(t)}</option>`).join("")}</select>
    </div>
    <div class="meta">Bold = group leader; * = corresponding author.</div>
    <div id="publist"></div>
  </section>`;

  const talks = (S.talks||[]).length ? `
  <section id="talks">
    <h2>Talks & Outreach</h2>
    <ul class="timeline">${S.talks.map(t => `<li><span class="when">${esc(t.date)}</span><span><span class="tag">${esc(t.type)}</span><b>${t.url ? `<a href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.title)}</a>` : esc(t.title)}</b>${t.host ? `<br><span class="muted">${esc(t.host)}</span>` : ""}</span></li>`).join("")}</ul>
  </section>` : "";

  const awardList = cat => S.awards.filter(a => a.category === cat).sort((a, b) => b.year - a.year)
    .map(a => `<li><span class="when">${a.year}</span><span><b>${esc(a.title)}</b>${a.by ? `<br><span class="muted">${esc(a.by)}</span>` : ""}</span></li>`).join("");
  const awards = `
  <section id="awards">
    <h2>Awards & Recognition</h2>
    <ul class="timeline">${awardList("Research")}</ul>
    <h3 style="margin-top:32px">Service, leadership & sport</h3>
    <ul class="timeline">${awardList("Service")}</ul>
  </section>`;

  const tl = arr => `<ul class="timeline">${arr.map(e => `<li><span class="when">${esc(e.years)}</span><span><b>${esc(e.role || e.degree)}</b><br><span class="muted">${esc(e.place)}</span>${e.note ? `<br><span class="meta">${esc(e.note)}</span>` : ""}</span></li>`).join("")}</ul>`;
  const ul = arr => `<ul>${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const cv = `
  <section id="cv">
    <h2>Curriculum Vitae</h2>
    ${cvBtn("Download full CV (PDF)") ? `<p>${cvBtn("Download full CV (PDF)")} <span class="meta">A full CV is available on request.</span></p>` : ""}
    <h3>Experience</h3>${tl(S.experience)}
    <h3 style="margin-top:28px">Education</h3>${tl(S.education)}
    <div class="grid" style="margin-top:28px">
      <div class="card"><h3>Teaching</h3>${ul(S.teaching)}</div>
      <div class="card"><h3>Professional memberships</h3>${ul(S.memberships)}</div>
      <div class="card"><h3>Service & leadership</h3>${ul(S.service)}</div>
      <div class="card"><h3>Collaborating institutions</h3>${ul(S.collaborators)}</div>
    </div>
  </section>`;

  const contact = `
  <section id="contact" style="border:0">
    <h2>Contact</h2>
    <p><b>${esc(P.name)}</b><br>${esc(P.title)}<br>${(P.centres||[]).map(c => `${esc(c)}<br>`).join("")}${esc(P.affiliation)}<br>
    <a href="mailto:${esc(P.email)}">${esc(P.email)}</a></p>
    ${S.recruiting ? `<p class="muted">${esc(S.recruiting)}</p>` : ""}
  </section>`;

  document.getElementById("app").innerHTML = home + research + people + gallery + pubs + talks + awards + cv + contact;
  document.getElementById("footer").innerHTML = `© ${new Date().getFullYear()} ${esc(S.labName)}${S.labFull ? ` (${esc(S.labFull)})` : ""} · ${esc(P.affiliation)}`;

  // People filter
  function renderPeople(t) {
    const list = S.people.filter(p => t === "All" || p.type === t);
    const card = p => {
      const vis = p.type === "Visiting";
      const cls = vis ? "is-visiting" : (p.status === "Current" ? "is-current" : "is-alumni");
      return `
        <div class="card person ${cls}">
          ${p.photo ? `<img class="avatar" src="${esc(p.photo)}" alt="">` : `<div class="avatar">${esc(initials(p.name))}</div>`}
          <div><b>${esc(p.name)}</b><br><span class="tag">${vis ? "Visiting researcher" : esc(p.type)}</span><span class="meta">${esc(p.years)}</span>
          ${vis && p.from ? `<div class="inst">${esc(p.from)}</div>` : ""}
          ${p.topic ? `<div style="margin-top:6px">${esc(p.topic)}</div>` : ""}
          ${!vis && p.from ? `<div class="meta">From: ${esc(p.from)}</div>` : ""}
          ${p.cosupervisor ? `<div class="meta">Co-supervisor: ${esc(p.cosupervisor)}</div>` : ""}
          ${p.now ? `<div class="meta">Now: ${esc(p.now)}</div>` : ""}</div>
        </div>`;
    };
    const block = (title, g) => g.length ? `<h3 style="margin-top:8px">${title}</h3><div class="grid" style="margin-bottom:24px">${g.map(card).join("")}</div>` : "";
    const local = list.filter(p => p.type !== "Visiting");
    const visiting = list.filter(p => p.type === "Visiting").sort((x, y) => (x.status === "Current" ? 0 : 1) - (y.status === "Current" ? 0 : 1));
    document.getElementById("plist").innerHTML =
      block("Current members", local.filter(p => p.status === "Current")) +
      block("Alumni", local.filter(p => p.status !== "Current")) +
      block("International visiting researchers", visiting) || `<p class="muted">No members listed yet.</p>`;
  }
  document.getElementById("ptabs").addEventListener("click", e => {
    if (e.target.tagName !== "BUTTON") return;
    document.querySelectorAll("#ptabs button").forEach(b => b.classList.toggle("on", b === e.target));
    renderPeople(e.target.dataset.t);
  });
  renderPeople("All");

  // Badges: type, Review (from title), Accepted (from volume), plus any p.tags such as ["Q1"]
  function pubTags(p) {
    const t = [];
    if (p.type !== "Journal") t.push(p.type);
    (p.tags || []).forEach(x => t.push(x));
    if (/\breview\b/i.test(p.title) && !t.includes("Review")) t.push("Review");
    if (/accepted|in press/i.test(p.volume || "")) t.push("Accepted");
    return t;
  }

  // Publications search
  function renderPubs() {
    const q = document.getElementById("q").value.toLowerCase(), t = document.getElementById("pt").value;
    const list = S.publications.filter(p => (!t || p.type === t) &&
      (!q || `${p.title} ${p.venue} ${p.authors}`.toLowerCase().includes(q))).sort((a, b) => b.year - a.year);
    const years = [...new Set(list.map(p => p.year))];
    document.getElementById("publist").innerHTML = list.length ? years.map(y => `<div class="year">${y}</div><ol class="pubs">${list.filter(p => p.year === y).map(p => `
      <li>${boldMe(p.authors)} (${p.year}). <span class="pt">${esc(p.title)}</span>. <i>${esc(p.venue)}</i>${p.volume && !/^(accepted|in press)$/i.test(p.volume) ? `, ${esc(p.volume)}` : ""}.
      <div class="badges">${pubTags(p).map(t => `<span class="badge b-${t.toLowerCase().replace(/[^a-z0-9]/g,"")}">${esc(t)}</span>`).join("")}
      ${p.doi ? `<a class="act" href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener" title="Open via DOI">&#8599; DOI</a>` : ""}${p.pdf ? `<a class="act" href="${esc(p.pdf)}" target="_blank" rel="noopener" title="Download PDF">&#8595; PDF</a>` : ""}${p.url ? `<a class="act" href="${esc(p.url)}" target="_blank" rel="noopener">&#8599; Link</a>` : ""}</div></li>`).join("")}</ol>`).join("")
      : `<p class="muted">No matches.</p>`;
  }
  document.getElementById("q").addEventListener("input", renderPubs);
  document.getElementById("pt").addEventListener("change", renderPubs);
  renderPubs();

  document.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("open")));

  // Lightbox
  const lb = document.getElementById("lightbox");
  if (lb) {
    let cur = 0;
    const show = i => { cur = (i + S.gallery.length) % S.gallery.length; const g = S.gallery[cur];
      document.getElementById("lbimg").src = g.src; document.getElementById("lbcap").textContent = [g.caption, g.date].filter(Boolean).join(" · "); lb.hidden = false; };
    document.querySelectorAll(".gitem").forEach(b => b.addEventListener("click", () => show(+b.dataset.i)));
    lb.querySelector(".lb-x").onclick = () => lb.hidden = true;
    lb.querySelector(".lb-p").onclick = e => { e.stopPropagation(); show(cur - 1); };
    lb.querySelector(".lb-n").onclick = e => { e.stopPropagation(); show(cur + 1); };
    lb.addEventListener("click", e => { if (e.target === lb) lb.hidden = true; });
    document.addEventListener("keydown", e => { if (lb.hidden) return; if (e.key === "Escape") lb.hidden = true; if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });
  }

  // Highlight the menu item for the section on screen
  const navLinks = [...document.querySelectorAll("nav a")];
  const spy = () => {
    let cur = "home";
    document.querySelectorAll("main section[id]").forEach(s => { if (s.getBoundingClientRect().top <= 120) cur = s.id; });
    navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + cur));
  };
  window.addEventListener("scroll", spy, { passive: true }); spy();
})();
