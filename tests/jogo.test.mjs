import test from "node:test";
import assert from "node:assert/strict";

import {
  Arqueiro,
  Batalha,
  Curandeiro,
  Guerreiro,
  Mago,
  Ninja,
  Paladino,
  Personagem,
  Vampiro
} from "../dist/jogo.js";
import {
  BatalhaInvalidaError,
  EnergiaInsuficienteError,
  PersonagemDerrotadoError,
  PersonagemDuplicadoError,
  PersonagemNaoEncontradoError
} from "../dist/erros.js";
import { exigirRegistro, validarNomeUnico } from "../dist/validacoes.js";

test("as sete classes são instâncias de Personagem e têm atributos iniciais", () => {
  const personagens = [
    new Guerreiro("Guerreiro"),
    new Mago("Mago"),
    new Arqueiro("Arqueiro"),
    new Curandeiro("Curandeiro"),
    new Paladino("Paladino"),
    new Vampiro("Vampiro"),
    new Ninja("Ninja")
  ];

  assert.equal(personagens.length, 7);
  for (const personagem of personagens) {
    assert.ok(personagem instanceof Personagem);
    assert.ok(personagem.vida > 0);
    assert.ok(personagem.energia > 0);
    assert.equal(personagem.nivel, 1);
    assert.equal(personagem.estaVivo, true);
  }
});

test("um ataque reduz a vida do alvo e retorna o dano aplicado", () => {
  const atacante = new Guerreiro("Ares");
  const alvo = new Mago("Merlin");
  const vidaAntes = alvo.vida;

  const dano = atacante.atacar(alvo);

  assert.ok(dano > 0);
  assert.equal(alvo.vida, vidaAntes - dano);
});

test("a recuperação de vida respeita o limite máximo", () => {
  const personagem = new Guerreiro("Guardião");
  personagem.receberDano(30);

  const recuperado = personagem.recuperarVida(500);

  assert.equal(personagem.vida, personagem.vidaMaxima);
  assert.equal(recuperado, 30);
});

test("o Curandeiro recupera vida depois de atacar", () => {
  const curandeiro = new Curandeiro("Luz");
  const alvo = new Guerreiro("Alvo");
  curandeiro.receberDano(20);
  const vidaAntesDoAtaque = curandeiro.vida;

  curandeiro.atacar(alvo);

  assert.equal(curandeiro.vida, Math.min(curandeiro.vidaMaxima, vidaAntesDoAtaque + 7));
});

test("o Vampiro recupera parte do dano causado", () => {
  const vampiro = new Vampiro("Noturno");
  const alvo = new Guerreiro("Sentinela");
  vampiro.receberDano(40);
  const vidaAntes = vampiro.vida;

  const dano = vampiro.atacar(alvo);

  assert.equal(vampiro.vida, Math.min(vampiro.vidaMaxima, vidaAntes + Math.floor(dano * 0.12)));
});

test("o Paladino recebe menos dano que um Guerreiro sob o mesmo golpe", () => {
  const guerreiro = new Guerreiro("Comum");
  const paladino = new Paladino("Defensor");

  const danoGuerreiro = guerreiro.receberDano(40);
  const danoPaladino = paladino.receberDano(40);

  assert.equal(danoGuerreiro, 40);
  assert.equal(danoPaladino, 30);
});

test("um personagem derrotado não consegue atacar", () => {
  const derrotado = new Guerreiro("Caído");
  const alvo = new Mago("Alvo");
  derrotado.receberDano(1000);

  assert.throws(() => derrotado.atacar(alvo), PersonagemDerrotadoError);
});

test("a habilidade especial exige energia suficiente", () => {
  const mago = new Mago("Ícaro");
  const alvo = new Guerreiro("Alvo");

  for (let indice = 0; indice < 8; indice += 1) {
    mago.atacar(alvo);
    alvo.restaurar();
  }

  assert.equal(mago.energia, 0);
  assert.throws(() => mago.usarHabilidadeEspecial(alvo), EnergiaInsuficienteError);
});

test("a batalha rejeita um duelo de um personagem contra si mesmo", () => {
  const guerreiro = new Guerreiro("Único");
  assert.throws(() => new Batalha().duelar(guerreiro, guerreiro), BatalhaInvalidaError);
});

