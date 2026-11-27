/**
 * ============================================================================
 * GARCIAS' HOME — CONFIGURAÇÃO CENTRAL DO ÁLBUM (FÁCIL EDIÇÃO MANUAL)
 * ============================================================================
 * Para editar músicas, destaques, fotos, legendas ou datas:
 * basta alterar os objetos abaixo. Todas as mídias são carregadas localmente
 * a partir da pasta "fotos/" (pronto para deploy no Netlify).
 */

const ALBUM_CONFIG = {
  // Caminho local do áudio importado do Google Drive e nome exibido no player
  audioSrc: "fotos/musica.mp3",
  trackDisplayName: "Que Bom Que Você Chegou — Bruna Karla",
  targetVolume: 0.7,
  fadeInDurationMs: 2000,
};

/**
 * Categorias do carrossel de "Destaques"
 * - id: identificador usado no campo `categoria` das fotos ("todas" mostra o álbum completo)
 * - titulo: rótulo abaixo do círculo
 * - icone: SVG minimalista em linha fina
 */
const DESTAQUES = [
  {
    id: "todas",
    titulo: "Todas",
    icone: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/></svg>`,
  },
  {
    id: "Começo",
    titulo: "Começo",
    icone: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3v3m0 12v3M3 12h3m12 0h3m-2.6-6.4-2.1 2.1M8.7 15.3l-2.1 2.1m0-10.8 2.1 2.1m6.6 6.6 2.1 2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="3"/></svg>`,
  },
  {
    id: "Viagens",
    titulo: "Viagens",
    icone: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" stroke-linejoin="round"/></svg>`,
  },
  {
    id: "Nosso Dia",
    titulo: "Nosso Dia",
    icone: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9.5" cy="13" r="5"/><circle cx="14.5" cy="13" r="5"/><path d="M12 6l1.5-2.5h-3L12 6z" stroke-linejoin="round"/></svg>`,
  },
];

/**
 * Array centralizado de fotos importadas da pasta do Google Drive ("/fotos/").
 * Campos de cada objeto:
 * - id: identificador único (usado para salvar curtidas)
 * - arquivo: caminho local dentro de "fotos/"
 * - categoria: "Começo" | "Viagens" | "Nosso Dia"
 * - data: data exibida no modal do post
 * - legenda: texto exibido ao abrir a foto
 * - focoGrade: ajuste opcional de enquadramento (object-position) na miniatura 4:5
 */
