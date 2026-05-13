// ─── BASE DE DADOS ───────────────────────────────────────────────────────────

const jogadores = [
  // GOLEIROS
  { id: 1,  nome: "Alisson",            time: "Liverpool",          posicao: "Goleiro" },
  { id: 2,  nome: "Bento",              time: "Al-Nassr",           posicao: "Goleiro" },
  { id: 3,  nome: "Ederson",            time: "Fenerbahçe",         posicao: "Goleiro" },
  { id: 4,  nome: "Hugo Souza",         time: "Corinthians",        posicao: "Goleiro" },
  { id: 5,  nome: "John",               time: "Nottingham Forest",  posicao: "Goleiro" },
  { id: 6,  nome: "Weverton",           time: "Grêmio",             posicao: "Goleiro" },

  // DEFENSORES
  { id: 7,  nome: "Alex Sandro",        time: "Flamengo",           posicao: "Defensor" },
  { id: 8,  nome: "Alexsandro Ribeiro", time: "Lille",              posicao: "Defensor" },
  { id: 9,  nome: "Bremer",             time: "Juventus",           posicao: "Defensor" },
  { id: 10, nome: "Carlos Augusto",     time: "Inter de Milão",     posicao: "Defensor" },
  { id: 11, nome: "Danilo",             time: "Flamengo",           posicao: "Defensor" },
  { id: 12, nome: "Douglas Santos",     time: "Zenit",              posicao: "Defensor" },
  { id: 13, nome: "Fabricio Bruno",     time: "Cruzeiro",           posicao: "Defensor" },
  { id: 14, nome: "Gabriel Magalhães",  time: "Arsenal",            posicao: "Defensor" },
  { id: 15, nome: "Ibañez",             time: "Al-Ahli",            posicao: "Defensor" },
  { id: 16, nome: "Kaiki Bruno",        time: "Cruzeiro",           posicao: "Defensor" },
  { id: 17, nome: "Leo Ortiz",          time: "Flamengo",           posicao: "Defensor" },
  { id: 18, nome: "Leo Pereira",        time: "Flamengo",           posicao: "Defensor" },
  { id: 19, nome: "Luciano Juba",       time: "Bahia",              posicao: "Defensor" },
  { id: 20, nome: "Marquinhos",         time: "PSG",                posicao: "Defensor" },
  { id: 21, nome: "Paulo Henrique",     time: "Vasco",              posicao: "Defensor" },
  { id: 22, nome: "Thiago Silva",       time: "Porto",              posicao: "Defensor" },
  { id: 23, nome: "Vitinho",            time: "Botafogo",           posicao: "Defensor" },
  { id: 24, nome: "Vitor Reis",         time: "Girona",             posicao: "Defensor" },
  { id: 25, nome: "Wesley",             time: "Roma",               posicao: "Defensor" },

  // MEIO-CAMPISTAS
  { id: 26, nome: "Andreas Pereira",    time: "Palmeiras",          posicao: "Meio-campista" },
  { id: 27, nome: "Andrey Santos",      time: "Chelsea",            posicao: "Meio-campista" },
  { id: 28, nome: "Bruno Guimarães",    time: "Newcastle",          posicao: "Meio-campista" },
  { id: 29, nome: "Casemiro",           time: "Manchester United",  posicao: "Meio-campista" },
  { id: 30, nome: "Danilo",             time: "Botafogo",           posicao: "Meio-campista" },
  { id: 31, nome: "Ederson",            time: "Atalanta",           posicao: "Meio-campista" },
  { id: 32, nome: "Fabinho",            time: "Al-Ittihad",         posicao: "Meio-campista" },
  { id: 33, nome: "Gabriel Sara",       time: "Galatasaray",        posicao: "Meio-campista" },
  { id: 34, nome: "Gerson",             time: "Cruzeiro",           posicao: "Meio-campista" },
  { id: 35, nome: "João Gomes",         time: "Wolverhampton",      posicao: "Meio-campista" },
  { id: 36, nome: "Lucas Paquetá",      time: "Flamengo",           posicao: "Meio-campista" },
  { id: 37, nome: "Matheus Pereira",    time: "Cruzeiro",           posicao: "Meio-campista" },

  // ATACANTES
  { id: 38, nome: "Antony",             time: "Betis",              posicao: "Atacante" },
  { id: 39, nome: "Endrick",            time: "Lyon",               posicao: "Atacante" },
  { id: 40, nome: "Gabriel Martinelli", time: "Arsenal",            posicao: "Atacante" },
  { id: 41, nome: "Gabriel Jesus",      time: "Arsenal",            posicao: "Atacante" },
  { id: 42, nome: "Igor Jesus",         time: "Nottingham Forest",  posicao: "Atacante" },
  { id: 43, nome: "Igor Thiago",        time: "Brentford",          posicao: "Atacante" },
  { id: 44, nome: "João Pedro",         time: "Chelsea",            posicao: "Atacante" },
  { id: 45, nome: "Kaio Jorge",         time: "Cruzeiro",           posicao: "Atacante" },
  { id: 46, nome: "Luiz Henrique",      time: "Zenit",              posicao: "Atacante" },
  { id: 47, nome: "Matheus Cunha",      time: "Manchester United",  posicao: "Atacante" },
  { id: 48, nome: "Neymar",             time: "Santos",             posicao: "Atacante" },
  { id: 49, nome: "Pedro",              time: "Flamengo",           posicao: "Atacante" },
  { id: 50, nome: "Raphinha",           time: "Barcelona",          posicao: "Atacante" },
  { id: 51, nome: "Rayan",              time: "Bournemouth",        posicao: "Atacante" },
  { id: 52, nome: "Richarlison",        time: "Tottenham",          posicao: "Atacante" },
  { id: 53, nome: "Samuel Lino",        time: "Flamengo",           posicao: "Atacante" },
  { id: 54, nome: "Vini Jr",            time: "Real Madrid",        posicao: "Atacante" },
];

