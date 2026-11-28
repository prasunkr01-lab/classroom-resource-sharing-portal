const K = "crsp_v2";
const SEED = [
  { id: 1, title: "CS101 Data Structures Notes", cat: "Notes", course: "CS101", by: "Prof. Sharma", date: "2026-10-12", url: "https://example.com/cs101-notes.pdf", file: "cs101_notes.pdf (1.4 MB)", desc: "Arrays, linked lists, stacks, queues, trees, and graphs.", r: [5, 4, 5], st: "approved" },
  { id: 2, title: "Lab Report Template", cat: "Templates", course: "PHY102", by: "A. Verma", date: "2026-10-18", url: "https://example.com/lab-template.docx", file: "lab_template.docx (240 KB)", desc: "Formatting template for physics lab reports.", r: [4, 4], st: "approved" },
  { id: 3, title: "Calculus Derivatives Guide", cat: "Links", course: "MATH201", by: "Dr. Patel", date: "2026-10-25", url: "https://www.khanacademy.org/math/calculus-1", file: "", desc: "Interactive lessons for limits and derivatives.", r: [5, 5, 4], st: "approved" },
  { id: 4, title: "Midterm Study Checklist", cat: "Study Resources", course: "ENG105", by: "R. Nair", date: "2026-11-02", url: "", file: "midterm_guide.txt (18 KB)", desc: "Essay checklist and APA/MLA citation rules.", r: [4], st: "approved" },
  { id: 5, title: "SQL Practice Cheat Sheet", cat: "Notes", course: "CS204", by: "K. Mehta", date: "2026-11-10", url: "https://example.com/sql-cheatsheet", file: "", desc: "Quick reference for SELECT, JOIN, and GROUP BY.", r: [], st: "pending" },
  { id: 6, title: "Unverified Exam Link", cat: "Links", course: "CS101", by: "Anonymous", date: "2026-11-12", url: "https://example.com/unverified", file: "", desc: "Flagged link waiting for faculty review.", r: [1], st: "flagged" }
];

const el = (id) => document.getElementById(id);
const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const avg = (r) => !r.length ? "No ratings" : (r.reduce((a, b) => a + b, 0) / r.length).toFixed(1) + " / 5 (" + r.length + ")";

function load() {
  const raw = localStorage.getItem(K);
  if (raw) return JSON.parse(raw);
  const d = { items: JSON.parse(JSON.stringify(SEED)), bm: [1] };
  localStorage.setItem(K, JSON.stringify(d));
  return d;
}

const save = (d) => localStorage.setItem(K, JSON.stringify(d));

function card(x, saved, mod) {
  let act = '<a class="btn primary" href="preview.html?id=' + x.id + '">Preview Metadata</a>';
  if (mod) {
    if (x.st !== "approved") act += '<button type="button" class="primary" onclick="setSt(' + x.id + ',\'approved\')">Approve</button>';
    if (x.st !== "flagged") act += '<button type="button" onclick="setSt(' + x.id + ',\'flagged\')">Flag</button>';
    act += '<button type="button" class="danger" onclick="delItem(' + x.id + ')">Delete</button>';
  } else {
    act += '<button type="button" onclick="bmToggle(' + x.id + ')">' + (saved ? "Remove Bookmark" : "Bookmark") + "</button>";
    if (el("list")) act += '<button type="button" onclick="setSt(' + x.id + ',\'flagged\')">Report</button>';
  }
  return '<article class="card"><h3>' + esc(x.title) + (mod ? ' <span class="status">' + esc(x.st) + "</span>" : "") + '</h3><div class="meta"><span class="tag">' + esc(x.cat) + '</span><span class="tag">' + esc(x.course) + "</span>By " + esc(x.by) + " | Rating: " + avg(x.r) + "</div><p>" + esc(x.desc) + '</p><div class="actions">' + act + "</div></article>";
}

function renderBrowse() {
  const d = load(), q = el("q").value.trim().toLowerCase(), cat = el("cat").value, cur = el("course").value;
  const cs = [...new Set(d.items.filter((x) => x.st === "approved").map((x) => x.course))].sort();
  el("course").innerHTML = '<option value="All">All Courses</option>' + cs.map((c) => '<option value="' + esc(c) + '">' + esc(c) + "</option>").join("");
  if (cs.includes(cur)) el("course").value = cur;
  const out = d.items.filter((x) => x.st === "approved" && (cat === "All" || x.cat === cat) && (el("course").value === "All" || x.course === el("course").value) && (!q || (x.title + x.course + x.by + x.desc).toLowerCase().includes(q)));
  el("list").innerHTML = out.length ? out.map((x) => card(x, d.bm.includes(x.id), false)).join("") : "<p>No matching approved resources found.</p>";
}

