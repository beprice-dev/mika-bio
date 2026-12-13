/* Bio inteligente da Mika · motor da página e do chat.
   Não precisa editar este arquivo: dados em js/config.js, falas em js/falas.js.
   Nada é salvo: sem cookies, sem localStorage, sem envio para servidor.

   GANCHO PARA BACKEND (futuro): se existir window.MIKA_CHAT_ADAPTER com
     reply(texto, contexto) -> Promise<{ mensagens:[...], botoes:[...], acao:'telegram'|'instagram'|'compras'|'planner' } | null>
   o chat pergunta a ele primeiro quando a pessoa digita. Se ele devolver null
   ou der erro, o chat usa o acervo de falas. Nunca coloque chave no navegador:
   o adapter deve chamar um servidor seu. */
(() => {
"use strict";
document.documentElement.classList.add("js");
const C = window.MIKA, F = window.MIKA_FALAS;
const $ = s => document.querySelector(s);
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const P = new URLSearchParams(location.search);
const FAST = P.has("rapido");
const wait = ms => new Promise(r => setTimeout(r, RM || FAST ? 0 : ms));
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const icon = n => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("class", "i"); s.setAttribute("aria-hidden", "true"); const u = document.createElementNS("http://www.w3.org/2000/svg", "use"); u.setAttribute("href", "#i-" + n); s.append(u); return s; };
const norm = s => " " + String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9@ ]+/g, " ").replace(/\s+/g, " ").trim() + " ";

/* ================= página ================= */
const setLink = (sel, url) => { const a = $(sel); if (a) a.href = url; };
setLink("#igTop", C.instagram); setLink("#igBtn", C.instagram); setLink("#heroTg", C.telegram); setLink("#tgBtn", C.telegram);
$("#igUser").textContent = C.instagramUser; $("#igFoot").textContent = C.instagramUser;

/* vídeo do topo (em loop; a foto fica de reserva). Começa mudo pra autoplay
   funcionar em todo navegador e libera o áudio (fala dela) no primeiro toque/clique. */
if (C.videoUrl && !RM) {
  const v = el("video", "poster");
  Object.assign(v, {muted: true, loop: true, playsInline: true, autoplay: true, preload: "metadata", poster: C.fotos.topoJpg});
  v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
  v.src = C.videoUrl;
  v.addEventListener("canplay", () => { $("#media").replaceChildren(v); v.play().catch(() => {}); }, {once: true});
  v.load();

  const unmute = () => { v.muted = false; document.removeEventListener("pointerdown", unmute); document.removeEventListener("keydown", unmute); };
  document.addEventListener("pointerdown", unmute, {once: true});
  document.addEventListener("keydown", unmute, {once: true});

  /* botão "Vem falar comigo" e abertura automática só liberam quando a mão dela
     já apareceu apontando pro chat no vídeo (confirmado frame a frame: ~5.3s) */
  const heroCta = $("#heroCta");
  heroCta.disabled = true;
  function onTime() {
    if (v.currentTime < 5.3) return;
    v.removeEventListener("timeupdate", onTime);
    heroCta.disabled = false; heroCta.classList.add("cta-ready");
    if (C.abrirApos > 0 && !P.has("fechado") && !userActed && !open) openChat(true);
  }
  v.addEventListener("timeupdate", onTime);
}

function shopItems() { return (C.ondeEuCompro || []).filter(x => x && x.link && x.marca); }
function shopList(target) {
  target.replaceChildren();
  const items = shopItems();
  if (!items.length) {
    const li = el("li", "soon"); li.append(el("b", "", "Em breve")); li.append(el("span", "", "Tô montando a listinha das minhas marcas favoritas."));
    target.append(li); return;
  }
  items.forEach(x => {
    const li = el("li"), a = el("a");
    a.href = x.link; a.target = "_blank"; a.rel = x.parceiro ? "sponsored noopener" : "noopener";
    const tx = el("span", "tx"); tx.append(el("b", "", x.marca)); if (x.item) tx.append(el("small", "", x.item));
    a.append(tx); if (x.parceiro) a.append(el("span", "tag", "link de parceiro")); a.append(icon("ext"));
    li.append(a); target.append(li);
  });
}
shopList($("#shop"));
if (shopItems().length) $("#compraResumo").textContent = "As marcas e lojas que eu indico.";

