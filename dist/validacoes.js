import { PersonagemDuplicadoError, PersonagemNaoEncontradoError } from "./erros.js";
function normalizarNome(nome) {
    return nome.trim().toLocaleLowerCase("pt-BR");
}
/** Impede nomes vazios ou repetidos, ignorando diferenças entre maiúsculas e minúsculas. */
export function validarNomeUnico(nome, registros) {
    const nomeNormalizado = normalizarNome(nome);
    if (!nomeNormalizado) {
        throw new Error("Digite um nome para o personagem.");
    }
    const duplicado = registros.some((registro) => normalizarNome(registro.nome) === nomeNormalizado);
    if (duplicado) {
        throw new PersonagemDuplicadoError(nome.trim());
    }
}
/** Localiza um registro pelo nome ou lança uma exceção específica. */
export function exigirRegistro(nome, registros) {
    const registro = registros.find((item) => normalizarNome(item.nome) === normalizarNome(nome));
    if (!registro) {
        throw new PersonagemNaoEncontradoError(nome);
    }
    return registro;
}