function renderBookmarks() {
  const d = load(), out = d.items.filter((x) => d.bm.includes(x.id));
  el("bList").innerHTML = out.length ? out.map((x) => card(x, true, false)).join("") : '<p>No bookmarks yet. Visit <a href="index.html">Browse Resources</a>.</p>';
}

function renderMod() {
  const d = load(), f = el("mFilter").value;
  const out = d.items.filter((x) => f === "all" || (f === "approved" ? x.st === "approved" : x.st !== "approved"));
  el("mList").innerHTML = out.length ? out.map((x) => card(x, false, true)).join("") : "<p>No resources in this view.</p>";
}

function renderPreview() {
  const id = parseInt(new URLSearchParams(location.search).get("id"), 10), d = load(), x = d.items.find((i) => i.id === id);
  if (!x) { el("pBox").style.display = "none"; el("pMissing").style.display = "block"; return; }
  el("pTitle").textContent = x.title;
  el("pCat").textContent = x.cat;
  el("pCourse").textContent = x.course;
  el("pBy").textContent = x.by;
  el("pDate").textContent = x.date;
  el("pSt").textContent = x.st;
  el("pRate").textContent = avg(x.r);
  el("pFile").textContent = x.file || "None";
  el("pDesc").textContent = x.desc;
  el("pLink").innerHTML = /^https?:\/\//i.test(x.url) ? '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.url) + "</a>" : (esc(x.url) || "None");
  el("bmBtn").textContent = d.bm.includes(x.id) ? "Remove Bookmark" : "Bookmark";
  el("rateBtn").onclick = () => { x.r.push(parseInt(el("rSel").value, 10)); save(d); el("msg").innerHTML = '<div class="message">Rating saved.</div>'; renderPreview(); };
  el("bmBtn").onclick = () => bmToggle(x.id);
  el("repBtn").onclick = () => setSt(x.id, "flagged");
}

window.bmToggle = (id) => { const d = load(), i = d.bm.indexOf(id); i === -1 ? d.bm.push(id) : d.bm.splice(i, 1); save(d); refresh(); };
window.setSt = (id, st) => { const d = load(), x = d.items.find((i) => i.id === id); if (x) x.st = st; save(d); if (el("msg")) el("msg").innerHTML = '<div class="message">Status updated to ' + esc(st) + ".</div>"; refresh(); };
window.delItem = (id) => { const d = load(); d.items = d.items.filter((i) => i.id !== id); save(d); if (el("msg")) el("msg").innerHTML = '<div class="message">Resource deleted.</div>'; refresh(); };

function refresh() {
  if (el("list")) renderBrowse();
  if (el("bList")) renderBookmarks();
  if (el("mList")) renderMod();
  if (el("pBox")) renderPreview();
}

if (el("list")) {
  ["input", "change"].forEach((ev) => { el("q").addEventListener(ev, renderBrowse); el("cat").addEventListener(ev, renderBrowse); el("course").addEventListener(ev, renderBrowse); });
  el("clearBtn").onclick = () => { el("q").value = ""; el("cat").value = "All"; el("course").value = "All"; renderBrowse(); };
}

if (el("uForm")) {
  el("uForm").onsubmit = (e) => {
    e.preventDefault();
    const f = el("file").files[0], url = el("url").value.trim();
    if (!url && !f) { el("msg").innerHTML = '<div class="message">Enter a link or attach a file.</div>'; return; }
    const d = load(), nextId = d.items.reduce((m, i) => Math.max(m, i.id), 0) + 1;
    d.items.push({ id: nextId, title: el("title").value.trim(), cat: el("cat").value, course: el("course").value.trim().toUpperCase(), by: el("by").value.trim(), date: new Date().toISOString().slice(0, 10), url, file: f ? f.name + " (" + Math.max(1, Math.round(f.size / 1024)) + " KB)" : "", desc: el("desc").value.trim(), r: [], st: "pending" });
    save(d); el("uForm").reset();
    el("msg").innerHTML = '<div class="message">Submitted! Review it on the <a href="moderation.html">Moderation page</a>.</div>';
  };
}

if (el("mList")) {
  el("mFilter").onchange = renderMod;
  el("resetBtn").onclick = () => { localStorage.removeItem(K); el("msg").innerHTML = '<div class="message">Demo data reset.</div>'; renderMod(); };
}

refresh();
