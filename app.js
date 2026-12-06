// SignKit — in-browser email signature generator. No build, no deps.
const CONFIG = {
  checkoutUrl: "https://YOURSTORE.lemonsqueezy.com/buy/REPLACE",
  validateUrl: "https://api.lemonsqueezy.com/v1/licenses/validate",
  // Your Lemon Squeezy store ID (Settings → Stores). Without it, ANY store's valid key unlocks Pro.
  storeId: 0,
  siteUrl: "https://relyweb.github.io/signkit/",
  storageKey: "signkit_license",
};

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// Only allow http(s)/mailto/tel links into the signature.
const safeUrl = (u) => { u = String(u || "").trim(); if (!u) return ""; if (!/^(https?:|mailto:|tel:)/i.test(u)) u = "https://" + u; return /^(https?:|mailto:|tel:)/i.test(u) ? esc(u) : ""; };
const safeColor = (c) => (/^#[0-9a-f]{6}$/i.test(c) ? c : "#2563eb");

const isPro = () => !!localStorage.getItem(CONFIG.storageKey);

const TEMPLATES = [
  { id: "classic", name: "Classic", pro: false },
  { id: "compact", name: "Compact", pro: false },
  { id: "modern", name: "Modern", pro: true },
  { id: "stacked", name: "Stacked", pro: true },
  { id: "minimal", name: "Minimal", pro: true },
  { id: "bold", name: "Bold", pro: true },
];

const FONT = "font-family:Arial,Helvetica,sans-serif;";

function socials(d, c) {
  const links = [["LinkedIn", d.linkedin], ["X", d.x], ["Instagram", d.instagram]]
    .filter(([, u]) => safeUrl(u))
    .map(([n, u]) => `<a href="${safeUrl(u)}" style="color:${c};text-decoration:none;font-weight:bold;">${n}</a>`);
  return links.join(" &nbsp;|&nbsp; ");
}

function contactLines(d, c) {
  const out = [];
  if (d.phone) out.push(`<a href="tel:${esc(d.phone.replace(/[^+\d]/g, ""))}" style="color:#333;text-decoration:none;">${esc(d.phone)}</a>`);
  if (d.email) out.push(`<a href="mailto:${esc(d.email)}" style="color:#333;text-decoration:none;">${esc(d.email)}</a>`);
  if (safeUrl(d.website)) out.push(`<a href="${safeUrl(d.website)}" style="color:${c};text-decoration:none;">${esc(d.website.replace(/^https?:\/\//, ""))}</a>`);
  return out;
}

function photo(d, size, radius) {
  const u = safeUrl(d.photo);
  return u ? `<img src="${u}" width="${size}" height="${size}" alt="${esc(d.name)}" style="display:block;width:${size}px;height:${size}px;border-radius:${radius};object-fit:cover;">` : "";
}

function extras(d, c, pro) {
  if (!pro) return `<tr><td style="padding-top:8px;${FONT}font-size:10px;color:#999;">Made with <a href="${CONFIG.siteUrl}" style="color:#999;">SignKit</a></td></tr>`;
  let h = "";
  if (safeUrl(d.booking)) h += `<tr><td style="padding-top:8px;${FONT}font-size:12px;"><a href="${safeUrl(d.booking)}" style="color:${c};font-weight:bold;">Book a meeting &rarr;</a></td></tr>`;
  if (d.ctaText && safeUrl(d.ctaUrl)) h += `<tr><td style="padding-top:10px;"><table cellpadding="0" cellspacing="0" border="0"><tr><td style="background:${c};border-radius:4px;padding:8px 14px;"><a href="${safeUrl(d.ctaUrl)}" style="${FONT}font-size:13px;color:#ffffff;text-decoration:none;font-weight:bold;">${esc(d.ctaText)}</a></td></tr></table></td></tr>`;
  return h;
}

function render(d, tpl, pro) {
  const c = safeColor(d.color);
  const name = esc(d.name), title = esc(d.title), company = esc(d.company);
  const role = [title, company].filter(Boolean).join(" &middot; ");
  const contacts = contactLines(d, c);
  const soc = socials(d, c);
  const ex = extras(d, c, pro);
  const wrap = (inner) => `<table cellpadding="0" cellspacing="0" border="0" style="${FONT}font-size:13px;color:#333;line-height:1.4;">${inner}${ex}</table>`;
  const row = (s) => (s ? `<tr><td style="${FONT}font-size:13px;color:#333;padding-top:2px;">${s}</td></tr>` : "");

  switch (tpl) {
    case "compact":
      return wrap(`<tr><td style="${FONT}font-size:14px;"><strong style="color:${c};">${name}</strong>${role ? " &middot; " + role : ""}</td></tr>${row(contacts.join(" &nbsp;|&nbsp; "))}${row(soc)}`);
    case "modern":
      return wrap(`<tr><td><table cellpadding="0" cellspacing="0" border="0"><tr>${d.photo ? `<td style="padding-right:14px;vertical-align:top;">${photo(d, 80, "50%")}</td>` : ""}<td style="border-left:3px solid ${c};padding-left:14px;vertical-align:top;"><div style="${FONT}font-size:17px;font-weight:bold;color:#111;">${name}</div><div style="${FONT}font-size:13px;color:${c};">${role}</div><div style="${FONT}font-size:12px;color:#333;padding-top:6px;">${contacts.join("<br>")}</div><div style="${FONT}font-size:12px;padding-top:6px;">${soc}</div></td></tr></table></td></tr>`);
    case "stacked":
      return wrap(`${d.photo ? `<tr><td style="padding-bottom:8px;">${photo(d, 64, "8px")}</td></tr>` : ""}<tr><td style="${FONT}font-size:16px;font-weight:bold;color:#111;">${name}</td></tr>${row(role)}<tr><td style="padding:6px 0;"><div style="height:2px;width:60px;background:${c};line-height:2px;font-size:0;">&nbsp;</div></td></tr>${contacts.map(row).join("")}${row(soc)}`);
    case "minimal":
      return wrap(`<tr><td style="${FONT}font-size:13px;color:#111;">${name}</td></tr><tr><td style="${FONT}font-size:12px;color:#777;">${role}</td></tr><tr><td style="${FONT}font-size:12px;color:#777;padding-top:4px;">${contacts.join(" &middot; ")}</td></tr>${row(soc)}`);
    case "bold":
      return wrap(`<tr><td style="background:${c};padding:12px 16px;border-radius:6px 6px 0 0;"><table cellpadding="0" cellspacing="0" border="0"><tr>${d.photo ? `<td style="padding-right:12px;">${photo(d, 56, "50%")}</td>` : ""}<td><div style="${FONT}font-size:17px;font-weight:bold;color:#fff;">${name}</div><div style="${FONT}font-size:12px;color:#fff;">${role}</div></td></tr></table></td></tr><tr><td style="border:1px solid #e5e5e5;border-top:0;padding:10px 16px;${FONT}font-size:12px;color:#333;">${contacts.join(" &nbsp;|&nbsp; ")}${soc ? "<br>" + soc : ""}</td></tr>`);
    default: // classic
      return wrap(`<tr><td><table cellpadding="0" cellspacing="0" border="0"><tr>${d.photo ? `<td style="padding-right:14px;vertical-align:top;">${photo(d, 72, "6px")}</td>` : ""}<td style="vertical-align:top;"><div style="${FONT}font-size:16px;font-weight:bold;color:${c};">${name}</div><div style="${FONT}font-size:13px;color:#555;">${role}</div><div style="${FONT}font-size:12px;color:#333;padding-top:6px;">${contacts.join("<br>")}</div><div style="${FONT}font-size:12px;padding-top:6px;">${soc}</div></td></tr></table></td></tr>`);
  }
}

const FIELDS = ["name", "title", "company", "phone", "email", "website", "photo", "linkedin", "x", "instagram", "color", "booking", "ctaText", "ctaUrl"];
let current = "classic";

function data() { const d = {}; FIELDS.forEach((f) => (d[f] = $(f).value.trim())); return d; }

function update() {
  const pro = isPro();
  if (!pro && TEMPLATES.find((t) => t.id === current).pro) current = "classic";
  $("preview").innerHTML = render(data(), current, pro);
  document.querySelectorAll(".tpl").forEach((b) => b.setAttribute("aria-pressed", b.dataset.id === current));
  document.querySelectorAll(".pro-only").forEach((el) => (el.disabled = !pro));
  $("proStatus").textContent = pro ? "Pro unlocked. Thanks!" : "Free plan: 2 templates, SignKit branding.";
  $("team").hidden = !pro;
}

function buildTemplates() {
  $("templates").innerHTML = TEMPLATES.map((t) => `<button type="button" class="tpl" data-id="${t.id}" aria-pressed="false">${t.name}${t.pro ? " <small>PRO</small>" : ""}</button>`).join("");
  $("templates").addEventListener("click", (e) => {
    const b = e.target.closest(".tpl"); if (!b) return;
    const t = TEMPLATES.find((x) => x.id === b.dataset.id);
    if (t.pro && !isPro()) { toast("That template is Pro. Get Pro to unlock 4 more templates."); return; }
    current = t.id; update();
  });
}

function toast(msg) { $("toast").textContent = msg; }

async function copyRich() {
  const html = $("preview").innerHTML;
  try {
    await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([html], { type: "text/html" }), "text/plain": new Blob([$("preview").innerText], { type: "text/plain" }) })]);
    toast("Signature copied. Paste it into your email client's signature settings.");
  } catch {
    const r = document.createRange(); r.selectNodeContents($("preview"));
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    const ok = document.execCommand("copy"); s.removeAllRanges();
    toast(ok ? "Signature copied." : "Select the preview and press Ctrl/Cmd+C.");
  }
}

