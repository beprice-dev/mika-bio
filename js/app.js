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
let tok = 0, started = false, lastIntent = null, pending = null, lastUserText = "";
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
  else if (kind === "planner_pers" && C.plannerPersonalizado.worker) {
    const b = el("button", "btn pri");
    b.type = "button"; b.dataset.kind = kind;
    b.append(icon("heart"), el("span", "", "Montar o planner dela · " + C.plannerPersonalizado.preco + " no Pix"));
    b.addEventListener("click", () => abrirPixPersonalizado());
    w.append(b);
  }
  else if (kind === "planner" && C.planner.worker) {
    /* Pix dentro da conversa (abrirPixNoChat, no fim deste arquivo):
       botão, não link — a cliente não sai do chat pra pagar. */
    const b = el("button", "btn pri");
    b.type = "button"; b.dataset.kind = kind;
    b.append(icon("heart"), el("span", "", "Quero meu planner · " + C.planner.preco + " no Pix"));
    b.addEventListener("click", () => abrirPixNoChat());
    w.append(b);
  }
  else {
    const a = el("a", "btn " + (kind === "instagram" ? "ghost" : "pri"));
    a.href = kind === "telegram" ? C.telegram : kind === "planner" ? C.planner.link : kind === "brinde" ? C.planner.brinde : C.instagram; a.target = "_blank"; a.rel = "noopener";
    if (kind === "brinde") a.setAttribute("download", "");
    a.append(icon(kind === "telegram" ? "tg" : (kind === "planner" || kind === "brinde") ? "heart" : "ig"), el("span", "", kind === "telegram" ? "Prévias exclusivas no Telegram" : kind === "planner" ? "Quero meu planner · " + C.planner.preco + " no Pix" : kind === "brinde" ? "🎁 Baixar meu presente de fim de ano (PDF)" : "Seguir " + C.instagramUser));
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
function imageStrip(srcs) {
  const w = el("div", "imgs new");
  srcs.forEach(src => { const a = el("a"); a.href = src; a.target = "_blank"; a.rel = "noopener";
    const im = el("img"); im.src = src; im.alt = "Página do Planner Princípios da Minha Mãe"; im.loading = "lazy";
    a.append(im); w.append(a); });
  log.append(w); scroll();
}
async function speak(msgs, {audio, acao, botoes, imagens} = {}) {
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
  if (imagens && imagens.length) { await wait(200); imageStrip(imagens); }
  if (acao) { await wait(200); actionCard(acao); }
  chips(botoes);
}
function sayIntent(key) {
  const a = F.assuntos[key] || F.assuntos.fallback;
  let audio = null;
  if (a.audio && !audioPlayed.has(a.audio)) { audio = a.audio; audioPlayed.add(a.audio); }
  lastIntent = key; pending = a.pergunta || null;
  const espelho = (lastUserText || "").slice(0, 60);
  const msgs = pick(F.assuntos[key] ? key : "fallback").map(m => m.replace("{resposta}", espelho || "isso aí"));
  return speak(msgs, {audio, acao: a.acao, botoes: a.botoes, imagens: a.imagens});
}
/* Intent matching próprio (sem dependência; avaliado Fuse.js ~6,8kb gzip,
   mas aqui bastam ~70 linhas): pontuação por frase/palavra, fuzzy leve
   (Levenshtein <=1 em palavra >=5 letras), negação e contexto. */
const STOP = new Set("a o e de da do das dos em no na nos nas pra para por com sem que eu voce vc me te se um uma uns umas meu minha seu sua isso esse essa este esta ai aqui la ja mais muito".split(" "));
const tokens = n => n.trim().split(" ").filter(w => w && !STOP.has(w));
function lev1(a, b) { /* distância <= 1 */
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, d = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; }
    else { if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
  }
  return d + (a.length - i) + (b.length - j) <= 1;
}
const plannerCtx = () => !!lastIntent && lastIntent.startsWith("planner");
function match(text) {
  const n = norm(text), toks = tokens(n);
  const neg = /\b(nao|nunca|sem)\b[^.]{0,24}\b(telegram|previa|grupo|vip)\b/.test(n);
  let best = null, bestScore = 0;
  for (const key of F.prioridade) {
    const a = F.assuntos[key]; if (!a || !a.palavras) continue;
    if (neg && (key === "previas" || key === "preco" || key === "encontro")) continue;
    /* compradora no assunto planner nunca é desviada */
    if (plannerCtx() && ["previas", "preco", "gostos", "encontro", "compras"].includes(key)
        && !/telegram|previa|grupo|vip/.test(n)) continue;
    let score = 0;
    for (const raw of a.palavras) {
      const kw = norm(raw).trim(); if (!kw) continue;
      if (kw.includes(" ")) { if (n.includes(" " + kw + " ") || n.includes(" " + kw)) score += 10 + kw.length; }
      else if (kw.length <= 4) { if (n.includes(" " + kw + " ")) score += 6; }
      else {
        for (const t of toks) {
          if (t === kw || t.startsWith(kw)) { score += 8; break; }
          if (t.length >= 5 && lev1(t, kw)) { score += 5; break; }
        }
      }
    }
    if (plannerCtx() && key.startsWith("planner")) score *= 1.5;
    if (score > bestScore) { bestScore = score; best = key; }
  }
  return bestScore >= 5 ? best : null;
}
async function userText(text) {
  text = String(text).trim().slice(0, 300); if (!text) return;
  lastUserText = text;
  bubble(text, "u");
  const ad = window.MIKA_CHAT_ADAPTER;
  if (ad && typeof ad.reply === "function") {
    try {
      const r = await ad.reply(text, {historico: history.slice(-20), ultimoAssunto: lastIntent, assuntoSugerido: match(text)});
      if (r && Array.isArray(r.mensagens) && r.mensagens.length) { lastIntent = "adapter"; pending = null; return speak(r.mensagens.map(String), {acao: r.acao, botoes: r.botoes}); }
    } catch (e) { /* cai para o acervo */ }
  }
  let key = match(text);
  const isQuestion = text.includes("?") || /^(como|quanto|quantas|qual|quais|onde|quando|por ?que|o que|tem|da pra|posso|aceita|serve|e digital|e fisico)\b/i.test(norm(text).trim());
  if (!key && pending && !isQuestion && text.length <= 80) key = pending;
  if (!key && plannerCtx()) key = "planner_fallback";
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

/* ================= Pix dentro da conversa (modelo Match) =================
   Colado de mika-worker/chat-patch/pix-no-chat.js. Fica DENTRO do IIFE
   (usa C, el, log e scroll daqui); fora dele quebraria. O actionCard do
   planner chama abrirPixNoChat() quando C.planner.worker está preenchido;
   sem worker, o botão volta a ser o link Asaas (reserva). */
function abrirPixNoChat(produto) {
  const pers = produto === 'personalizado';
  const cfg = pers ? C.plannerPersonalizado : C.planner;
  const base = (cfg.worker || "").replace(/\/$/, "");
  if (!base) { window.open(C.planner.link, "_blank", "noopener"); return; }
  const aberta = log.querySelector(".pixbox");
  if (aberta) { aberta.scrollIntoView({block: "center"}); return; }
  const w = el("div", "lk new pixbox");
  w.style.cssText = "width:min(330px,88%)";
  w.innerHTML = `
    <p style="margin:0 0 8px">${pers ? "Me conta dela pra eu montar o planner só pra ela 💌" : "Pra eu te entregar aqui mesmo, me passa rapidinho:"}</p>
    ${pers ? `<input class="pix-mae" placeholder="Nome da sua mãe (vai na capa)" style="width:100%;margin:4px 0;padding:10px;border-radius:10px;border:1px solid #ccc;box-sizing:border-box">
    <textarea class="pix-dedicatoria" placeholder="Sua dedicatória pra ela (opcional)" rows="2" style="width:100%;margin:4px 0;padding:10px;border-radius:10px;border:1px solid #ccc;box-sizing:border-box"></textarea>
    <select class="pix-devocional" style="width:100%;margin:4px 0;padding:10px;border-radius:10px;border:1px solid #ccc;box-sizing:border-box">
      <option value="sem">Sem devocional</option><option value="com">Com devocional</option>
    </select>
    <label style="display:block;margin:6px 0">Foto de vocês (opcional) <input class="pix-foto" type="file" accept="image/*" style="width:100%"></label>` : ""}
    <input class="pix-nome" placeholder="Seu nome completo" autocomplete="name" style="width:100%;margin:4px 0;padding:10px;border-radius:10px;border:1px solid #ccc;box-sizing:border-box">
    <input class="pix-email" placeholder="Seu e-mail" type="email" autocomplete="email" style="width:100%;margin:4px 0;padding:10px;border-radius:10px;border:1px solid #ccc;box-sizing:border-box">
    <input class="pix-cpf" placeholder="Seu CPF (só números)" inputmode="numeric" style="width:100%;margin:4px 0;padding:10px;border-radius:10px;border:1px solid #ccc;box-sizing:border-box">
    <small>O CPF é exigido pelo banco pra gerar o Pix. O pagamento sai em nome da minha empresa, Price Digital.</small>
    <button class="btn pri pix-gerar" type="button" style="width:100%;margin-top:8px">Gerar meu Pix · ${cfg.preco}</button>
    <p class="pix-erro" style="color:#b00;margin:6px 0 0"></p>`;
  log.append(w); scroll();
  w.querySelector(".pix-gerar").addEventListener("click", async (ev) => {
    const btn = ev.currentTarget, erro = w.querySelector(".pix-erro");
    btn.disabled = true; btn.textContent = "Gerando seu Pix…"; erro.textContent = "";
    try {
      const r = await fetch(base + "/api/pedido", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify(await (async () => {
          const dados = { nome: w.querySelector(".pix-nome").value, email: w.querySelector(".pix-email").value, cpf: w.querySelector(".pix-cpf").value, produto: pers ? "personalizado" : "planner" };
          if (pers) {
            dados.mae = w.querySelector(".pix-mae").value;
            dados.dedicatoria = w.querySelector(".pix-dedicatoria").value;
            dados.devocional = w.querySelector(".pix-devocional").value;
            const f = w.querySelector(".pix-foto").files[0];
            if (f && f.size <= 1500000) { dados.fotoNome = f.name; dados.fotoBase64 = await new Promise(res => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1] || ""); r.readAsDataURL(f); }); }
            else if (f) dados.fotoNome = f.name + " (enviar no Instagram)";
          }
          return dados;
        })()) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.erro === "cpf" ? "Confere o CPF pra mim? Parece incompleto." : j.erro === "mae" ? "Me conta o nome da sua mãe, amor? Vai na capa 💌" : j.erro === "dados" ? "Faltou nome ou e-mail, amor." : j.erro === "limite" ? "Muita tentativa seguida, amor. Espera um pouquinho e tenta de novo?" : "Deu um probleminha aqui. Tenta de novo?");
      w.innerHTML = `
        <p style="margin:0 0 8px">Prontinho! Paga aqui mesmo, sem sair da nossa conversa 💌</p>
        <img alt="QR Code Pix" style="width:220px;max-width:100%;border-radius:12px" src="data:image/png;base64,${j.qr}">
        <button class="btn pri pix-copiar" type="button" style="width:100%;margin-top:8px">Copiar código Pix</button>
        <p class="pix-status" style="margin:8px 0 0">${pers ? "Assim que o Pix cair, eu começo o dela e te entrego em até 24 horas. Fica nesta tela, tá?" : "Assim que o Pix cair, eu te entrego o planner aqui. Fica nesta tela, tá?"}</p>`;
      scroll();
      w.querySelector(".pix-copiar").addEventListener("click", async (e2) => {
        try { await navigator.clipboard.writeText(j.payload); e2.currentTarget.textContent = "Código copiado ✓"; } catch { prompt("Copia o código Pix:", j.payload); }
      });
      const t0 = Date.now();
      const poll = async () => {
        const st = w.querySelector(".pix-status");
        if (!st) return;
        if (Date.now() - t0 > 30 * 60e3) { st.textContent = "O Pix expirou. Toca de novo no planner que eu gero outro pra você."; w.classList.remove("pixbox"); return; }
        try {
          const s = await (await fetch(`${base}/api/status?id=${j.id}&t=${j.token}`)).json();
          if (s.status === "pago" && pers) {
            w.innerHTML = `<p style="margin:0">Recebi! 🎉 Já vou montar o planner da sua mãe com todo carinho. Te entrego em até 24 horas no e-mail que você deixou. Qualquer coisinha, me chama no Instagram ${C.instagramUser} 💌</p>`;
            scroll(); return;
          }
          if (s.status === "pago" && s.pdf) {
            w.innerHTML = `<p style="margin:0 0 8px">Recebi! 🎉 Seu planner chegou, amor. Baixa aqui e guarda com carinho:</p>
              <a class="btn pri" style="width:100%;box-sizing:border-box" href="${base}${s.pdf}" target="_blank" rel="noopener" download>📥 Baixar meu planner (PDF)</a>
              <p style="margin:8px 0 0">Ele também fica neste link. Qualquer dúvida, me chama no Instagram ${C.instagramUser}.</p>`;
            scroll(); return;
          }
        } catch {}
        setTimeout(poll, 4000);
      };
      poll();
    } catch (e) {
      erro.textContent = /^(Confere|Faltou|Muita|Deu um|Me conta)/.test(e.message || "") ? e.message : "Deu um probleminha aqui. Tenta de novo?";
      btn.disabled = false; btn.textContent = "Gerar meu Pix · " + cfg.preco;
    }
  });
}

const abrirPixPersonalizado = () => abrirPixNoChat('personalizado');
window.__mika = {get open() { return open; }, openChat, closeChat, userText, match, actionCard, abrirPixNoChat, abrirPixPersonalizado, get history() { return history.slice(); }};
})();