// ─── CONSTANTES DE REGRAS ────────────────────────────────────────────────────

const TOTAL_MAX    = 26;
const GOLEIROS_MAX = 3;

// ─── ESTADO ──────────────────────────────────────────────────────────────────

const selecionados = new Set(); // armazena IDs dos jogadores escolhidos

// ─── AGRUPAMENTO POR POSIÇÃO ─────────────────────────────────────────────────

const grupos = {
  "Goleiro":       { label: "Goleiros",       jogadores: [] },
  "Defensor":      { label: "Defensores",     jogadores: [] },
  "Meio-campista": { label: "Meio-campistas", jogadores: [] },
  "Atacante":      { label: "Atacantes",      jogadores: [] },
};

jogadores.forEach(j => grupos[j.posicao].jogadores.push(j));

// ─── RENDERIZAÇÃO INICIAL ────────────────────────────────────────────────────

function renderPlayers() {
  const container = document.getElementById("players-container");
  container.innerHTML = "";

  Object.entries(grupos).forEach(([posicao, grupo]) => {
    const section = document.createElement("div");
    section.className = "position-group";

    const title = document.createElement("h3");
    title.className = "position-title";
    title.textContent = grupo.label;
    section.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "cards-grid";

    grupo.jogadores.forEach(jogador => {
      const card = document.createElement("button");
      card.className = "player-card";
      card.dataset.id = jogador.id;
      card.dataset.posicao = jogador.posicao;
      card.setAttribute("aria-pressed", "false");

      card.innerHTML = `
        <span class="card-name">${jogador.nome}</span>
        <span class="card-club">${jogador.time}</span>
      `;

      card.addEventListener("click", () => toggleJogador(jogador, card));
      grid.appendChild(card);
    });

    section.appendChild(grid);
    container.appendChild(section);
  });
}

// ─── TOGGLE DE SELEÇÃO ───────────────────────────────────────────────────────

function toggleJogador(jogador, card) {
  const id = jogador.id;

  if (selecionados.has(id)) {
    // Desselecionar
    selecionados.delete(id);
    card.classList.remove("selected");
    card.setAttribute("aria-pressed", "false");
  } else {
    // Verificar limites antes de selecionar
    if (selecionados.size >= TOTAL_MAX) {
      showToast("Você já selecionou 26 jogadores!");
      return;
    }
    if (jogador.posicao === "Goleiro") {
      const goleirosSelecionados = [...selecionados].filter(
        sid => jogadores.find(j => j.id === sid)?.posicao === "Goleiro"
      ).length;
      if (goleirosSelecionados >= GOLEIROS_MAX) {
        showToast("Limite de 3 goleiros atingido!");
        return;
      }
    }

    selecionados.add(id);
    card.classList.add("selected");
    card.setAttribute("aria-pressed", "true");
  }

  updateUI();
}

// ─── ATUALIZAÇÃO DA UI ───────────────────────────────────────────────────────

function updateUI() {
  const total = selecionados.size;
  const goleiros = [...selecionados].filter(
    sid => jogadores.find(j => j.id === sid)?.posicao === "Goleiro"
  ).length;

  // Contadores no header
  document.getElementById("qtd-total").textContent    = total;
  document.getElementById("qtd-goleiros").textContent = goleiros;

  // Colorir contadores conforme meta
  const cntGol = document.getElementById("counter-goleiros");
  const cntTot = document.getElementById("counter-total");

  cntGol.classList.toggle("done",    goleiros === GOLEIROS_MAX);
  cntGol.classList.toggle("warning", goleiros > 0 && goleiros < GOLEIROS_MAX);

  cntTot.classList.toggle("done",    total === TOTAL_MAX);
  cntTot.classList.toggle("warning", total > 0 && total < TOTAL_MAX);

  // Botão finalizar
  const btnFinalizar = document.getElementById("btn-finalizar");
  const podeF = total === TOTAL_MAX && goleiros === GOLEIROS_MAX;
  btnFinalizar.disabled = !podeF;

  // Lista de convocados
  updateConvocadosLista();
}

