import {
  Personagem,
  Guerreiro,
  Mago,
  Arqueiro,
  Curandeiro,
  Paladino,
  Vampiro,
  Ninja,
  TipoPersonagem
} from "./jogo.js";

type ModoBatalha = "duelo" | "equipes" | "sobrevivencia";
type Resultado = "Vitoria" | "Derrota" | "Empate";

interface PersonagemSalvo {
  nome: string;
  tipo: TipoPersonagem;
}

interface RegistroHistorico {
  data: string;
  modo: string;
  resultado: Resultado;
  descricao: string;
}

interface ProgressoSalvo {
  batalhasConcluidas: number;
  vitorias: number;
  derrotas: number;
  empates: number;
  vitoriasEquipes: number;
  historico: RegistroHistorico[];
  experiencia: Record<string, number>;
  conquistas: string[];
  vitoriasSobrevivencia: number;
}

const CHAVE_PROGRESso = "arena-de-batalha-progresso";
const CHAVE_PERSONAGENS = "arena-de-batalha-personagens";

function elemento<T extends HTMLElement>(id: string): T {
  const encontrado = document.getElementById(id);
  if (!encontrado) throw new Error(`Não foi encontrado o elemento #${id} no index.html.`);
  return encontrado as T;
}

const nomeInput = elemento<HTMLInputElement>("nome-personagem");
const tipoSelect = elemento<HTMLSelectElement>("tipo-personagem");
const criarButton = elemento<HTMLButtonElement>("criar-personagem");
const mensagem = elemento<HTMLParagraphElement>("mensagem");
const listaPersonagens = elemento<HTMLDivElement>("lista-personagens");
const personagemASelect = elemento<HTMLSelectElement>("personagem-a");
const personagemBSelect = elemento<HTMLSelectElement>("personagem-b");
const modoSelect = elemento<HTMLSelectElement>("modo-batalha");
const painelEquipes = elemento<HTMLDivElement>("painel-equipes");
const equipeASelect = elemento<HTMLSelectElement>("equipe-a");
const equipeBSelect = elemento<HTMLSelectElement>("equipe-b");
const iniciarButton = elemento<HTMLButtonElement>("iniciar-batalha");
const registroBatalha = elemento<HTMLDivElement>("registro-batalha");
const statusArena = elemento<HTMLParagraphElement>("status-arena");
const nomeCombatenteA = elemento<HTMLElement>("nome-combatente-a");
const nomeCombatenteB = elemento<HTMLElement>("nome-combatente-b");
const spriteCombatenteA = elemento<HTMLElement>("sprite-combatente-a");
const spriteCombatenteB = elemento<HTMLElement>("sprite-combatente-b");
const vidaTextoA = elemento<HTMLElement>("vida-texto-a");
const vidaTextoB = elemento<HTMLElement>("vida-texto-b");
const energiaTextoA = elemento<HTMLElement>("energia-texto-a");
const energiaTextoB = elemento<HTMLElement>("energia-texto-b");
const vidaBarraA = elemento<HTMLElement>("vida-barra-a");
const vidaBarraB = elemento<HTMLElement>("vida-barra-b");
const energiaBarraA = elemento<HTMLElement>("energia-barra-a");
const energiaBarraB = elemento<HTMLElement>("energia-barra-b");
const combatenteAElement = elemento<HTMLElement>("combatente-a");
const combatenteBElement = elemento<HTMLElement>("combatente-b");
const totalBatalhas = elemento<HTMLElement>("total-batalhas");
const totalVitorias = elemento<HTMLElement>("total-vitorias");
const totalDerrotas = elemento<HTMLElement>("total-derrotas");
const totalEmpates = elemento<HTMLElement>("total-empates");
const totalVitoriasEquipes = elemento<HTMLElement>("total-vitorias-equipes");
const taxaVitorias = elemento<HTMLElement>("taxa-vitorias");
const historicoCampeao = elemento<HTMLDivElement>("historico-campeao");
const reiniciarProgressoButton = elemento<HTMLButtonElement>("reiniciar-progresso");

let personagens: PersonagemSalvo[] = [];
let batalhasConcluidas = 0;
let vitorias = 0;
let derrotas = 0;
let empates = 0;
let vitoriasEquipes = 0;
let vitoriasSobrevivencia = 0;
let historicoBatalhas: RegistroHistorico[] = [];
let experiencia: Record<string, number> = {};
let conquistasDesbloqueadas = new Set<string>();
let batalhaEmAndamento = false;

const fabricaPersonagem: Record<TipoPersonagem, (nome: string) => Personagem> = {
  Guerreiro: (nome) => new Guerreiro(nome),
  Mago: (nome) => new Mago(nome),
  Arqueiro: (nome) => new Arqueiro(nome),
  Curandeiro: (nome) => new Curandeiro(nome),
  Paladino: (nome) => new Paladino(nome),
  Vampiro: (nome) => new Vampiro(nome),
  Ninja: (nome) => new Ninja(nome)
};