async function copyHtml() {
  const html = $("preview").innerHTML;
  try { await navigator.clipboard.writeText(html); toast("HTML copied."); }
  catch { $("htmlOut").value = html; $("htmlOut").hidden = false; $("htmlOut").select(); toast("Copy the HTML from the box below."); }
}

async function activate(e) {
  e.preventDefault();
  const key = $("licenseKey").value.trim(); if (!key) return;
  toast("Checking license...");
  try {
    const res = await fetch(CONFIG.validateUrl, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ license_key: key }) });
    const j = await res.json();
    if (licenseOk(j)) { localStorage.setItem(CONFIG.storageKey, key); toast("Pro unlocked!"); update(); }
    else toast("That license key is not valid.");
  } catch { toast("Could not reach the license server. Try again."); }
}

// CSV: name,title,email,phone (header row optional). Simple split; no quoted commas.
// ponytail: naive CSV, swap for a quoted-field parser if users paste "Smith, Jr." names.
function parseCsv(text) {
  return text.split(/\r?\n/).map((l) => l.split(",").map((s) => s.trim())).filter((r) => r[0] && r[0].toLowerCase() !== "name");
}

function downloadTeam() {
  if (!isPro()) return;
  const base = data();
  const rows = parseCsv($("csv").value);
  if (!rows.length) { toast("Paste at least one CSV row."); return; }
  const body = rows.map(([name, title, email, phone]) => `<h3 style="font-family:Arial;">${esc(name)}</h3>${render({ ...base, name, title: title || "", email: email || "", phone: phone || "", photo: "" }, current, true)}<hr>`).join("\n");
  const doc = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Team signatures</title></head><body style="padding:20px;">${body}</body></html>`;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([doc], { type: "text/html" }));
  a.download = "team-signatures.html"; a.click();
  toast(`Generated ${rows.length} signatures.`);
}

document.addEventListener("DOMContentLoaded", () => {
  buildTemplates();
  $("form").addEventListener("input", update);
  $("copyRich").addEventListener("click", copyRich);
  $("copyHtml").addEventListener("click", copyHtml);
  $("licenseForm").addEventListener("submit", activate);
  $("teamBtn").addEventListener("click", downloadTeam);
  document.querySelectorAll(".getpro").forEach((a) => (a.href = CONFIG.checkoutUrl));
  update();
});

// ---- license guard ----
function licenseOk(j) { return j.valid === true && (!CONFIG.storeId || j.meta?.store_id === CONFIG.storeId); }
// Re-check the stored key weekly so cancelled/expired subscriptions lose Pro. Network errors keep Pro.
(async () => {
  const key = localStorage.getItem(CONFIG.storageKey), stamp = "signkit_lic_checked";
  if (!key || Date.now() - (+localStorage.getItem(stamp) || 0) < 7 * 864e5) return;
  try {
    const j = await (await fetch(CONFIG.validateUrl, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ license_key: key }) })).json();
    if (licenseOk(j)) localStorage.setItem(stamp, Date.now());
    else if ("valid" in j) { localStorage.removeItem(CONFIG.storageKey); location.reload(); }
  } catch {}
})();
