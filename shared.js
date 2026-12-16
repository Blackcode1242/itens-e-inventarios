export const BASE = new URL("./", import.meta.url).href;
export const K_LISTA = "com.inventario.mestre/lista";
export const CH_ANUNCIO = "com.inventario.mestre/anuncio";
export const CH_BACKPACK_DELIVERY = "com.inventario.mestre/backpack-delivery";
export const MODAL_ANUNCIO = "com.inventario.mestre/anuncio-modal";
export const K_TEMA = "com.inventario.mestre/tema";
// Legado: guardava os inventários das entregas diretas (função removida na 2.2).
// Só é lido para o mestre poder limpar o espaço que ainda ocupa na sala.
export const K_PERS = "com.inventario.mestre/pers";

/* Nomes sugeridos para campos personalizados (o mestre edita na aba ⚙) */
export const SUGESTOES = ["Dano", "Alcance", "Munição", "Efeito especial", "Resistência", "Preço", "Tipo", "Raridade"];

/* ---------- campos personalizados ---------- */
export function limparCampos(arr) {
  return (Array.isArray(arr) ? arr : [])
    .map(c => Array.isArray(c) ? [String(c[0] ?? "").trim().slice(0, 40), String(c[1] ?? "").trim().slice(0, 200)] : null)
    .filter(c => c && c[0]).slice(0, 30);
}

/* Converte itens antigos (tipo, raridade, valor, tags, contador, props) para o modelo novo.
   Nada se perde: os campos removidos do formulário viram campos personalizados. */
export function migrarItem(i) {
  if (!i || typeof i !== "object" || !i.nome) return null;
  if (i.v >= 2) return i;
  if (i.categoria !== undefined && !i.raridade) i.raridade = "Cat. " + (["0", "I", "II", "III", "IV"][i.categoria] ?? "0");
  const campos = limparCampos(i.campos || i.props);
  const tem = n => campos.some(c => c[0].toLowerCase() === n.toLowerCase());
  const add = (n, v) => { v = String(v ?? "").trim(); if (v && !tem(n)) campos.push([n, v]); };
  add("Tipo", i.tipo); add("Raridade", i.raridade); add("Preço", i.valor);
  if ((i.tags || []).length) add("Tags", i.tags.join(", "));
  if (i.max) add(i.rot || "Usos", `${i.at ?? i.max}/${i.max}`);
  const o = { id: i.id, v: 2, nome: i.nome, descricao: i.descricao || "", notas: i.notas || "",
    qtd: Math.max(1, i.qtd || 1), peso: i.peso || 0, campos: limparCampos(campos), img: i.img || "", secreto: !!i.secreto };
  if (i.icone) o.icone = i.icone;
  if (i.tema) { o.tema = i.tema; if (i.tb) o.tb = i.tb; }
  return o;
}

/* ---------- temas do anúncio ---------- */
export const FONTES = {
  "Clássica": "Georgia,'Times New Roman',serif",
  "Manuscrita": "'Segoe Script','Brush Script MT','Comic Sans MS',cursive",
  "Gótica": "'Old English Text MT','Palatino Linotype',Georgia,serif",
  "Tecnológica": "'Lucida Console',Consolas,monospace",
  "Máquina de escrever": "'Courier New',Courier,monospace",
  "Moderna": "system-ui,sans-serif",
  "Condensada": "'Arial Narrow','Roboto Condensed',sans-serif",
  "Impacto": "Impact,'Arial Narrow',sans-serif"
};
export const MOLDURAS = ["nenhuma", "linha", "dupla", "pontilhada", "grossa"];
export const TAMANHOS = { "Pequeno": 0.8, "Médio": 1, "Grande": 1.3 };
export const ALINHAR = { "Justificado": "justify", "Centralizado": "center", "Esquerda": "left" };

const BASE_T = { bg: "#161824", bg2: "#04050a", txt: "#ffffff", acc: "#ffffff", fonteT: "Clássica", fonteD: "Clássica", moldura: "nenhuma",
  vinheta: 0, brilho: false, tremor: false, scan: false, fundoImg: "", pulso: false, grao: false, painel: false, caixaAlta: true, tamT: "Médio", alinhar: "Justificado" };