const icones: Record<TipoPersonagem, string> = {
  Guerreiro: "⚔️",
  Mago: "🧙",
  Arqueiro: "🏹",
  Curandeiro: "✨",
  Paladino: "🛡️",
  Vampiro: "🧛",
  Ninja: "🥷"
};

const nomesConquistas = [
  "primeiro-sangue",
  "campeao",
  "equipes",
  "lenda",
  "evolucao",
  "colecionador",
  "sobrevivente"
];

function lerJSON<T>(chave: string, padrao: T): T {
  try {
    const valor = localStorage.getItem(chave);
    return valor ? JSON.parse(valor) as T : padrao;
  } catch {
    return padrao;
  }
}

function carregarProgresso(): void {
  const salvo = lerJSON<Partial<ProgressoSalvo> & {
    batalhasConcluidas?: number;
    vitorias?: number;
    vitoriasEquipes?: number;
  }>(CHAVE_PROGRESso, {});

  batalhasConcluidas = Number(salvo.batalhasConcluidas ?? 0);
  vitorias = Number(salvo.vitorias ?? 0);
  empates = Number(salvo.empates ?? 0);
  derrotas = Number(salvo.derrotas ?? Math.max(0, batalhasConcluidas - vitorias - empates));
  vitoriasEquipes = Number(salvo.vitoriasEquipes ?? 0);
  vitoriasSobrevivencia = Number(salvo.vitoriasSobrevivencia ?? 0);
  historicoBatalhas = Array.isArray(salvo.historico) ? salvo.historico : [];
  experiencia = salvo.experiencia && typeof salvo.experiencia === "object" ? salvo.experiencia : {};
  conquistasDesbloqueadas = new Set(Array.isArray(salvo.conquistas) ? salvo.conquistas : []);

  // Migração de versões anteriores, que guardavam apenas os contadores básicos.
  if (batalhasConcluidas > 0 && !conquistasDesbloqueadas.size) {
    if (batalhasConcluidas >= 1) conquistasDesbloqueadas.add("primeiro-sangue");
    if (vitorias >= 5) conquistasDesbloqueadas.add("campeao");
    if (vitoriasEquipes >= 1) conquistasDesbloqueadas.add("equipes");
    if (vitorias >= 10) conquistasDesbloqueadas.add("lenda");
  }
}

function salvarProgresso(): void {
  const dados: ProgressoSalvo = {
    batalhasConcluidas,
    vitorias,
    derrotas,
    empates,
    vitoriasEquipes,
    historico: historicoBatalhas.slice(0, 30),
    experiencia,
    conquistas: [...conquistasDesbloqueadas],
    vitoriasSobrevivencia
  };
  try {
    localStorage.setItem(CHAVE_PROGRESso, JSON.stringify(dados));
    localStorage.setItem(CHAVE_PERSONAGENS, JSON.stringify(personagens));
  } catch {
    mostrarMensagem("Não foi possível salvar o progresso neste navegador.", true);
  }
}

function nivelDoPersonagem(nome: string): number {
  let xpRestante = experiencia[nome] ?? 0;
  let nivel = 1;
  while (xpRestante >= nivel * 100) {
    xpRestante -= nivel * 100;
    nivel += 1;
  }
  return nivel;
}

function progressoDeNivel(nome: string): { atual: number; necessario: number; percentual: number } {
  let xpRestante = experiencia[nome] ?? 0;
  let nivel = 1;
  while (xpRestante >= nivel * 100) {
    xpRestante -= nivel * 100;
    nivel += 1;
  }
  const necessario = nivel * 100;
  return { atual: xpRestante, necessario, percentual: Math.min(100, (xpRestante / necessario) * 100) };
}

function instanciarPersonagem(info: PersonagemSalvo): Personagem {
  const personagem = fabricaPersonagem[info.tipo](info.nome);
  personagem.definirNivel(nivelDoPersonagem(info.nome));
  return personagem;
}

function mostrarMensagem(texto: string, erro = false): void {
  mensagem.textContent = texto;
  mensagem.classList.toggle("mensagem-erro", erro);
  mensagem.classList.toggle("mensagem-sucesso", !erro);
}

function criarOpcao(info: PersonagemSalvo): HTMLOptionElement {
  const opcao = document.createElement("option");
  opcao.value = info.nome;
  opcao.textContent = `${icones[info.tipo]} ${info.nome} — Nv. ${nivelDoPersonagem(info.nome)}`;
  return opcao;
}

