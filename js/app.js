'use strict';

// Impede que outro site carregue esta página dentro de um iframe (clickjacking).
if (window.top !== window.self) {
  try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.hidden = true; }
}

// Só aceita links https:// (bloqueia javascript:, data:, http: etc.).
function linkSeguro(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' ? u.href : null;
  } catch (e) { return null; }
}

// Só aceita fotos da própria pasta img/.
function fotoSegura(caminho) {
  return /^img\/[\w.-]+\.(webp|png|jpe?g|avif)$/i.test(caminho || '') ? caminho : null;
}

const lista = document.getElementById('lista');
const busca = document.getElementById('q');

// Monta elementos sem innerHTML: qualquer texto entra como texto puro.
function el(tag, attrs, ...filhos) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k === 'class') n.className = v; else n.setAttribute(k, v);
  }
  for (const f of filhos) if (f != null) n.append(f);
  return n;
}

function cardProduto(p) {
  const src = fotoSegura(p.foto);
  const foto = el('div', { class: 'foto' },
    src ? el('img', { src, alt: p.nome, loading: 'lazy' }) : null,
    p.selo ? el('span', { class: 'selo' }, p.selo) : null);
  const lojas = el('div', { class: 'lojas' });
  p.lojas.forEach((l, i) => {
    const href = l.link ? linkSeguro(l.link) : null;
    if (href) {
      lojas.append(el('a', {
        class: 'btn' + (i > 0 ? ' secundario' : ''),
        href, target: '_blank', rel: 'sponsored noopener noreferrer'
      }, l.nome));
    } else {
      lojas.append(el('span', { class: 'btn breve' }, l.nome.replace(/^Ver (na|no) /, '') + ' · em breve'));
    }
  });
  return el('div', { class: 'produto' }, foto, el('h3', {}, p.nome), lojas);
}

function cardVideo(v) {
  const video = v.video ? linkSeguro(v.video) : null;
  return el('article', { class: 'video' },
    el('h2', {}, v.titulo),
    el('p', { class: 'data' }, v.data),
    video ? el('a', { class: 'assistir', href: video, target: '_blank', rel: 'noopener noreferrer' }, '▶ Assistir ao vídeo') : null,
    el('div', { class: 'produtos' }, ...v.produtos.map(cardProduto)));
}

function render() {
  const termo = busca.value.trim().toLowerCase().slice(0, 80);
  lista.replaceChildren();
  const filtrados = VIDEOS.filter(v => !termo ||
    v.titulo.toLowerCase().includes(termo) ||
    v.produtos.some(p => p.nome.toLowerCase().includes(termo)));
  if (!filtrados.length) {
    lista.append(el('p', { class: 'vazio' }, 'Nenhum produto encontrado. Tenta outro nome!'));
    return;
  }
  filtrados.forEach((v, i) => {
    if (!termo && i === 0) lista.append(el('p', { class: 'rotulo' }, 'ÚLTIMO VÍDEO'));
    if (!termo && i === 1) lista.append(el('p', { class: 'rotulo' }, 'VÍDEOS ANTERIORES'));
    lista.append(cardVideo(v));
  });
}

busca.addEventListener('input', render);
render();