/* ================= áudios ================= */
const audioCache = {};
function probeAudio(name) {
  if (audioCache[name]) return audioCache[name];
  const exts = ["m4a", "mp3"];
  audioCache[name] = new Promise(res => {
    let i = 0, done = false;
    const a = new Audio(); a.preload = "metadata";
    const finish = v => { if (!done) { done = true; res(v); } };
    const next = () => { if (i >= exts.length) return finish(null); a.src = (C.pastaAudios || "assets/audio/") + name + "." + exts[i++]; a.load(); };
    a.addEventListener("loadedmetadata", () => finish({src: a.currentSrc || a.src, dur: a.duration}));
    a.addEventListener("error", next);
    setTimeout(() => finish(null), 4000);
    next();
  });
  return audioCache[name];
}
Object.keys(C.audios || {}).forEach(probeAudio);
const fmt = s => !isFinite(s) ? "" : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
let playing = null;
function audioBubble(info, caption) {
  const w = el("div", "aud new"), pl = el("div", "pl"), pb = el("button", "pb"), tr = el("div", "tr"), bar = el("i"), du = el("span", "du", fmt(info.dur));
  const a = new Audio(info.src); a.preload = "metadata";
  pb.type = "button"; pb.setAttribute("aria-label", "Ouvir áudio da Mika (voz sintética)"); pb.append(icon("play"));
  tr.append(bar); pl.append(pb, tr, du); w.append(pl);
  const cap = el("p", "cap"); cap.append(el("span", "vs", "voz sintética"), document.createTextNode(" " + caption)); w.append(cap);
  const sync = () => { pb.replaceChildren(icon(a.paused ? "play" : "pause")); pb.setAttribute("aria-label", a.paused ? "Ouvir áudio da Mika (voz sintética)" : "Pausar áudio"); };
  pb.addEventListener("click", () => { if (a.paused) { if (playing && playing !== a) playing.pause(); playing = a; a.play().catch(() => {}); } else a.pause(); });
  a.addEventListener("play", sync); a.addEventListener("pause", sync);
  a.addEventListener("timeupdate", () => { bar.style.width = (a.duration ? a.currentTime / a.duration * 100 : 0) + "%"; du.textContent = fmt(a.paused && !a.currentTime ? a.duration : a.currentTime); });
  a.addEventListener("ended", () => { bar.style.width = "0%"; du.textContent = fmt(a.duration); });
  tr.addEventListener("click", e => { if (!a.duration) return; const r = tr.getBoundingClientRect(); a.currentTime = (e.clientX - r.left) / r.width * a.duration; });
  return w;
}