const T = o => ({ ...BASE_T, ...o });
export const TEMAS = {
  "Padrão": T({}),
  "Pergaminho": T({ bg: "#d9c49a", bg2: "#a8895a", txt: "#3b2614", acc: "#7a4a1d", fonteT: "Gótica", moldura: "dupla", vinheta: 45 }),
  "Neon": T({ bg: "#0a0620", bg2: "#000000", txt: "#e6fbff", acc: "#00e5ff", fonteT: "Tecnológica", fonteD: "Tecnológica", moldura: "linha", vinheta: 20, brilho: true, scan: true }),
  "Terror": T({ bg: "#2a0a0a", bg2: "#000000", txt: "#e8dcd0", acc: "#b01818", fonteT: "Máquina de escrever", fonteD: "Máquina de escrever", moldura: "linha", vinheta: 80, tremor: true }),
  "Arcano": T({ bg: "#1a0b33", bg2: "#05010f", txt: "#f3e9ff", acc: "#c78bff", fonteT: "Manuscrita", moldura: "dupla", vinheta: 40, brilho: true, pulso: true, alinhar: "Centralizado" }),
  "Cyberpunk": T({ bg: "#12031f", bg2: "#000000", txt: "#fff7a8", acc: "#ff2bd6", fonteT: "Impacto", fonteD: "Tecnológica", moldura: "linha", vinheta: 30, brilho: true, scan: true, painel: true, alinhar: "Esquerda" }),
  "Militar": T({ bg: "#262b1f", bg2: "#0c0e09", txt: "#d8dcc4", acc: "#9aa65a", fonteT: "Máquina de escrever", fonteD: "Máquina de escrever", moldura: "pontilhada", vinheta: 35, grao: true, painel: true, alinhar: "Esquerda" }),
  "Paranormal": T({ bg: "#120a1c", bg2: "#000000", txt: "#e4dcf0", acc: "#8a5cff", fonteT: "Gótica", fonteD: "Máquina de escrever", vinheta: 70, grao: true, tremor: true, pulso: true }),
  "Documento": T({ bg: "#e9e4d4", bg2: "#c9c0a4", txt: "#2a2a2a", acc: "#8a1f1f", fonteT: "Máquina de escrever", fonteD: "Máquina de escrever", moldura: "linha", vinheta: 25, grao: true, alinhar: "Esquerda" }),
  "Tesouro": T({ bg: "#2b1d05", bg2: "#0d0800", txt: "#fff1c9", acc: "#ffc83d", moldura: "dupla", vinheta: 40, brilho: true, alinhar: "Centralizado" })
};

export function limparTema(t) {
  const b = BASE_T, o = {}; t = t || {};
  for (const k of ["bg", "bg2", "txt", "acc"]) o[k] = /^#[0-9a-f]{6}$/i.test(t[k]) ? t[k] : b[k];
  for (const k of ["fonteT", "fonteD"]) o[k] = FONTES[t[k]] ? t[k] : b[k];
  o.moldura = MOLDURAS.includes(t.moldura) ? t.moldura : b.moldura;
  o.vinheta = Math.min(100, Math.max(0, +t.vinheta || 0));
  for (const k of ["brilho", "tremor", "scan", "pulso", "grao", "painel"]) o[k] = !!t[k];
  o.caixaAlta = t.caixaAlta === undefined ? b.caixaAlta : !!t.caixaAlta;
  o.tamT = TAMANHOS[t.tamT] ? t.tamT : b.tamT;
  o.alinhar = ALINHAR[t.alinhar] ? t.alinhar : b.alinhar;
  o.fundoImg = /^https:\/\//.test(t.fundoImg) ? t.fundoImg : "";
  return o;
}
/* Só as diferenças em relação ao tema Padrão: economiza espaço na sala (limparTema recompõe o resto). */
export function temaDiff(t) {
  const l = limparTema(t), o = {};
  for (const k of Object.keys(BASE_T)) if (l[k] !== BASE_T[k]) o[k] = l[k];
  return o;
}

const GRAO = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .3 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

export function aplicarTema(t) {
  t = limparTema(t);
  const set = (k, v) => document.documentElement.style.setProperty(k, v);
  const img = t.fundoImg ? `url("${t.fundoImg.replace(/["()\\]/g, "")}")` : "none";
  const bordas = { linha: `2px solid ${t.acc}`, dupla: `5px double ${t.acc}`, pontilhada: `3px dotted ${t.acc}`, grossa: `8px solid ${t.acc}` };
  set("--t-bg", t.bg); set("--t-bg2", t.bg2); set("--t-txt", t.txt); set("--t-acc", t.acc);
  set("--t-ft", FONTES[t.fonteT]); set("--t-fd", FONTES[t.fonteD]);
  set("--fundoImg", img); set("--ov-a", t.fundoImg ? "55%" : "94%");
  set("--t-borda", bordas[t.moldura] || "0");
  set("--t-vig", String(t.vinheta / 100));
  set("--t-scan", t.scan ? "repeating-linear-gradient(0deg, rgba(255,255,255,.05) 0 1px, transparent 1px 3px)" : "none");
  set("--t-grao", t.grao ? GRAO : "none");
  set("--t-sombra", t.brilho ? `0 0 10px ${t.acc}, 0 0 30px ${t.acc}` : "0 2px 18px rgba(0,0,0,.6)");
  set("--t-up", t.caixaAlta ? "uppercase" : "none");
  set("--t-fs", String(TAMANHOS[t.tamT]));
  set("--t-al", ALINHAR[t.alinhar]);
  set("--t-painel", t.painel ? "color-mix(in srgb, var(--t-txt) 12%, transparent)" : "transparent");
  set("--t-pad", t.painel ? "10px 14px" : "0 6px");
  document.documentElement.classList.toggle("tremor", t.tremor);
  document.documentElement.classList.toggle("pulso", t.pulso);
}
export const CFG_PADRAO = { sugestoes: [...SUGESTOES], duracao: 8, tema: TEMAS["Padrão"], temas: {} };