test("a batalha rejeita equipes vazias ou com personagens repetidos", () => {
  const guerreiro = new Guerreiro("Ares");
  const mago = new Mago("Merlin");
  const batalha = new Batalha();

  assert.throws(() => batalha.batalharEmEquipes([], [mago]), BatalhaInvalidaError);
  assert.throws(() => batalha.batalharEmEquipes([guerreiro], [guerreiro]), BatalhaInvalidaError);
});

test("o cadastro impede nomes duplicados ignorando maiúsculas", () => {
  const registros = [{ nome: "Arthon" }];
  assert.throws(() => validarNomeUnico("arthon", registros), PersonagemDuplicadoError);
  assert.doesNotThrow(() => validarNomeUnico("Lyria", registros));
});

test("a busca lança erro quando o personagem não existe", () => {
  const registros = [{ nome: "Arthon", tipo: "Guerreiro" }];

  assert.equal(exigirRegistro("arthon", registros).tipo, "Guerreiro");
  assert.throws(() => exigirRegistro("Desconhecido", registros), PersonagemNaoEncontradoError);
});

test("o duelo inicia com os dois combatentes restaurados e retorna um resultado", () => {
  class GuerreiroObservavel extends Guerreiro {
    restauracoes = 0;
    restaurar() {
      this.restauracoes += 1;
      super.restaurar();
    }
  }
  class MagoObservavel extends Mago {
    restauracoes = 0;
    restaurar() {
      this.restauracoes += 1;
      super.restaurar();
    }
  }

  const guerreiro = new GuerreiroObservavel("Ares");
  const mago = new MagoObservavel("Merlin");
  guerreiro.receberDano(20);
  mago.receberDano(20);
  const resultado = new Batalha().duelar(guerreiro, mago);

  assert.ok(["A", "B", "Empate"].includes(resultado));
  assert.equal(guerreiro.restauracoes, 1);
  assert.equal(mago.restauracoes, 1);
});

test("a batalha em equipes informa a quantidade de sobreviventes", () => {
  const equipeA = [new Paladino("Defensor A"), new Guerreiro("Guerreiro A")];
  const equipeB = [new Mago("Mago B")];
  const resultado = new Batalha().batalharEmEquipes(equipeA, equipeB);

  assert.ok(resultado.sobreviventesA >= 0 && resultado.sobreviventesA <= equipeA.length);
  assert.ok(resultado.sobreviventesB >= 0 && resultado.sobreviventesB <= equipeB.length);
  assert.ok(["A", "B", "Empate"].includes(resultado.vencedor));
});

test("o modo Sobrevivência retorna um resultado booleano", () => {
  const guerreiro = new Guerreiro("Sobrevivente");
  const adversarios = [new Mago("Primeiro adversário")];
  const resultado = new Batalha().sobreviver(guerreiro, adversarios);

  assert.equal(typeof resultado, "boolean");
});


test("o Curandeiro pode gastar energia para recuperar a vida de um aliado", () => {
  const curandeiro = new Curandeiro("Luz");
  const aliado = new Guerreiro("Protetor");
  aliado.receberDano(50);

  const recuperado = curandeiro.curarAliado(aliado);

  assert.equal(recuperado, 25);
  assert.equal(aliado.vida, 125);
  assert.equal(curandeiro.energia, 95);
});

test("o Arqueiro aplica dano crítico quando a chance é ativada", () => {
  const randomOriginal = Math.random;
  Math.random = () => 0.1;
  try {
    const arqueiro = new Arqueiro("Precisão");
    const alvo = new Guerreiro("Alvo");
    const dano = arqueiro.atacar(alvo);
    assert.ok(dano >= 50);
  } finally {
    Math.random = randomOriginal;
  }
});

test("o Ninja consegue esquivar quando a chance de evasão é ativada", () => {
  const randomOriginal = Math.random;
  Math.random = () => 0.1;
  try {
    const ninja = new Ninja("Sombra");
    const vidaAntes = ninja.vida;
    const danoRecebido = ninja.receberDano(40);
    assert.equal(danoRecebido, 0);
    assert.equal(ninja.vida, vidaAntes);
  } finally {
    Math.random = randomOriginal;
  }
});
