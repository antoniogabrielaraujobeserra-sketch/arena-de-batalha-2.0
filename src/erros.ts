/** Exceções de domínio apresentadas pela Arena de Batalha. */
export class PersonagemDuplicadoError extends Error {
  constructor(nome: string) {
    super(`Já existe um personagem chamado "${nome}". Escolha outro nome.`);
    this.name = "PersonagemDuplicadoError";
  }
}

export class PersonagemNaoEncontradoError extends Error {
  constructor(nome: string) {
    super(`O personagem "${nome}" não foi encontrado na coleção.`);
    this.name = "PersonagemNaoEncontradoError";
  }
}

export class PersonagemDerrotadoError extends Error {
  constructor(nome: string, acao = "realizar esta ação") {
    super(`O personagem "${nome}" está derrotado e não pode ${acao}.`);
    this.name = "PersonagemDerrotadoError";
  }
}

export class EnergiaInsuficienteError extends Error {
  constructor(nome: string, necessario: number, atual: number) {
    super(`${nome} precisa de ${necessario} pontos de energia para executar esta habilidade, mas possui ${atual}.`);
    this.name = "EnergiaInsuficienteError";
  }
}

export class BatalhaInvalidaError extends Error {
  constructor(mensagem: string) {
    super(mensagem);
    this.name = "BatalhaInvalidaError";
  }
}