export const metaTexto = it => [it.peso ? "Peso " + String(it.peso).replace(".", ",") : "", it.qtd > 1 ? "×" + it.qtd : ""].filter(Boolean).join(" · ");
export const detalhesHTML = it => (it.campos || it.props || []).map(p => `<div class="pr"><span>${esc(p[0])}</span>${p[1] ? "<b>" + esc(p[1]) + "</b>" : ""}</div>`).join("");
export const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* Mantém só negrito, itálico e quebras de linha. */
export function sanitize(html) {
  const doc = new DOMParser().parseFromString("<body>" + (html || "") + "</body>", "text/html");
  const out = [];
  const termBr = () => out.length && out[out.length - 1] === "<br>";
  (function walk(node) {
    node.childNodes.forEach(n => {
      if (n.nodeType === 3) { out.push(esc(n.nodeValue)); return; }
      if (n.nodeType !== 1) return;
      const t = n.tagName.toLowerCase();
      const fw = n.style && n.style.fontWeight;
      const negrito = t === "b" || t === "strong" || fw === "bold" || parseInt(fw, 10) >= 600;
      const italico = t === "i" || t === "em" || (n.style && n.style.fontStyle === "italic");
      if (t === "script" || t === "style") return;
      if (t === "br") { out.push("<br>"); return; }
      if (t === "div" || t === "p") { if (out.length && !termBr()) out.push("<br>"); walk(n); return; }
      if (negrito) out.push("<b>");
      if (italico) out.push("<i>");
      walk(n);
      if (italico) out.push("</i>");
      if (negrito) out.push("</b>");
    });
  })(doc.body);
  return out.join("").replace(/(<br>)+$/, "");
}

export function htmlParaTexto(html) {
  const d = document.createElement("div");
  d.innerHTML = (html || "").replace(/<br\s*\/?>/gi, "\n");
  return d.textContent;
}

export async function copiarTexto(texto) {
  try { await navigator.clipboard.writeText(texto); return true; } catch (e) {}
  const t = document.createElement("textarea");
  t.value = texto; t.style.cssText = "position:fixed;left:-9999px;top:0";
  document.body.appendChild(t); t.select();
  let ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
  t.remove(); return ok;
}

/* Copia mantendo o negrito (text/html + text/plain). */
export async function copiarRico(html) {
  const limpo = sanitize(html);
  const plano = htmlParaTexto(limpo);
  try {
    await navigator.clipboard.write([new ClipboardItem({
      "text/html": new Blob([limpo], { type: "text/html" }),
      "text/plain": new Blob([plano], { type: "text/plain" })
    })]);
    return true;
  } catch (e) {}
  // Plano B: seleciona um trecho renderizado e copia (também preserva a formatação)
  const d = document.createElement("div");
  d.innerHTML = limpo;
  d.style.cssText = "position:fixed;left:-9999px;top:0;white-space:pre-wrap";
  document.body.appendChild(d);
  const r = document.createRange(); r.selectNodeContents(d);
  const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  let ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
  s.removeAllRanges(); d.remove(); return ok;
}

export function holoHTML(src) {
  const s = esc(src);
  return `<div class="holo"><div class="holo-in"><img class="h-base" src="${s}" alt="" draggable="false"><img class="h-glow" src="${s}" alt="" draggable="false"></div></div>`;
}

export function initHolo(holo) {
  const inner = holo.querySelector(".holo-in");
  const reset = () => {
    holo.classList.remove("ativo"); holo.classList.add("solto");
    ["--rx", "--ry", "--mx", "--my", "--hue"].forEach(v => inner.style.removeProperty(v));
  };
  const mover = e => {
    const r = holo.getBoundingClientRect();
    const px = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
    const py = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
    holo.classList.add("ativo"); holo.classList.remove("solto");
    inner.style.setProperty("--ry", ((px - 0.5) * 34).toFixed(1));
    inner.style.setProperty("--rx", ((0.5 - py) * 34).toFixed(1));
    inner.style.setProperty("--mx", (px * 100).toFixed(1));
    inner.style.setProperty("--my", (py * 100).toFixed(1));
    inner.style.setProperty("--hue", (px * 140 - 30).toFixed(0));
  };
  holo.addEventListener("pointermove", mover);
  holo.addEventListener("pointerdown", e => { try { holo.setPointerCapture(e.pointerId); } catch (_) {} mover(e); });
  holo.addEventListener("pointerleave", reset);
  holo.addEventListener("pointerup", e => { if (e.pointerType !== "mouse") reset(); });
  holo.addEventListener("pointercancel", reset);
}
