import { PersonagemDuplicadoError, PersonagemNaoEncontradoError } from "./erros.js";

export interface RegistroComNome {
  nome: string;
}

function normalizarNome(nome: string): string {
  return nome.trim().toLocaleLowerCase("pt-BR");
}

/** Impede nomes vazios ou repetidos, ignorando diferenças entre maiúsculas e minúsculas. */
export function validarNomeUnico<T extends RegistroComNome>(
  nome: string,
  registros: readonly T[]
): void {
  const nomeNormalizado = normalizarNome(nome);

  if (!nomeNormalizado) {
    throw new Error("Digite um nome para o personagem.");
  }

  const duplicado = registros.some(
    (registro) => normalizarNome(registro.nome) === nomeNormalizado
  );

  if (duplicado) {
    throw new PersonagemDuplicadoError(nome.trim());
  }
}

/** Localiza um registro pelo nome ou lança uma exceção específica. */
export function exigirRegistro<T extends RegistroComNome>(
  nome: string,
  registros: readonly T[]
): T {
  const registro = registros.find(
    (item) => normalizarNome(item.nome) === normalizarNome(nome)
  );

  if (!registro) {
    throw new PersonagemNaoEncontradoError(nome);
  }

  return registro;
}