/* ================= chat ================= */
const log = $("#log"), body = $("#cbody");
let tok = 0, started = false, lastIntent = null, pending = null;
const lastPick = {}, audioPlayed = new Set(), history = [];
const scroll = () => { body.scrollTop = body.scrollHeight; };
function pick(key) {
  const list = F.assuntos[key].respostas, n = list.length;
  let i = Math.floor(Math.random() * n);
  if (n > 1 && i === lastPick[key]) i = (i + 1 + Math.floor(Math.random() * (n - 1))) % n;
  lastPick[key] = i; return list[i];
}
function bubble(text, who) { const m = el("div", "m new " + who, text); log.append(m); history.push({de: who === "u" ? "visitante" : "mika", texto: text}); scroll(); return m; }
async function typeFor(text, t) {
  const ty = el("div", "typing"); ty.setAttribute("aria-label", "escrevendo"); ty.append(el("span"), el("span"), el("span"));
  log.append(ty); scroll();
  await wait(Math.min(2200, 420 + String(text).length * 26));
  ty.remove(); return t === tok;
}
function actionCard(kind) {
  const w = el("div", kind === "compras" ? "shopc new" : "lk new");
  if (kind === "compras") { const ul = el("ul", "shop"); shopList(ul); w.append(ul); }
  else {
    const a = el("a", "btn " + (kind === "instagram" ? "ghost" : "pri"));
    a.href = kind === "telegram" ? C.telegram : kind === "planner" ? C.planner.link : C.instagram; a.target = "_blank"; a.rel = "noopener";
    a.append(icon(kind === "telegram" ? "tg" : kind === "planner" ? "heart" : "ig"), el("span", "", kind === "telegram" ? "Prévias exclusivas no Telegram" : kind === "planner" ? "Quero meu planner · " + C.planner.preco + " no Pix" : "Seguir " + C.instagramUser));
    a.dataset.kind = kind; w.append(a);
  }
  log.append(w); scroll();
}
function chips(keys) {
  log.querySelectorAll(".act").forEach(x => x.remove());
  const keysOk = (keys || F.menu).filter(k => F.botoes[k] && (F.assuntos[k] || k === "inicio"));
  if (!keysOk.length) return;
  const w = el("div", "act new");
  keysOk.forEach(k => { const b = el("button", "chip", F.botoes[k]); b.type = "button"; b.dataset.go = k; w.append(b); });
  log.append(w); scroll();
}
async function speak(msgs, {audio, acao, botoes} = {}) {
  const t = ++tok;
  log.querySelectorAll(".act").forEach(x => x.remove());
  for (let i = 0; i < msgs.length; i++) {
    if (!(await typeFor(msgs[i], t))) return;
    bubble(msgs[i], "b");
    if (i === 0 && audio) {
      const info = await probeAudio(audio);
      if (t !== tok) return;
      if (info && C.audios[audio]) { await wait(300); log.append(audioBubble(info, C.audios[audio])); scroll(); }
    }
    await wait(180);
  }
  if (t !== tok) return;
  if (acao) { await wait(200); actionCard(acao); }
  chips(botoes);
}
function sayIntent(key) {
  const a = F.assuntos[key] || F.assuntos.fallback;
  let audio = null;
  if (a.audio && !audioPlayed.has(a.audio)) { audio = a.audio; audioPlayed.add(a.audio); }
  lastIntent = key; pending = a.pergunta || null;
  return speak(pick(F.assuntos[key] ? key : "fallback"), {audio, acao: a.acao, botoes: a.botoes});
}
function match(text) {
  const n = norm(text);
  for (const key of F.prioridade) {
    const a = F.assuntos[key]; if (!a || !a.palavras) continue;
    for (const raw of a.palavras) {
      const kw = norm(raw).trim(); if (!kw) continue;
      const hit = kw.length <= 4 && !kw.includes(" ") ? n.includes(" " + kw + " ") : n.includes(" " + kw);
      if (hit) return key;
    }
  }
  return null;
}
async function userText(text) {
  text = String(text).trim().slice(0, 300); if (!text) return;
  bubble(text, "u");
  const ad = window.MIKA_CHAT_ADAPTER;
  if (ad && typeof ad.reply === "function") {
    try {
      const r = await ad.reply(text, {historico: history.slice(-20), ultimoAssunto: lastIntent, assuntoSugerido: match(text)});
      if (r && Array.isArray(r.mensagens) && r.mensagens.length) { lastIntent = "adapter"; pending = null; return speak(r.mensagens.map(String), {acao: r.acao, botoes: r.botoes}); }
    } catch (e) { /* cai para o acervo */ }
  }
  let key = match(text);
  if (!key && pending) key = pending;
  return sayIntent(key || "fallback");
}
function go(key, label) {
  if (label) bubble(label, "u");
  return sayIntent(key);
}