const FOTOS_ALBUM = [
  {
    id: "foto-10",
    arquivo: "fotos/foto-10.jpg",
    categoria: "Nosso Dia",
    data: "Novembro de 2026",
    legenda: "Olhar para você e ter a certeza de que cada oração valeu a pena. Minha linda, eu te amo!",
    focoGrade: "50% 68%",
  },
  {
    id: "foto-14",
    arquivo: "fotos/foto-14.jpg",
    categoria: "Começo",
    data: "18 de Julho de 2025",
    legenda: "Início de uma vida ao seu lado. Quando nossos sonhos começaram a ganhar o mesmo endereço.",
    focoGrade: "50% 40%",
  },
  {
    id: "foto-09",
    arquivo: "fotos/foto-09.jpg",
    categoria: "Nosso Dia",
    data: "15 de Novembro de 2026",
    legenda: "Duas vidas, um propósito e uma aliança firmada no Senhor.",
    focoGrade: "50% 62%",
  },
  {
    id: "foto-03",
    arquivo: "fotos/foto-03.jpg",
    categoria: "Viagens",
    data: "Outubro de 2026",
    legenda: "Três horas de avião nunca foram distância para o que Deus já havia unido.",
    focoGrade: "50% 35%",
  },
  {
    id: "foto-05",
    arquivo: "fotos/foto-05.jpg",
    categoria: "Viagens",
    data: "Outubro de 2026",
    legenda: "O melhor lugar do mundo sempre foi o seu abraço.",
    focoGrade: "50% 35%",
  },
  {
    id: "foto-08",
    arquivo: "fotos/foto-08.jpg",
    categoria: "Nosso Dia",
    data: "14 de Novembro de 2026",
    legenda: "A caminho do nosso grande passo: o símbolo visível de uma promessa eterna.",
    focoGrade: "50% 58%",
  },
  {
    id: "foto-11",
    arquivo: "fotos/foto-11.jpg",
    categoria: "Nosso Dia",
    data: "Novembro de 2026",
    legenda: "Em cada detalhe, a graça d'Ele nos conduzindo com paz e alegria.",
    focoGrade: "50% 45%",
  },
  {
    id: "foto-01",
    arquivo: "fotos/foto-01.jpg",
    categoria: "Começo",
    data: "Outubro de 2026",
    legenda: "Entre conversas sobre Jesus e risadas sem pressa, nosso lar já nascia ali.",
    focoGrade: "50% 62%",
  },
  {
    id: "foto-02",
    arquivo: "fotos/foto-02.jpg",
    categoria: "Começo",
    data: "Outubro de 2026",
    legenda: "A leveza de caminhar ao lado de quem compartilha a mesma fé.",
    focoGrade: "48% 45%",
  },
  {
    id: "foto-13",
    arquivo: "fotos/foto-13.jpg",
    categoria: "Viagens",
    data: "Novembro de 2026",
    legenda: "Nossa alegria espontânea em cada estrada, voo e nova aventura juntos!",
    focoGrade: "50% 50%",
  },
  {
    id: "foto-07",
    arquivo: "fotos/foto-07.jpg",
    categoria: "Viagens",
    data: "Outubro de 2026",
    legenda: "Colecionando memórias e preparando o coração para as nações ao seu lado.",
    focoGrade: "50% 40%",
  },
  {
    id: "foto-12",
    arquivo: "fotos/foto-12.jpg",
    categoria: "Começo",
    data: "Novembro de 2026",
    legenda: "Cumplicidade nos dias simples e certeza em cada processo.",
    focoGrade: "50% 42%",
  },
  {
    id: "foto-04",
    arquivo: "fotos/foto-04.jpg",
    categoria: "Começo",
    data: "Outubro de 2026",
    legenda: "Onde o carinho encontra descanso e o riso vira rotina.",
    focoGrade: "48% 45%",
  },
  {
    id: "foto-06",
    arquivo: "fotos/foto-06.jpg",
    categoria: "Viagens",
    data: "Outubro de 2026",
    legenda: "Cada encontro encurtando a saudade até o dia de nunca mais dizer tchau.",
    focoGrade: "50% 40%",
  },
  {
    id: "foto-15",
    arquivo: "fotos/foto-15.jpg",
    categoria: "Nosso Dia",
    data: "27 de Novembro de 2026",
    legenda: "Assinando o nosso sim: o papel confirma diante dos homens a aliança que já havíamos firmado diante de Deus.",
    focoGrade: "50% 52%",
  },
  {
    id: "foto-16",
    arquivo: "fotos/foto-16.jpg",
    categoria: "Nosso Dia",
    data: "27 de Novembro de 2026",
    legenda: "Lendo juntos cada linha de um novo capítulo que começa hoje: a família Garcia.",
    focoGrade: "50% 50%",
  },
  {
    id: "foto-24",
    arquivo: "fotos/foto-24.jpg",
    categoria: "Viagens",
    data: "Julho de 2025",
    legenda: "De um fim de semana inesquecível em Fortal, onde cada abraço já tinha gosto de lar.",
    focoGrade: "50% 35%",
  },
  {
    id: "foto-23",
    arquivo: "fotos/foto-23.jpg",
    categoria: "Começo",
    data: "30 de Julho de 2025",
    legenda: "A caixinha do pedido que mudou as nossas vidas para sempre: chocolate, memórias e a nossa promessa.",
    focoGrade: "50% 55%",
  },
  {
    id: "foto-22",
    arquivo: "fotos/foto-22.jpg",
    categoria: "Começo",
    data: "Julho de 2025",
    legenda: "Um mês de julho atípico, sobrenatural e inesquecível na presença do Senhor.",
    focoGrade: "50% 55%",
  },
  {
    id: "foto-21",
    arquivo: "fotos/foto-21.jpg",
    categoria: "Começo",
    data: "Julho de 2025",
    legenda: "Mal sabíamos tudo o que viveríamos a partir daquele pedido — cada detalhe preparado por Deus.",
    focoGrade: "50% 50%",
  },
  {
    id: "foto-20",
    arquivo: "fotos/foto-20.jpg",
    categoria: "Começo",
    data: "Julho de 2025",
    legenda: "Entre risadas, cuidado e oração: gratidão total a Deus por construir a nossa história.",
    focoGrade: "50% 50%",
  },
  {
    id: "foto-19",
    arquivo: "fotos/foto-19.jpg",
    categoria: "Começo",
    data: "2025",
    legenda: "Eu te amo, minha nordestina ❤️ Quando o coração transborda e não dá mais para esconder.",
    focoGrade: "50% 52%",
  },
  {
    id: "foto-18",
    arquivo: "fotos/foto-18.jpg",
    categoria: "Viagens",
    data: "2025",
    legenda: "Tentamos não chorar nas despedidas e falhamos — mas hoje nunca mais precisaremos dizer tchau.",
    focoGrade: "50% 48%",
  },
  {
    id: "foto-17",
    arquivo: "fotos/foto-17.jpg",
    categoria: "Viagens",
    data: "Novembro de 2026",
    legenda: "Companheiros de cada embarque, de cada espera e de todas as viagens que ainda faremos juntos.",
    focoGrade: "54% 45%",
  },

  /* -------------------------------------------------------------------------
   * Para adicionar novas memórias manualmente no futuro, basta incluir a
   * imagem em /fotos/ e adicionar um novo objeto acima seguindo o mesmo padrão!
   * ------------------------------------------------------------------------- */
];