function updateConvocadosLista() {
  const posicoes = ["Goleiro", "Defensor", "Meio-campista", "Atacante"];
  const emptyMsg = document.getElementById("empty-msg");

  // Limpar listas
  posicoes.forEach(p => {
    document.getElementById(`list-${p}`).innerHTML = "";
  });

  const convocados = jogadores.filter(j => selecionados.has(j.id));

  if (convocados.length === 0) {
    emptyMsg.style.display = "block";
    posicoes.forEach(p => {
      document.getElementById(`conv-${p}`).style.display = "none";
    });
    return;
  }

  emptyMsg.style.display = "none";

  posicoes.forEach(p => {
    const grupo = convocados.filter(j => j.posicao === p);
    const section = document.getElementById(`conv-${p}`);
    const lista   = document.getElementById(`list-${p}`);

    if (grupo.length > 0) {
      section.style.display = "block";
      grupo.forEach(j => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${j.nome}</strong> <span class="conv-club">${j.time}</span>`;
        lista.appendChild(li);
      });
    } else {
      section.style.display = "none";
    }
  });
}

// ─── MODAL DE RESULTADO ──────────────────────────────────────────────────────

function abrirModal() {
  const overlay  = document.getElementById("modal-overlay");
  const lista    = document.getElementById("resultado-lista");
  const posicoes = ["Goleiro", "Defensor", "Meio-campista", "Atacante"];
  const labels   = {
    "Goleiro": "Goleiros",
    "Defensor": "Defensores",
    "Meio-campista": "Meio-campistas",
    "Atacante": "Atacantes",
  };

  lista.innerHTML = "";
  posicoes.forEach(p => {
    const grupo = jogadores.filter(j => selecionados.has(j.id) && j.posicao === p);
    if (grupo.length === 0) return;

    const h3 = document.createElement("h3");
    h3.textContent = labels[p];
    lista.appendChild(h3);

    const ul = document.createElement("ul");
    grupo.forEach(j => {
      const li = document.createElement("li");
      li.innerHTML = `${j.nome} <span>(${j.time})</span>`;
      ul.appendChild(li);
    });
    lista.appendChild(ul);
  });

  overlay.classList.remove("hidden");
}

function fecharModal() {
  document.getElementById("modal-overlay").classList.add("hidden");
}

// ─── COPIAR TEXTO ─────────────────────────────────────────────────────────────

function copiarTexto() {
  const posicoes = ["Goleiro", "Defensor", "Meio-campista", "Atacante"];
  const labels   = { "Goleiro": "GOLEIROS", "Defensor": "DEFENSORES", "Meio-campista": "MEIO-CAMPISTAS", "Atacante": "ATACANTES" };
  let texto = "🇧🇷 MINHA SELEÇÃO BRASILEIRA 🇧🇷\n";
  texto += "================================\n";

  posicoes.forEach(p => {
    const grupo = jogadores.filter(j => selecionados.has(j.id) && j.posicao === p);
    if (grupo.length === 0) return;
    texto += `\n${labels[p]}\n`;
    grupo.forEach(j => { texto += `  • ${j.nome} (${j.time})\n`; });
  });

  texto += "\n#ConvocaAi #Seleção";

  navigator.clipboard.writeText(texto).then(() => {
    showToast("Lista copiada para a área de transferência!");
  }).catch(() => {
    showToast("Não foi possível copiar. Tente novamente.");
  });
}

// ─── DOWNLOAD DE IMAGEM ───────────────────────────────────────────────────────

function downloadImagem() {
  const elemento = document.getElementById("resultado-content");
  html2canvas(elemento, {
    backgroundColor: "#0a3d0a",
    scale: 2,
    useCORS: true,
  }).then(canvas => {
    const link = document.createElement("a");
    link.download = "minha-selecao-brasileira.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }).catch(() => {
    showToast("Erro ao gerar imagem. Tente novamente.");
  });
}

// ─── TOAST DE FEEDBACK ────────────────────────────────────────────────────────

function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
}

// ─── EVENT LISTENERS ─────────────────────────────────────────────────────────

document.getElementById("btn-finalizar").addEventListener("click", abrirModal);
document.getElementById("btn-fechar-modal").addEventListener("click", fecharModal);
document.getElementById("btn-download").addEventListener("click", downloadImagem);
document.getElementById("btn-copiar").addEventListener("click", copiarTexto);

document.getElementById("modal-overlay").addEventListener("click", e => {
  if (e.target === document.getElementById("modal-overlay")) fecharModal();
});

// Fechar modal com ESC
document.addEventListener("keydown", e => {
  if (e.key === "Escape") fecharModal();
});

// ─── INIT ─────────────────────────────────────────────────────────────────────

renderPlayers();
updateUI();