function atualizarSeletores(): void {
  const seletores = [personagemASelect, personagemBSelect, equipeASelect, equipeBSelect];
  for (const seletor of seletores) {
    const valorAnterior = seletor.multiple ? [] : [seletor.value];
    seletor.replaceChildren();
    personagens.forEach((info) => seletor.appendChild(criarOpcao(info)));
    if (!seletor.multiple && valorAnterior[0]) {
      seletor.value = valorAnterior[0];
    } else if (seletor === personagemBSelect && personagens.length > 1) {
      seletor.selectedIndex = 1;
    }
  }
  if (personagens.length > 0) {
    if (!personagemASelect.value) personagemASelect.selectedIndex = 0;
    if (personagens.length > 1 && !personagemBSelect.value) personagemBSelect.selectedIndex = 1;
  }
}

function criarElemento(tag: string, classe: string, texto?: string): HTMLElement {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function renderizarPersonagens(): void {
  listaPersonagens.replaceChildren();
  if (personagens.length === 0) {
    listaPersonagens.appendChild(criarElemento("p", "texto-vazio", "Nenhum personagem criado ainda. Crie seu primeiro campeão acima."));
    atualizarSeletores();
    return;
  }

  for (const info of personagens) {
    const card = criarElemento("article", "personagem-card");
    const cabecalho = criarElemento("div", "personagem-card-cabecalho");
    cabecalho.appendChild(criarElemento("span", "personagem-icone", icones[info.tipo]));
    const titulo = criarElemento("div", "personagem-identidade");
    titulo.appendChild(criarElemento("h3", "", info.nome));
    titulo.appendChild(criarElemento("p", "personagem-tipo", info.tipo));
    cabecalho.appendChild(titulo);
    cabecalho.appendChild(criarElemento("span", "nivel-badge", `NV. ${nivelDoPersonagem(info.nome)}`));
    card.appendChild(cabecalho);

    const xp = progressoDeNivel(info.nome);
    const xpTexto = criarElemento("div", "xp-legenda", `${xp.atual} / ${xp.necessario} XP para o próximo nível`);
    card.appendChild(xpTexto);
    const trilho = criarElemento("div", "xp-trilho");
    const preenchimento = criarElemento("span", "xp-preenchimento");
    preenchimento.style.width = `${xp.percentual}%`;
    trilho.appendChild(preenchimento);
    card.appendChild(trilho);

    const descricao = criarElemento("p", "personagem-resumo", `Ataque ${instanciarPersonagem(info).ataque} · Vida ${instanciarPersonagem(info).vidaMaxima} · ${instanciarPersonagem(info).elemento}`);
    card.appendChild(descricao);
    const remover = criarElemento("button", "botao-secundario botao-remover", "Remover") as HTMLButtonElement;
    remover.type = "button";
    remover.addEventListener("click", () => removerPersonagem(info.nome));
    card.appendChild(remover);
    listaPersonagens.appendChild(card);
  }
  atualizarSeletores();
}

function removerPersonagem(nome: string): void {
  const confirmou = window.confirm(`Deseja remover ${nome} da sua coleção? As estatísticas e a experiência já conquistadas serão mantidas.`);
  if (!confirmou) return;
  personagens = personagens.filter((p) => p.nome !== nome);
  salvarProgresso();
  renderizarPersonagens();
  atualizarConquistas();
  mostrarMensagem(`${nome} foi removido da coleção.`);
}

function registrarLinha(texto: string, classe = "registro-item"): void {
  const linha = criarElemento("p", classe, texto);
  registroBatalha.appendChild(linha);
  registroBatalha.scrollTop = registroBatalha.scrollHeight;
}

function limparRegistro(): void {
  registroBatalha.replaceChildren();
}

function atualizarPainelCombatente(personagem: Personagem, lado: "A" | "B"): void {
  const nome = lado === "A" ? nomeCombatenteA : nomeCombatenteB;
  const sprite = lado === "A" ? spriteCombatenteA : spriteCombatenteB;
  const vida = lado === "A" ? vidaTextoA : vidaTextoB;
  const energia = lado === "A" ? energiaTextoA : energiaTextoB;
  const vidaBarra = lado === "A" ? vidaBarraA : vidaBarraB;
  const energiaBarra = lado === "A" ? energiaBarraA : energiaBarraB;
  const classe = personagem.constructor.name as TipoPersonagem;

  nome.textContent = `${personagem.nome} · Nv. ${personagem.nivel}`;
  sprite.textContent = icones[classe] ?? "⚔️";
  vida.textContent = `${personagem.vida} / ${personagem.vidaMaxima}`;
  energia.textContent = `${personagem.energia} / ${personagem.energiaMaxima}`;
  vidaBarra.style.width = `${(personagem.vida / personagem.vidaMaxima) * 100}%`;
  energiaBarra.style.width = `${(personagem.energia / personagem.energiaMaxima) * 100}%`;
  const painel = lado === "A" ? combatenteAElement : combatenteBElement;
  painel.classList.toggle("derrotado", !personagem.estaVivo);
  if (!personagem.estaVivo) painel.classList.remove("vencedor");
}

function aguardar(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function limparClassesDeAtaque(painel: HTMLElement): void {
  painel.classList.remove("atacando", "atacando-a", "atacando-b", "recebendo-dano", "golpe-especial");
  Array.from(painel.classList).forEach((classe) => {
    if (classe.startsWith("golpe-")) painel.classList.remove(classe);
  });
}

function mostrarImpacto(painel: HTMLElement, dano: number, tipo: TipoPersonagem, especial: boolean): void {
  const classeTipo = tipo.toLocaleLowerCase("pt-BR");
  const impacto = criarElemento("span", `efeito-impacto impacto-${classeTipo}`, especial ? "✦" : "✧");
  const numero = criarElemento("span", `dano-flutuante${especial ? " dano-especial" : ""}`, `-${dano}`);
  painel.appendChild(impacto);
  painel.appendChild(numero);
  window.setTimeout(() => impacto.remove(), 850);
  window.setTimeout(() => numero.remove(), 950);
}

async function executarAtaqueAnimado(
  atacante: Personagem,
  defensor: Personagem,
  ladoAtacante: "A" | "B"
): Promise<number> {
  const ladoDefensor = ladoAtacante === "A" ? "B" : "A";
  const painelAtacante = ladoAtacante === "A" ? combatenteAElement : combatenteBElement;
  const painelDefensor = ladoDefensor === "A" ? combatenteAElement : combatenteBElement;
  const tipo = atacante.constructor.name as TipoPersonagem;
  const especial = atacante.energia >= 15;

  limparClassesDeAtaque(painelAtacante);
  atualizarPainelCombatente(atacante, ladoAtacante);
  atualizarPainelCombatente(defensor, ladoDefensor);

  painelAtacante.classList.add("atacando", `atacando-${ladoAtacante.toLowerCase()}`, `golpe-${tipo.toLocaleLowerCase("pt-BR")}`);
  if (especial) painelAtacante.classList.add("golpe-especial");
  statusArena.textContent = especial
    ? `${atacante.nome} prepara uma habilidade especial!`
    : `${atacante.nome} está atacando!`;

  // A pausa permite que o navegador desenhe o avanço antes do impacto.
  await aguardar(170);
  const dano = atacante.atacar(defensor);
  atualizarPainelCombatente(atacante, ladoAtacante);
  atualizarPainelCombatente(defensor, ladoDefensor);
  painelDefensor.classList.add("recebendo-dano");
  mostrarImpacto(painelDefensor, dano, tipo, especial);
  statusArena.textContent = `${defensor.nome} recebeu ${dano} de dano${especial ? " do golpe especial" : ""}.`;

  await aguardar(340);
  limparClassesDeAtaque(painelAtacante);
  painelDefensor.classList.remove("recebendo-dano");
  return dano;
}

async function simularDuelo(a: Personagem, b: Personagem): Promise<Resultado> {
  a.restaurar();
  b.restaurar();
  atualizarPainelCombatente(a, "A");
  atualizarPainelCombatente(b, "B");
  combatenteAElement.classList.remove("vitoria", "vencedor", "derrotado");
  combatenteBElement.classList.remove("vitoria", "vencedor", "derrotado");
  statusArena.textContent = "O duelo começou!";
  registrarLinha(`⚔️ ${a.nome} enfrenta ${b.nome}.`, "registro-destaque");

  let rodada = 1;
  while (a.estaVivo && b.estaVivo && rodada <= 80) {
    const danoA = await executarAtaqueAnimado(a, b, "A");
    registrarLinha(`${a.nome} ataca e causa ${danoA} de dano.`);
    if (!b.estaVivo) {
      registrarLinha(`${b.nome} foi derrotado!`, "registro-derrota");
      break;
    }

    const danoB = await executarAtaqueAnimado(b, a, "B");
    registrarLinha(`${b.nome} responde e causa ${danoB} de dano.`);
    if (!a.estaVivo) {
      registrarLinha(`${a.nome} foi derrotado!`, "registro-derrota");
      break;
    }
    rodada += 1;
  }

  atualizarPainelCombatente(a, "A");
  atualizarPainelCombatente(b, "B");
  if (a.estaVivo && !b.estaVivo) {
    statusArena.textContent = `${a.nome} venceu o duelo!`;
    combatenteAElement.classList.add("vencedor");
    return "Vitoria";
  }
  if (b.estaVivo && !a.estaVivo) {
    statusArena.textContent = `${b.nome} venceu o duelo!`;
    combatenteBElement.classList.add("vencedor");
    return "Derrota";
  }
  statusArena.textContent = "O duelo terminou empatado.";
  return "Empate";
}

async function simularEquipes(equipeA: Personagem[], equipeB: Personagem[]): Promise<Resultado> {
  equipeA.forEach((p) => p.restaurar());
  equipeB.forEach((p) => p.restaurar());
  const nomesA = equipeA.map((p) => p.nome).join(", ");
  const nomesB = equipeB.map((p) => p.nome).join(", ");
  registrarLinha(`🛡️ Equipe A: ${nomesA}`, "registro-destaque");
  registrarLinha(`🛡️ Equipe B: ${nomesB}`, "registro-destaque");
  statusArena.textContent = "Batalha entre equipes em andamento...";
  combatenteAElement.classList.remove("vitoria", "vencedor", "derrotado");
  combatenteBElement.classList.remove("vitoria", "vencedor", "derrotado");
  const primeiroA = equipeA.find((p) => p.estaVivo);
  const primeiroB = equipeB.find((p) => p.estaVivo);
  if (primeiroA) atualizarPainelCombatente(primeiroA, "A");
  if (primeiroB) atualizarPainelCombatente(primeiroB, "B");

  let rodada = 1;
  while (equipeA.some((p) => p.estaVivo) && equipeB.some((p) => p.estaVivo) && rodada <= 120) {
    const atacanteA = equipeA.find((p) => p.estaVivo);
    const defensorB = equipeB.find((p) => p.estaVivo);
    if (atacanteA && defensorB) {
      const dano = await executarAtaqueAnimado(atacanteA, defensorB, "A");
      registrarLinha(`${atacanteA.nome} (A) ataca ${defensorB.nome} e causa ${dano} de dano.`);
      if (!defensorB.estaVivo) registrarLinha(`${defensorB.nome} saiu da batalha.`, "registro-derrota");
    }

    const atacanteB = equipeB.find((p) => p.estaVivo);
    const defensorA = equipeA.find((p) => p.estaVivo);
    if (atacanteB && defensorA) {
      const dano = await executarAtaqueAnimado(atacanteB, defensorA, "B");
      registrarLinha(`${atacanteB.nome} (B) contra-ataca ${defensorA.nome} e causa ${dano} de dano.`);
      if (!defensorA.estaVivo) registrarLinha(`${defensorA.nome} saiu da batalha.`, "registro-derrota");
    }
    rodada += 1;
  }

  const sobreviventesA = equipeA.filter((p) => p.estaVivo).length;
  const sobreviventesB = equipeB.filter((p) => p.estaVivo).length;
  registrarLinha(`Sobreviventes — Equipe A: ${sobreviventesA} · Equipe B: ${sobreviventesB}`, "registro-destaque");
  const representanteA = [...equipeA].reverse().find((p) => p.estaVivo) ?? equipeA[0];
  const representanteB = [...equipeB].reverse().find((p) => p.estaVivo) ?? equipeB[0];
  if (representanteA) atualizarPainelCombatente(representanteA, "A");
  if (representanteB) atualizarPainelCombatente(representanteB, "B");

  if (sobreviventesA > sobreviventesB) {
    statusArena.textContent = "Equipe A venceu a batalha!";
    combatenteAElement.classList.add("vencedor");
    combatenteBElement.classList.add("derrotado");
    return "Vitoria";
  }
  if (sobreviventesB > sobreviventesA) {
    statusArena.textContent = "Equipe B venceu a batalha.";
    combatenteBElement.classList.add("vencedor");
    combatenteAElement.classList.add("derrotado");
    return "Derrota";
  }
  statusArena.textContent = "As equipes empataram.";
  return "Empate";
}

async function simularSobrevivencia(a: Personagem, adversarios: Personagem[]): Promise<Resultado> {
  a.restaurar();
  const primeiroAdversario = adversarios[0];
  if (!primeiroAdversario) return "Empate";
  primeiroAdversario.restaurar();
  atualizarPainelCombatente(a, "A");
  atualizarPainelCombatente(primeiroAdversario, "B");
  combatenteAElement.classList.remove("vitoria", "vencedor", "derrotado");
  combatenteBElement.classList.remove("vitoria", "vencedor", "derrotado");
  registrarLinha(`${a.nome} entrou no modo Sobrevivência contra ${adversarios.length} adversários.`, "registro-destaque");
  statusArena.textContent = "Sobreviva a todos os adversários!";

  let venceuTodos = true;
  let ultimoAdversario = primeiroAdversario;
  for (const adversario of adversarios) {
    if (!a.estaVivo) {
      venceuTodos = false;
      break;
    }
    adversario.restaurar();
    ultimoAdversario = adversario;
    atualizarPainelCombatente(adversario, "B");
    registrarLinha(`Próximo adversário: ${adversario.nome}.`, "registro-destaque");
    let rodada = 1;
    while (a.estaVivo && adversario.estaVivo && rodada <= 80) {
      const danoA = await executarAtaqueAnimado(a, adversario, "A");
      registrarLinha(`${a.nome} causa ${danoA} de dano em ${adversario.nome}.`);
      if (!adversario.estaVivo) {
        registrarLinha(`${adversario.nome} foi superado!`, "registro-vitoria");
        break;
      }
      const danoB = await executarAtaqueAnimado(adversario, a, "B");
      registrarLinha(`${adversario.nome} responde com ${danoB} de dano.`);
      rodada += 1;
    }
    if (!a.estaVivo) venceuTodos = false;
  }

  atualizarPainelCombatente(a, "A");
  atualizarPainelCombatente(ultimoAdversario, "B");
  if (venceuTodos && a.estaVivo) {
    statusArena.textContent = `${a.nome} sobreviveu a todos os adversários!`;
    combatenteAElement.classList.add("vencedor");
    return "Vitoria";
  }
  combatenteAElement.classList.add("derrotado");
  statusArena.textContent = `${a.nome} não conseguiu superar todos os adversários.`;
  return "Derrota";
}

function adicionarExperiencia(
  participantes: Personagem[],
  resultado: Resultado,
  ladoA: Personagem[],
  ladoB: Personagem[]
): void {
  const vistos = new Set<string>();
  for (const personagem of participantes) {
    if (vistos.has(personagem.nome)) continue;
    vistos.add(personagem.nome);
    const xpAntes = experiencia[personagem.nome] ?? 0;
    const nivelAntes = nivelDoPersonagem(personagem.nome);
    const pertenceAoLadoA = ladoA.some((p) => p.nome === personagem.nome);
    const pertenceAoLadoB = ladoB.some((p) => p.nome === personagem.nome);
    let ganho = 25;
    if (resultado !== "Empate") {
      const ladoDoPersonagemVenceu = resultado === "Vitoria" ? pertenceAoLadoA : pertenceAoLadoB;
      ganho = ladoDoPersonagemVenceu ? 45 : 15;
    }
    experiencia[personagem.nome] = xpAntes + ganho;
    const nivelDepois = nivelDoPersonagem(personagem.nome);
    registrarLinha(`✨ ${personagem.nome} recebeu ${ganho} XP.`, "registro-xp");
    if (nivelDepois > nivelAntes) {
      registrarLinha(`🏆 ${personagem.nome} subiu para o nível ${nivelDepois}!`, "registro-nivel");
    }
  }
}

function registrarBatalha(resultado: Resultado, modo: ModoBatalha, descricao: string, participantes: Personagem[], equipeA?: Personagem[], equipeB?: Personagem[]): void {
  batalhasConcluidas += 1;
  if (resultado === "Vitoria") vitorias += 1;
  else if (resultado === "Derrota") derrotas += 1;
  else empates += 1;

  if (modo === "equipes" && resultado === "Vitoria") vitoriasEquipes += 1;
  if (modo === "sobrevivencia" && resultado === "Vitoria") vitoriasSobrevivencia += 1;

  const ladoA = equipeA ?? (participantes.length ? [participantes[0]] : []);
  const ladoB = equipeB ?? participantes.slice(1);
  adicionarExperiencia(participantes, resultado, ladoA, ladoB);
  historicoBatalhas.unshift({
    data: new Date().toLocaleString("pt-BR"),
    modo: modo === "equipes" ? "Equipes" : modo === "sobrevivencia" ? "Sobrevivência" : "Duelo",
    resultado,
    descricao
  });
  historicoBatalhas = historicoBatalhas.slice(0, 30);
  salvarProgresso();
  atualizarEstatisticas();
  atualizarConquistas();
  renderizarHistorico();
  renderizarPersonagens();

  if (equipeA && equipeB) {
    equipeA.forEach((p) => p.restaurar());
    equipeB.forEach((p) => p.restaurar());
  }
}

function atualizarEstatisticas(): void {
  totalBatalhas.textContent = String(batalhasConcluidas);
  totalVitorias.textContent = String(vitorias);
  totalDerrotas.textContent = String(derrotas);
  totalEmpates.textContent = String(empates);
  totalVitoriasEquipes.textContent = String(vitoriasEquipes);
  taxaVitorias.textContent = `${batalhasConcluidas ? Math.round((vitorias / batalhasConcluidas) * 100) : 0}%`;
}

function atualizarConquistas(): void {
  const tiposCriados = new Set(personagens.map((p) => p.tipo));
  const regras: Record<string, boolean> = {
    "primeiro-sangue": batalhasConcluidas >= 1 || conquistasDesbloqueadas.has("primeiro-sangue"),
    campeao: vitorias >= 5 || conquistasDesbloqueadas.has("campeao"),
    equipes: vitoriasEquipes >= 1 || conquistasDesbloqueadas.has("equipes"),
    lenda: vitorias >= 10 || conquistasDesbloqueadas.has("lenda"),
    evolucao: personagens.some((p) => nivelDoPersonagem(p.nome) >= 5) || conquistasDesbloqueadas.has("evolucao"),
    colecionador: tiposCriados.size >= 7 || conquistasDesbloqueadas.has("colecionador"),
    sobrevivente: vitoriasSobrevivencia >= 1 || conquistasDesbloqueadas.has("sobrevivente")
  };
  for (const id of nomesConquistas) {
    const card = document.getElementById(`conquista-${id}`);
    if (!card) continue;
    const desbloqueada = regras[id] ?? false;
    card.classList.toggle("desbloqueada", desbloqueada);
    card.classList.toggle("bloqueada", !desbloqueada);
    const status = card.querySelector<HTMLElement>(".status-conquista");
    if (status) status.textContent = desbloqueada ? "Desbloqueada" : "Bloqueada";
    if (desbloqueada) conquistasDesbloqueadas.add(id);
  }
  salvarProgresso();
}

function renderizarHistorico(): void {
  historicoCampeao.replaceChildren();
  if (historicoBatalhas.length === 0) {
    historicoCampeao.appendChild(criarElemento("p", "texto-vazio", "Seu histórico aparecerá aqui após a primeira batalha."));
    return;
  }

  historicoBatalhas.forEach((item) => {
    const linha = criarElemento("article", "historico-item");
    const texto = criarElemento("div", "historico-info");
    texto.appendChild(criarElemento("strong", "", item.descricao));
    texto.appendChild(criarElemento("span", "historico-data", `${item.modo} · ${item.data}`));
    linha.appendChild(texto);
    const resultado = criarElemento("span", `historico-resultado historico-${item.resultado.toLowerCase()}`, item.resultado);
    linha.appendChild(resultado);
    historicoCampeao.appendChild(linha);
  });
}

async function iniciarBatalha(): Promise<void> {
  if (batalhaEmAndamento) return;
  if (personagens.length < 2) {
    mostrarMensagem("Crie pelo menos dois personagens antes de iniciar uma batalha.", true);
    return;
  }

  const modo = modoSelect.value as ModoBatalha;
  limparRegistro();
  combatenteAElement.classList.remove("vitoria", "vencedor", "derrotado");
  combatenteBElement.classList.remove("vitoria", "vencedor", "derrotado");
  statusArena.textContent = "Preparando os combatentes...";

  batalhaEmAndamento = true;
  const textoBotaoOriginal = iniciarButton.textContent;
  iniciarButton.disabled = true;
  iniciarButton.textContent = "⚔ Batalha em andamento...";

  try {
    let resultado: Resultado | null = null;
    let participantes: Personagem[] = [];
    let descricao = "";
    let equipeAParaRegistrar: Personagem[] | undefined;
    let equipeBParaRegistrar: Personagem[] | undefined;

    if (modo === "equipes") {
      const nomesA = Array.from(equipeASelect.selectedOptions).map((o) => o.value);
      const nomesB = Array.from(equipeBSelect.selectedOptions).map((o) => o.value);
      if (nomesA.length === 0 || nomesB.length === 0) {
        mostrarMensagem("Selecione ao menos um personagem para cada equipe.", true);
        return;
      }
      if (nomesA.some((nome) => nomesB.includes(nome))) {
        mostrarMensagem("Um personagem não pode participar das duas equipes ao mesmo tempo.", true);
        return;
      }
      const equipeA = nomesA
        .map((nome) => personagens.find((p) => p.nome === nome))
        .filter((p): p is PersonagemSalvo => Boolean(p))
        .map(instanciarPersonagem);
      const equipeB = nomesB
        .map((nome) => personagens.find((p) => p.nome === nome))
        .filter((p): p is PersonagemSalvo => Boolean(p))
        .map(instanciarPersonagem);
      if (equipeA.length === 0 || equipeB.length === 0) {
        mostrarMensagem("Não foi possível montar as equipes selecionadas.", true);
        return;
      }
      participantes = [...equipeA, ...equipeB];
      equipeAParaRegistrar = equipeA;
      equipeBParaRegistrar = equipeB;
      nomeCombatenteA.textContent = "Equipe A";
      nomeCombatenteB.textContent = "Equipe B";
      spriteCombatenteA.textContent = "🛡️";
      spriteCombatenteB.textContent = "🛡️";
      resultado = await simularEquipes(equipeA, equipeB);
      descricao = `Equipe A (${nomesA.join(", ")}) × Equipe B (${nomesB.join(", ")})`;
    } else if (modo === "sobrevivencia") {
      const escolhido = personagens.find((p) => p.nome === personagemASelect.value);
      if (!escolhido) {
        mostrarMensagem("Selecione seu personagem para a sobrevivência.", true);
        return;
      }
      const adversariosInfo = personagens.filter((p) => p.nome !== escolhido.nome);
      if (adversariosInfo.length === 0) {
        mostrarMensagem("Crie pelo menos mais um personagem para enfrentar no modo Sobrevivência.", true);
        return;
      }
      const a = instanciarPersonagem(escolhido);
      const adversarios = adversariosInfo.map(instanciarPersonagem);
      participantes = [a, ...adversarios];
      resultado = await simularSobrevivencia(a, adversarios);
      descricao = `${a.nome} enfrentou ${adversarios.length} adversários`;
    } else {
      const infoA = personagens.find((p) => p.nome === personagemASelect.value);
      const infoB = personagens.find((p) => p.nome === personagemBSelect.value);
      if (!infoA || !infoB || infoA.nome === infoB.nome) {
        mostrarMensagem("Escolha dois personagens diferentes para o duelo.", true);
        return;
      }
      const a = instanciarPersonagem(infoA);
      const b = instanciarPersonagem(infoB);
      participantes = [a, b];
      resultado = await simularDuelo(a, b);
      descricao = `${a.nome} × ${b.nome}`;
    }

    if (!resultado) return;
    registrarBatalha(resultado, modo, descricao, participantes, equipeAParaRegistrar, equipeBParaRegistrar);
    const textoResultado = resultado === "Vitoria"
      ? "Vitória registrada! Seus personagens receberam XP."
      : resultado === "Derrota"
        ? "Derrota registrada. Seus personagens também receberam XP."
        : "Empate registrado! Seus personagens receberam XP.";
    mostrarMensagem(textoResultado, resultado === "Derrota");
  } catch (erro) {
    console.error("Erro durante a batalha:", erro);
    mostrarMensagem("Ocorreu um problema durante a batalha. Tente novamente.", true);
    statusArena.textContent = "A batalha foi interrompida.";
  } finally {
    batalhaEmAndamento = false;
    iniciarButton.disabled = false;
    iniciarButton.textContent = textoBotaoOriginal || "⚔ Iniciar batalha";
  }
}

function alternarModo(): void {
  const equipes = modoSelect.value === "equipes";
  painelEquipes.hidden = !equipes;
  personagemBSelect.closest(".campo")?.classList.toggle("campo-oculto", equipes || modoSelect.value === "sobrevivencia");
  personagemASelect.closest(".campo")?.classList.toggle("campo-oculto", equipes);
}

function reiniciarProgresso(): void {
  const confirmou = window.confirm("Tem certeza de que deseja apagar estatísticas, XP, conquistas e histórico? Sua coleção de personagens será mantida.");
  if (!confirmou) return;
  batalhasConcluidas = 0;
  vitorias = 0;
  derrotas = 0;
  empates = 0;
  vitoriasEquipes = 0;
  vitoriasSobrevivencia = 0;
  historicoBatalhas = [];
  experiencia = {};
  conquistasDesbloqueadas = new Set<string>();
  salvarProgresso();
  atualizarEstatisticas();
  atualizarConquistas();
  renderizarHistorico();
  renderizarPersonagens();
  limparRegistro();
  statusArena.textContent = "Aguardando seleção...";
  mostrarMensagem("Progresso reiniciado. Sua coleção de personagens foi mantida.");
}

function carregarPersonagens(): void {
  const salvos = lerJSON<PersonagemSalvo[]>(CHAVE_PERSONAGENS, []);
  if (Array.isArray(salvos)) {
    personagens = salvos.filter((p) => p && typeof p.nome === "string" && p.tipo in fabricaPersonagem);
  }
}

criarButton.addEventListener("click", () => {
  const nome = nomeInput.value.trim();
  const tipo = tipoSelect.value as TipoPersonagem;
  if (!nome) {
    mostrarMensagem("Digite um nome para o personagem.", true);
    nomeInput.focus();
    return;
  }
  if (personagens.some((p) => p.nome.toLocaleLowerCase() === nome.toLocaleLowerCase())) {
    mostrarMensagem("Já existe um personagem com esse nome. Escolha outro.", true);
    return;
  }
  if (!(tipo in fabricaPersonagem)) {
    mostrarMensagem("Selecione uma classe válida.", true);
    return;
  }
  personagens.push({ nome, tipo });
  salvarProgresso();
  renderizarPersonagens();
  atualizarConquistas();
  nomeInput.value = "";
  mostrarMensagem(`${nome}, o ${tipo}, foi criado com sucesso!`);
});

modoSelect.addEventListener("change", alternarModo);
iniciarButton.addEventListener("click", () => { void iniciarBatalha(); });
reiniciarProgressoButton.addEventListener("click", reiniciarProgresso);

carregarProgresso();
carregarPersonagens();
renderizarPersonagens();
atualizarEstatisticas();
atualizarConquistas();
renderizarHistorico();
alternarModo();