/**
 * Mensagens do "Mural do Amor" (reveladas em cascata após "digitando...")
 */
const MENSAGENS_MURAL = [
  "Finalmente chegou o nosso dia, amor! Quem diria que dois jovens que amam a Jesus iriam viver tudo isso em um ano e meio?!",
  "Tudo começou com uma conversa. A gente só falava sobre Jesus e sobre o que estávamos vivendo; fomos desenvolvendo o papo até que começamos a gostar um do outro. Confesso que, no início, eu tinha medo de como seria — era tudo muito diferente e eu não conhecia ninguém que tinha feito isso (kkkk). Como assim namorar alguém que está a três horas de avião da sua cidade? Mal sabia eu o que iríamos viver juntos e com o Senhor.",
  "A nossa história não começou fácil. Tivemos dificuldades financeiras, culturais e familiares, mas o Senhor nunca nos deixou nesses processos. Não foi nada fácil viver muitas coisas, mas estávamos amadurecendo, maturando o entendimento.",
  "Eu sinto que seremos referência para muitos casais (o que já estamos nos tornando), que vamos ser prósperos, e não vejo a hora de ser enviado para as nações ao seu lado.",
  "Mas, finalmente, chegou o nosso dia. Talvez agora eu esteja nervoso (kkkk), pensando em como vai ser... e não vejo a hora de viajar, uma coisa que nós amamos!",
  "Garcias' Home — Uma família de aliança ❤️",
];

/* ============================================================================
 * LÓGICA DE INTERAÇÃO E EXPERIÊNCIA DO USUÁRIO
 * ============================================================================ */