/* ================= janela (igual à bio da May) ================= */
let open = false, lockY = 0, lastFocus = null, closeTimer = 0, userActed = false;
const ov = $("#chatov"), box = $("#chat"), page = $("#page");
const isPhone = () => matchMedia("(max-width: 699px)").matches;
function syncLauncher() { const l = $("#launcher"); $("#launcherlbl").textContent = started ? "Continuar conversa" : "Fala comigo"; l.setAttribute("aria-expanded", String(open)); l.hidden = open; }
function openChat(auto, first) {
  if (open) { if (first) go(first[0], first[1]); return; }
  clearTimeout(closeTimer); if (auto !== true) userActed = true;
  lastFocus = document.activeElement; open = true;
  ov.hidden = false; ov.setAttribute("aria-hidden", "false");
  if (isPhone()) { lockY = scrollY; document.documentElement.classList.add("chat-open"); document.body.classList.add("chat-open"); document.body.style.top = `-${lockY}px`; }
  page.setAttribute("inert", ""); $("#launcher").setAttribute("inert", "");
  void ov.offsetWidth; ov.classList.add("open");
  if (auto !== true) $("#chatclose").focus({preventScroll: true});
  const wasStarted = started; started = true; syncLauncher();
  if (!wasStarted) sayIntent("inicio").then(() => { if (first) go(first[0], first[1]); });
  else if (first) go(first[0], first[1]);
}
function closeChat() {
  if (!open) return;
  open = false; ov.classList.remove("open"); ov.setAttribute("aria-hidden", "true");
  page.removeAttribute("inert"); $("#launcher").removeAttribute("inert");
  if (document.body.classList.contains("chat-open")) { document.documentElement.classList.remove("chat-open"); document.body.classList.remove("chat-open"); document.body.style.top = ""; scrollTo(0, lockY); }
  if (playing) playing.pause();
  syncLauncher();
  closeTimer = setTimeout(() => { if (!open) ov.hidden = true; }, 420);
  const l = $("#launcher"); (lastFocus && lastFocus !== document.body && document.contains(lastFocus) ? lastFocus : l).focus({preventScroll: true});
}

document.addEventListener("click", e => {
  const c = e.target.closest("[data-go]"); if (!c) return;
  const key = c.dataset.go;
  if (c.closest("#log")) { c.closest(".act").remove(); if (key === "inicio") { bubble(c.textContent, "u"); sayIntent("inicio"); } else go(key, c.textContent); return; }
  userActed = true; openChat(false, [key, F.botoes[key] || null]);
});
$("#heroCta").addEventListener("click", () => openChat());
$("#launcher").addEventListener("click", () => openChat());
$("#chatclose").addEventListener("click", closeChat);
ov.addEventListener("click", e => { if (e.target === ov) closeChat(); });
$("#inbar").addEventListener("submit", e => { e.preventDefault(); const i = $("#msg"); const v = i.value; i.value = ""; userText(v); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && open) { e.preventDefault(); closeChat(); return; }
  if (e.key !== "Tab" || !open) return;
  const list = [...box.querySelectorAll("a[href],button:not([disabled]),input")].filter(x => x.offsetParent !== null);
  if (!list.length) return;
  const f = list[0], l = list[list.length - 1];
  if (e.shiftKey && document.activeElement === f) { e.preventDefault(); l.focus(); }
  else if (!e.shiftKey && document.activeElement === l) { e.preventDefault(); f.focus(); }
});

syncLauncher();
$("#launcher").hidden = false;
if (C.abrirApos > 0 && !P.has("fechado")) setTimeout(() => { if (!userActed && !open) openChat(true); }, FAST ? 50 : C.abrirApos);

window.__mika = {get open() { return open; }, openChat, closeChat, userText, match, get history() { return history.slice(); }};
})();
