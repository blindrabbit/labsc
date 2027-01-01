(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const EN = document.documentElement.lang === 'en';
  const norm = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  let toastTimer = null;
  const toast = msg => {
    const t = $('.toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('on'), 2000);
  };

  // tema claro / escuro
  const temaBtn = $('.tema-btn');
  const atualizaTemaUI = () => {
    const escuro = document.documentElement.dataset.tema === 'escuro';
    temaBtn?.setAttribute('aria-pressed', String(escuro));
    const metaCor = $('meta[name="theme-color"]');
    if (metaCor) metaCor.setAttribute('content', escuro ? '#0e1411' : '#1f6f3a');
  };
  atualizaTemaUI();
  temaBtn?.addEventListener('click', () => {
    const atual = document.documentElement.dataset.tema || 'claro';
    const novo = atual === 'escuro' ? 'claro' : 'escuro';
    document.documentElement.dataset.tema = novo;
    localStorage.setItem('tema', novo);
    atualizaTemaUI();
  });

  // menu no celular
  const mb = $('.menu-btn');
  const nav = $('#nav');
  const topo = $('.topo');
  const fechaMenu = () => {
    if (!nav || !mb || !nav.classList.contains('aberto')) return;
    nav.classList.remove('aberto');
    mb.setAttribute('aria-expanded', 'false');
    const lbl = $('span', mb);
    if (lbl) lbl.textContent = 'Menu';
  };
  mb?.addEventListener('click', () => {
    if (!nav) return;
    const aberto = nav.classList.toggle('aberto');
    mb.setAttribute('aria-expanded', String(aberto));
    const lbl = $('span', mb);
    if (lbl) lbl.textContent = aberto ? (EN ? 'Close' : 'Fechar') : 'Menu';
  });
  nav?.addEventListener('click', e => {
    if (e.target.closest('a')) fechaMenu();
  });
  document.addEventListener('click', e => {
    if (topo && !topo.contains(e.target)) fechaMenu();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav?.classList.contains('aberto')) { fechaMenu(); mb?.focus(); }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1080) fechaMenu();
  });

  // navegação por teclado em abas (WAI-ARIA tablist)
  const ativaTecladoAbas = (botoes, aoSelecionar) => {
    botoes.forEach((b, idx) => {
      b.addEventListener('keydown', e => {
        let alvo = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') alvo = (idx + 1) % botoes.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') alvo = (idx - 1 + botoes.length) % botoes.length;
        else if (e.key === 'Home') alvo = 0;
        else if (e.key === 'End') alvo = botoes.length - 1;
        if (alvo === null) return;
        e.preventDefault();
        botoes[alvo].focus();
        aoSelecionar(botoes[alvo]);
      });
    });
  };

  // troca suave de imagem sem travar quando já está em cache
  const trocaImagem = (im, src, alt) => {
    if (!im) return;
    if (alt !== undefined) im.alt = alt;
    if (im.getAttribute('src') === src && im.complete) {
      im.style.opacity = 1;
      return;
    }
    im.style.opacity = .25;
    const restaura = () => { im.style.opacity = 1; };
    im.onload = restaura;
    im.onerror = restaura;
    im.src = src;
    if (im.complete) restaura();
  };

  // destaques do hero
  const hv = $('#hero-video');
  const hi = $('#hero-img');
  const hc = $('#hero-cap');
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(navigator.connection?.saveData);
  const hp = $('#hero-pausa');
  let pausadoUsuario = reduz;
  const atualizaPausa = () => {
    if (!hp) return;
    hp.hidden = !hv || hv.hidden || !hv.getAttribute('src');
    hp.setAttribute('aria-pressed', String(pausadoUsuario));
    hp.textContent = pausadoUsuario ? (EN ? 'Play video' : 'Reproduzir vídeo') : (EN ? 'Pause video' : 'Pausar vídeo');
  };
  if (hv && !reduz && hv.dataset.src) {
    hv.src = hv.dataset.src;
    hv.play().catch(() => {});
  }
  hp?.addEventListener('click', () => {
    if (!hv) return;
    if (!hv.getAttribute('src') && hv.dataset.src) hv.src = hv.dataset.src;
    pausadoUsuario = !pausadoUsuario;
    if (pausadoUsuario) hv.pause(); else hv.play().catch(() => {});
    atualizaPausa();
  });
  atualizaPausa();
  const heroTabs = $$('.hero__tabs button');
  const selecionaHero = b => {
    heroTabs.forEach(x => {
      const ativo = x === b;
      x.setAttribute('aria-selected', String(ativo));
      x.tabIndex = ativo ? 0 : -1;
    });
    if (hc) hc.textContent = b.dataset.cap || '';
    if (b.dataset.hero === 'video') {
      if (hi) { hi.hidden = true; hi.removeAttribute('src'); }
      if (hv) {
        hv.hidden = false;
        hv.poster = b.dataset.poster || '';
        if (hv.getAttribute('src') !== b.dataset.src) {
          hv.src = b.dataset.src;
          hv.load();
        }
        if (!pausadoUsuario) hv.play().catch(() => {});
      }
    } else {
      if (hv) { hv.pause(); hv.hidden = true; }
      if (hi) {
        hi.hidden = false;
        trocaImagem(hi, b.dataset.src, b.dataset.cap || '');
      }
    }
    atualizaPausa();
  };
  // vídeos com data-auto: tocam só enquanto aparecem na tela (e nunca com movimento reduzido)
  const autos = $$('video[data-auto]');
  if (autos.length && !reduz && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) { if (!v.dataset.parado) v.play().catch(() => {}); }
      else if (!v.paused) { v.dataset.saiu = '1'; v.pause(); }
    }), { threshold: .4 });
    autos.forEach(v => {
      v.addEventListener('pause', () => { if (v.dataset.saiu) delete v.dataset.saiu; else v.dataset.parado = '1'; });
      v.addEventListener('play', () => { delete v.dataset.parado; });
      obs.observe(v);
    });
  }

  heroTabs.forEach(b => b.addEventListener('click', () => selecionaHero(b)));
  ativaTecladoAbas(heroTabs, selecionaHero);

  // comparador do suporte GE
  $$('.ge').forEach(ge => {
    const dados = JSON.parse(ge.dataset.geDados);
    const tabs = $$('[data-ge]', ge);
    const seleciona = b => {
      const d = dados[b.dataset.ge];
      if (!d) return;
      tabs.forEach(x => {
        const ativo = x === b;
        x.setAttribute('aria-selected', String(ativo));
        x.tabIndex = ativo ? 0 : -1;
      });
      trocaImagem($('.ge-img-persp', ge), `/img/ge-${d.id}-persp.webp`, EN ? `Lifting bracket (${d.rot}, ${d.sub}), perspective view` : `Suporte de içamento (${d.rot}, ${d.sub}), vista em perspectiva`);
      trocaImagem($('.ge-img-topo', ge), `/img/ge-${d.id}-topo.webp`, EN ? `Lifting bracket (${d.rot}, ${d.sub}), opposite top view` : `Suporte de içamento (${d.rot}, ${d.sub}), vista superior oposta`);
      $('.ge-vol', ge).textContent = d.vol;
      $('.ge-massa', ge).textContent = d.massa;
      $('.ge-tempo', ge).textContent = d.tempo;
      $('.ge-txt', ge).textContent = d.txt;
    };
    tabs.forEach(b => b.addEventListener('click', () => seleciona(b)));
    ativaTecladoAbas(tabs, seleciona);
  });

  // destaque do FE²
  $$('.fe2').forEach(fe => {
    const dados = JSON.parse(fe.dataset.fe2Dados);
    const tabs = $$('[data-fe2]', fe);
    const seleciona = b => {
      const d = dados[b.dataset.fe2];
      if (!d) return;
      tabs.forEach(x => {
        const ativo = x === b;
        x.setAttribute('aria-selected', String(ativo));
        x.tabIndex = ativo ? 0 : -1;
      });
      trocaImagem($('.fe2-img', fe), d.img, `${d.rot} — ${d.sub}`);
      $('.fe2-txt', fe).textContent = d.txt;
    };
    tabs.forEach(b => b.addEventListener('click', () => seleciona(b)));
    ativaTecladoAbas(tabs, seleciona);
  });

  // copiar BibTeX (com fallback fora de contexto seguro)
  const copiarTexto = txt => {
    if (navigator.clipboard?.writeText) {
      return navigator.clipboard.writeText(txt);
    }
    return new Promise((ok, err) => {
      const ta = document.createElement('textarea');
      ta.value = txt;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy') ? ok() : err();
      } catch (e) {
        err(e);
      } finally {
        ta.remove();
      }
    });
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-bib]');
    if (!b) return;
    copiarTexto(b.dataset.bib).then(() => toast(EN ? 'BibTeX copied' : 'BibTeX copiado'), () => toast(EN ? 'Could not copy' : 'Não foi possível copiar'));
  });

  // filtros de publicações (inclui parâmetro ?linha= da URL e busca sem acentos)
  const busca = $('#busca-pub');
  const linha = $('#linha-pub');
  if (busca && linha) {
    let tipo = 'todos';
    const itens = $$('.pub').map(el => ({
      el,
      tipo: el.dataset.tipo || '',
      linhas: (el.dataset.linhas || '').split(' ').filter(Boolean),
      busca: norm(el.dataset.busca || ''),
    }));
    const vazio = $('#pub-vazio');
    const conta = $('#conta-pub');

    const params = new URLSearchParams(location.search);
    const linhaInicial = params.get('linha');
    if (linhaInicial && [...linha.options].some(o => o.value === linhaInicial)) {
      linha.value = linhaInicial;
    }

    const aplica = () => {
      const q = norm(busca.value.trim());
      const l = linha.value;
      let n = 0;
      itens.forEach(item => {
        const ok =
          (tipo === 'todos' || item.tipo === tipo) &&
          (!l || item.linhas.includes(l)) &&
          (!q || item.busca.includes(q));
        item.el.hidden = !ok;
        if (ok) n++;
      });
      $$('.pub-ano').forEach(s => {
        s.hidden = !$$('.pub', s).some(p => !p.hidden);
      });
      if (conta) conta.textContent = EN ? `${n} ${n === 1 ? 'publication' : 'publications'}` : `${n} ${n === 1 ? 'publicação' : 'publicações'}`;
      if (vazio) vazio.hidden = n > 0;
    };

    $$('[data-filtro-pub]').forEach(b => b.addEventListener('click', () => {
      tipo = b.dataset.filtroPub;
      $$('[data-filtro-pub]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      aplica();
    }));
    $('#limpar-pub')?.addEventListener('click', () => {
      busca.value = '';
      linha.value = '';
      tipo = 'todos';
      $$('[data-filtro-pub]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.filtroPub === 'todos')));
      aplica();
      busca.focus();
    });
    busca.addEventListener('input', aplica);
    linha.addEventListener('change', aplica);
    aplica();
  }

  // galeria e lightbox (Resultados e Publicações)
  $$('[data-filtro-gal]').forEach(b => b.addEventListener('click', () => {
    const f = b.dataset.filtroGal;
    $$('[data-filtro-gal]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $$('.gal__item').forEach(i => {
      i.hidden = !(f === 'todos' || i.dataset.cat === f);
    });
  }));

  const lb = $('.lightbox');
  if (lb) {
    const lbImg = $('img', lb);
    const lbCap = $('.lightbox__cap', lb);
    const lbConta = $('.lightbox__conta', lb);
    const btnAnt = $('.lightbox__nav--ant', lb);
    const btnProx = $('.lightbox__nav--prox', lb);
    let grupoAtual = [];
    let idxAtual = 0;

    const mostra = i => {
      if (!grupoAtual.length) return;
      idxAtual = (i + grupoAtual.length) % grupoAtual.length;
      const b = grupoAtual[idxAtual];
      lbImg.src = b.dataset.full;
      lbImg.alt = b.dataset.cap || '';
      lbCap.textContent = b.dataset.cap || '';
      if (lbConta) lbConta.textContent = `${idxAtual + 1} / ${grupoAtual.length}`;
      const multi = grupoAtual.length > 1;
      if (btnAnt) btnAnt.hidden = !multi;
      if (btnProx) btnProx.hidden = !multi;
    };

    document.addEventListener('click', e => {
      const b = e.target.closest('.gal__btn');
      if (!b) return;
      const escopo = b.closest('.pub__gal') || b.closest('.gal') || document;
      grupoAtual = $$('.gal__btn', escopo).filter(x => !x.closest('[hidden]'));
      const pos = grupoAtual.indexOf(b);
      mostra(pos >= 0 ? pos : 0);
      lb.showModal();
    });

    btnAnt?.addEventListener('click', () => mostra(idxAtual - 1));
    btnProx?.addEventListener('click', () => mostra(idxAtual + 1));
    $('.lightbox__x', lb)?.addEventListener('click', () => lb.close());
    lb.addEventListener('click', e => {
      if (e.target === lb) lb.close();
    });
    lb.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') mostra(idxAtual - 1);
      else if (e.key === 'ArrowRight') mostra(idxAtual + 1);
    });
    lb.addEventListener('close', () => {
      lbImg.removeAttribute('src');
    });
  }

  // registro do service worker (PWA em HTTPS ou localhost)
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
})();