(function initGarciasHome() {
  const STORAGE_LIKES_KEY = "garcias_home_liked_photos_v1";

  // Estado da aplicação
  const state = {
    activeCategory: "todas",
    activeTab: "fotos",
    filteredPhotos: [...FOTOS_ALBUM],
    currentModalIndex: -1,
    likedIds: loadLikedIds(),
    muralRunId: 0,
    muralHasPlayed: false,
    isPlayingAudio: false,
    fadeRafId: null,
  };

  // Referências DOM
  const splashScreen = document.getElementById("splash-screen");
  const btnOpenAlbum = document.getElementById("btn-open-album");
  const appShell = document.getElementById("app-shell");

  const highlightsCarousel = document.getElementById("highlights-carousel");
  const activeFilterBar = document.getElementById("active-filter-bar");
  const activeFilterLabel = document.getElementById("active-filter-label");
  const btnClearFilter = document.getElementById("btn-clear-filter");
  const photoGrid = document.getElementById("photo-grid");

  const tabBtnFotos = document.getElementById("tab-btn-fotos");
  const tabBtnMural = document.getElementById("tab-btn-mural");
  const tabsIndicator = document.getElementById("tabs-indicator");
  const panelFotos = document.getElementById("panel-fotos");
  const panelMural = document.getElementById("panel-mural");

  const directMessages = document.getElementById("direct-messages");
  const btnReplayMural = document.getElementById("btn-replay-mural");

  const postModal = document.getElementById("post-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const modalMediaStage = document.getElementById("modal-media-stage");
  const modalImage = document.getElementById("modal-image");
  const doubleTapHeart = document.getElementById("double-tap-heart");
  const btnPrevPhoto = document.getElementById("btn-prev-photo");
  const btnNextPhoto = document.getElementById("btn-next-photo");
  const btnLikeModal = document.getElementById("btn-like-modal");
  const modalLikeHint = document.getElementById("modal-like-hint");
  const modalCounter = document.getElementById("modal-counter");
  const modalCategory = document.getElementById("modal-category");
  const modalCaptionText = document.getElementById("modal-caption-text");
  const modalDate = document.getElementById("modal-date");

  const floatingPlayer = document.getElementById("floating-player");
  const bgAudio = document.getElementById("bg-audio");
  const playerTrackName = document.getElementById("player-track-name");
  const playerEqualizer = document.getElementById("player-equalizer");
  const btnToggleAudio = document.getElementById("btn-toggle-audio");
  const iconPlay = document.getElementById("icon-play");
  const iconPause = document.getElementById("icon-pause");

  // Inicialização inicial
  document.body.classList.add("is-locked");
  bgAudio.src = ALBUM_CONFIG.audioSrc;
  playerTrackName.textContent = ALBUM_CONFIG.trackDisplayName;

  renderHighlights();
  renderPhotoGrid();
  bindEvents();

  /* --------------------------------------------------------------------------
   * Persistência de curtidas
   * -------------------------------------------------------------------------- */
  function loadLikedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_LIKES_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveLikedIds() {
    try {
      localStorage.setItem(STORAGE_LIKES_KEY, JSON.stringify([...state.likedIds]));
    } catch {
      // Ignora caso armazenamento privado bloqueie escrita
    }
  }

  /* --------------------------------------------------------------------------
   * 1. Splash Screen + Áudio com Fade-in (0 até 0.7 em 2 segundos)
   * -------------------------------------------------------------------------- */
  function openAlbum() {
    splashScreen.classList.add("is-leaving");
    splashScreen.setAttribute("aria-hidden", "true");
    appShell.removeAttribute("aria-hidden");
    document.body.classList.remove("is-locked");
    floatingPlayer.hidden = false;

    startAudioWithFadeIn();

    setTimeout(() => {
      splashScreen.hidden = true;
    }, 680);
  }

  function startAudioWithFadeIn() {
    if (state.fadeRafId) {
      cancelAnimationFrame(state.fadeRafId);
    }

    try {
      bgAudio.volume = 0;
    } catch {
      // Dispositivos iOS controlam volume via hardware
    }

    const playPromise = bgAudio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          setAudioUIState(true);
          const startTime = performance.now();
          const duration = ALBUM_CONFIG.fadeInDurationMs;
          const target = ALBUM_CONFIG.targetVolume;

          function stepVolume(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            try {
              bgAudio.volume = Number((progress * target).toFixed(3));
            } catch {
              // Sem suporte programático de volume
            }
            if (progress < 1 && !bgAudio.paused) {
              state.fadeRafId = requestAnimationFrame(stepVolume);
            }
          }

          state.fadeRafId = requestAnimationFrame(stepVolume);
        })
        .catch(() => {
          setAudioUIState(false);
        });
    }
  }

  function toggleAudioPlayback() {
    if (state.fadeRafId) {
      cancelAnimationFrame(state.fadeRafId);
      state.fadeRafId = null;
    }

    if (bgAudio.paused) {
      try {
        if (bgAudio.volume === 0) {
          bgAudio.volume = ALBUM_CONFIG.targetVolume;
        }
      } catch {
        // Ignora
      }
      bgAudio
        .play()
        .then(() => setAudioUIState(true))
        .catch(() => setAudioUIState(false));
    } else {
      bgAudio.pause();
      setAudioUIState(false);
    }
  }

  function setAudioUIState(playing) {
    state.isPlayingAudio = playing;
    playerEqualizer.classList.toggle("is-playing", playing);
    iconPlay.hidden = playing;
    iconPause.hidden = !playing;
    btnToggleAudio.setAttribute("aria-label", playing ? "Pausar música" : "Tocar música");
  }

  /* --------------------------------------------------------------------------
   * 3. Destaques Circulares (Filtro de Categorias)
   * -------------------------------------------------------------------------- */
  function renderHighlights() {
    highlightsCarousel.innerHTML = "";

    DESTAQUES.forEach((destaque) => {
      const isActive = state.activeCategory === destaque.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `highlight-item${isActive ? " is-active" : ""}`;
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(isActive));
      btn.dataset.category = destaque.id;

      btn.innerHTML = `
        <span class="highlight-item__ring">
          <span class="highlight-item__circle">${destaque.icone}</span>
        </span>
        <span class="highlight-item__label">${destaque.titulo}</span>
      `;

      btn.addEventListener("click", () => {
        // Clicar novamente no destaque ativo volta para "todas"
        const nextCategory =
          state.activeCategory === destaque.id && destaque.id !== "todas"
            ? "todas"
            : destaque.id;

        applyCategoryFilter(nextCategory);

        // Se estiver no Mural do Amor, muda suavemente para a aba Fotos
        if (state.activeTab !== "fotos") {
          switchTab("fotos");
        }
      });

      highlightsCarousel.appendChild(btn);
    });
  }

  function applyCategoryFilter(categoryId) {
    state.activeCategory = categoryId;
    state.filteredPhotos =
      categoryId === "todas"
        ? [...FOTOS_ALBUM]
        : FOTOS_ALBUM.filter((item) => item.categoria === categoryId);

    renderHighlights();
    renderPhotoGrid();
  }

  /* --------------------------------------------------------------------------
   * 4A. Grade de Fotos + Modal Estilo Post Instagram (Double-Tap Like)
   * -------------------------------------------------------------------------- */
  function renderPhotoGrid() {
    photoGrid.innerHTML = "";

    if (state.activeCategory === "todas") {
      activeFilterBar.hidden = true;
    } else {
      activeFilterBar.hidden = false;
      const count = state.filteredPhotos.length;
      activeFilterLabel.innerHTML = `Destaque: <strong>${state.activeCategory}</strong> (${count} ${
        count === 1 ? "memória" : "memórias"
      })`;
    }

    state.filteredPhotos.forEach((foto, index) => {
      const isLiked = state.likedIds.has(foto.id);
      const card = document.createElement("button");
      card.type = "button";
      card.className = `photo-card${isLiked ? " is-liked" : ""}`;
      card.style.animationDelay = `${Math.min(index * 28, 240)}ms`;
      card.dataset.photoId = foto.id;
      card.setAttribute("aria-label", `Abrir foto de ${foto.categoria}: ${foto.legenda}`);

      const objectPos = foto.focoGrade || "50% 50%";

      card.innerHTML = `
        <img
          class="photo-card__img"
          src="${foto.arquivo}"
          alt="${foto.legenda}"
          loading="lazy"
          style="object-position: ${objectPos}"
        />
        <span class="photo-card__liked-badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="12" height="12">
            <path fill="#D94352" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </span>
      `;

      card.addEventListener("click", () => openModalAt(index));
      photoGrid.appendChild(card);
    });
  }

  function openModalAt(index) {
    if (index < 0 || index >= state.filteredPhotos.length) return;
    state.currentModalIndex = index;
    updateModalContent();
    postModal.hidden = false;
    document.body.classList.add("is-locked");
    btnCloseModal.focus();
  }

  function closeModal() {
    postModal.hidden = true;
    state.currentModalIndex = -1;
    if (splashScreen.hidden) {
      document.body.classList.remove("is-locked");
    }
  }

  function stepModal(delta) {
    const total = state.filteredPhotos.length;
    if (total <= 1) return;
    state.currentModalIndex = (state.currentModalIndex + delta + total) % total;
    updateModalContent();
  }

  function updateModalContent() {
    const foto = state.filteredPhotos[state.currentModalIndex];
    if (!foto) return;

    const total = state.filteredPhotos.length;
    const isLiked = state.likedIds.has(foto.id);

    modalImage.src = foto.arquivo;
    modalImage.alt = foto.legenda;
    modalCategory.textContent = `Destaque • ${foto.categoria}`;
    modalCaptionText.textContent = foto.legenda;
    modalDate.textContent = foto.data;
    modalCounter.textContent = `${state.currentModalIndex + 1} / ${total}`;

    btnPrevPhoto.hidden = total <= 1;
    btnNextPhoto.hidden = total <= 1;

    syncModalLikeUI(isLiked);
  }

  function syncModalLikeUI(isLiked) {
    btnLikeModal.classList.toggle("is-liked", isLiked);
    btnLikeModal.setAttribute("aria-pressed", String(isLiked));
    modalLikeHint.textContent = isLiked
      ? "Curtido com amor ❤️"
      : "Toque duas vezes na foto para curtir";
  }

  function setPhotoLiked(fotoId, shouldLike, showCenterBurst) {
    if (shouldLike) {
      state.likedIds.add(fotoId);
    } else {
      state.likedIds.delete(fotoId);
    }
    saveLikedIds();
    syncModalLikeUI(shouldLike);

    // Atualiza indicador sutil no card correspondente da grade
    const gridCard = photoGrid.querySelector(`[data-photo-id="${fotoId}"]`);
    if (gridCard) {
      gridCard.classList.toggle("is-liked", shouldLike);
    }

    if (showCenterBurst) {
      doubleTapHeart.classList.remove("is-animating");
      // Força reflow para reiniciar animação limpa
      void doubleTapHeart.offsetWidth;
      doubleTapHeart.classList.add("is-animating");
    }
  }

  /* --------------------------------------------------------------------------
   * 4B. Abas Deslizantes + Mural do Amor (Cascata "digitando...")
   * -------------------------------------------------------------------------- */
  function switchTab(tabName) {
    if (state.activeTab === tabName) return;
    state.activeTab = tabName;

    const isMural = tabName === "mural";
    tabBtnFotos.classList.toggle("is-active", !isMural);
    tabBtnFotos.setAttribute("aria-selected", String(!isMural));

    tabBtnMural.classList.toggle("is-active", isMural);
    tabBtnMural.setAttribute("aria-selected", String(isMural));

    tabsIndicator.classList.toggle("is-second", isMural);

    panelFotos.hidden = isMural;
    panelMural.hidden = !isMural;

    if (isMural && !state.muralHasPlayed) {
      playMuralCascade();
    }
  }

  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function createTypingIndicatorElement() {
    const row = document.createElement("div");
    row.className = "typing-row";
    row.innerHTML = `
      <div class="msg-row__avatar" aria-hidden="true">V<span>&amp;</span>S</div>
      <div class="typing-bubble" aria-label="Digitando mensagem">
        <span class="typing-dots" aria-hidden="true">
          <span></span><span></span><span></span>
        </span>
        <span class="typing-bubble__text">digitando...</span>
      </div>
    `;
    return row;
  }

  function createMessageBubbleElement(texto, isLast) {
    const row = document.createElement("div");
    row.className = "msg-row";

    const bubbleClass = isLast ? "msg-bubble msg-bubble--signature" : "msg-bubble";
    const reactionHtml = isLast
      ? `<span class="msg-reaction" aria-label="Reação de coração">❤️</span>`
      : "";

    row.innerHTML = `
      <div class="msg-row__avatar" aria-hidden="true">V<span>&amp;</span>S</div>
      <div class="${bubbleClass}">
        <p>${texto}</p>
        ${reactionHtml}
      </div>
    `;
    return row;
  }

  async function playMuralCascade() {
    state.muralHasPlayed = true;
    const currentRun = ++state.muralRunId;
    directMessages.innerHTML = "";

    // Animação inicial rápida de "digitando..." antes de revelar os balões em cascata
    const typingEl = createTypingIndicatorElement();
    directMessages.appendChild(typingEl);

    await wait(850);
    if (currentRun !== state.muralRunId) return;

    for (let i = 0; i < MENSAGENS_MURAL.length; i++) {
      if (currentRun !== state.muralRunId) return;

      const isLast = i === MENSAGENS_MURAL.length - 1;
      const msgEl = createMessageBubbleElement(MENSAGENS_MURAL[i], isLast);

      // Mantém o indicador "digitando..." abaixo até o último balão entrar
      directMessages.insertBefore(msgEl, typingEl);

      if (isLast) {
        typingEl.remove();
      } else {
        await wait(520);
      }
    }
  }

  /* --------------------------------------------------------------------------
   * Eventos Globais (Toque Duplo, Swipe, Teclado e Botões)
   * -------------------------------------------------------------------------- */
  function bindEvents() {
    btnOpenAlbum.addEventListener("click", openAlbum);
    btnToggleAudio.addEventListener("click", toggleAudioPlayback);

    btnClearFilter.addEventListener("click", () => applyCategoryFilter("todas"));

    tabBtnFotos.addEventListener("click", () => switchTab("fotos"));
    tabBtnMural.addEventListener("click", () => switchTab("mural"));

    btnReplayMural.addEventListener("click", () => {
      playMuralCascade();
    });

    // Fechar modal
    btnCloseModal.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", closeModal);

    // Navegar fotos no modal
    btnPrevPhoto.addEventListener("click", (e) => {
      e.stopPropagation();
      stepModal(-1);
    });
    btnNextPhoto.addEventListener("click", (e) => {
      e.stopPropagation();
      stepModal(1);
    });

    // Botão de curtir no modal
    btnLikeModal.addEventListener("click", () => {
      const foto = state.filteredPhotos[state.currentModalIndex];
      if (!foto) return;
      const nextLiked = !state.likedIds.has(foto.id);
      setPhotoLiked(foto.id, nextLiked, nextLiked);
    });

    // Suporte a Double-Tap (mobile) e Double-Click (desktop) para curtir
    let lastTapTime = 0;
    modalMediaStage.addEventListener("touchend", (e) => {
      if (e.target.closest(".modal__nav")) return;
      const now = Date.now();
      const delta = now - lastTapTime;
      if (delta > 0 && delta < 320) {
        e.preventDefault();
        const foto = state.filteredPhotos[state.currentModalIndex];
        if (foto) {
          setPhotoLiked(foto.id, true, true);
        }
        lastTapTime = 0;
      } else {
        lastTapTime = now;
      }
    });

    modalMediaStage.addEventListener("dblclick", (e) => {
      if (e.target.closest(".modal__nav")) return;
      const foto = state.filteredPhotos[state.currentModalIndex];
      if (foto) {
        setPhotoLiked(foto.id, true, true);
      }
    });

    // Swipe horizontal suave no modal para celular
    let touchStartX = 0;
    let touchStartY = 0;
    modalMediaStage.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        }
      },
      { passive: true }
    );

    modalMediaStage.addEventListener(
      "touchend",
      (e) => {
        if (e.changedTouches.length === 1) {
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            stepModal(dx < 0 ? 1 : -1);
          }
        }
      },
      { passive: true }
    );

    // Atalhos de teclado (Esc, Setas)
    document.addEventListener("keydown", (e) => {
      if (postModal.hidden) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") stepModal(-1);
      if (e.key === "ArrowRight") stepModal(1);
    });
  }
})();
