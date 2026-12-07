import { BatalhaInvalidaError, EnergiaInsuficienteError, PersonagemDerrotadoError } from "./erros.js";
/** Classe-base que concentra estado e regras comuns a todos os campeões. */
export class Personagem {
    nome;
    _vidaBase;
    _ataqueBase;
    _defesaBase;
    _energiaBase;
    elemento;
    _vida;
    _energia;
    _nivel = 1;
    constructor(nome, _vidaBase, _ataqueBase, _defesaBase, _energiaBase, elemento) {
        this.nome = nome;
        this._vidaBase = _vidaBase;
        this._ataqueBase = _ataqueBase;
        this._defesaBase = _defesaBase;
        this._energiaBase = _energiaBase;
        this.elemento = elemento;
        if (!nome.trim()) {
            throw new BatalhaInvalidaError("O personagem precisa ter um nome.");
        }
        this._vida = _vidaBase;
        this._energia = _energiaBase;
    }
    get vida() {
        return this._vida;
    }
    get energia() {
        return this._energia;
    }
    get nivel() {
        return this._nivel;
    }
    get vidaMaxima() {
        return this._vidaBase + (this._nivel - 1) * 12;
    }
    get energiaMaxima() {
        return this._energiaBase + (this._nivel - 1) * 4;
    }
    get ataque() {
        return this._ataqueBase + (this._nivel - 1) * 2;
    }
    get defesa() {
        return this._defesaBase + Math.floor((this._nivel - 1) * 0.8);
    }
    get estaVivo() {
        return this._vida > 0;
    }
    get multiplicadorAtaque() {
        return 1;
    }
    get custoEspecial() {
        return 15;
    }
    definirNivel(nivel) {
        if (!Number.isFinite(nivel) || nivel < 1) {
            throw new BatalhaInvalidaError("O nível do personagem deve ser um número igual ou superior a 1.");
        }
        this._nivel = Math.floor(nivel);
        this._vida = this.vidaMaxima;
        this._energia = this.energiaMaxima;
    }
    receberDano(dano) {
        if (!this.estaVivo)
            return 0;
        const valor = Number.isFinite(dano) ? Math.max(1, Math.floor(dano)) : 1;
        const vidaAnterior = this._vida;
        this._vida = Math.max(0, this._vida - valor);
        return vidaAnterior - this._vida;
    }
    recuperarVida(valor) {
        const quantidade = Number.isFinite(valor) ? Math.max(0, Math.floor(valor)) : 0;
        const vidaAnterior = this._vida;
        this._vida = Math.min(this.vidaMaxima, this._vida + quantidade);
        return this._vida - vidaAnterior;
    }
    recuperarEnergia(valor) {
        const quantidade = Number.isFinite(valor) ? Math.max(0, Math.floor(valor)) : 0;
        const energiaAnterior = this._energia;
        this._energia = Math.min(this.energiaMaxima, this._energia + quantidade);
        return this._energia - energiaAnterior;
    }
    /** Ataque comum: usa a habilidade especial automaticamente quando há energia. */
    atacar(alvo) {
        this.validarAtaque(alvo);
        if (this._energia >= this.custoEspecial) {
            this.consumirEnergia(this.custoEspecial);
            return this.executarAtaque(alvo, this.multiplicadorAtaque);
        }
        this.recuperarEnergia(8);
        return this.executarAtaque(alvo, 1);
    }
    /** Permite solicitar a habilidade especial explicitamente e trata falta de energia. */
    usarHabilidadeEspecial(alvo) {
        this.validarAtaque(alvo);
        this.consumirEnergia(this.custoEspecial);
        return this.executarAtaque(alvo, this.multiplicadorAtaque);
    }
    consumirEnergia(quantidade) {
        if (this._energia < quantidade) {
            throw new EnergiaInsuficienteError(this.nome, quantidade, this._energia);
        }
        this._energia -= quantidade;
    }
    validarAtaque(alvo) {
        if (!this.estaVivo) {
            throw new PersonagemDerrotadoError(this.nome, "atacar");
        }
        if (!alvo.estaVivo) {
            throw new PersonagemDerrotadoError(alvo.nome, "ser alvo de um ataque");
        }
        if (alvo === this) {
            throw new BatalhaInvalidaError("Um personagem não pode atacar a si mesmo.");
        }
    }
    executarAtaque(alvo, multiplicador) {
        const danoBruto = Math.floor(this.ataque * multiplicador);
        const danoCalculado = Math.max(1, danoBruto - Math.floor(alvo.defesa * 0.45));
        const danoAplicado = alvo.receberDano(danoCalculado);
        this.aplicarEfeitoEspecial(danoAplicado);
        return danoAplicado;
    }
    aplicarEfeitoEspecial(_danoCausado) {
        // As subclasses podem sobrescrever este método para adicionar habilidades próprias.
    }
    restaurar() {
        this._vida = this.vidaMaxima;
        this._energia = this.energiaMaxima;
    }
}
export class Guerreiro extends Personagem {
    constructor(nome) {
        super(nome, 150, 31, 9, 65, "Fogo");
    }
    get multiplicadorAtaque() {
        return 1.2;
    }
}
export class Mago extends Personagem {
    constructor(nome) {
        super(nome, 105, 39, 4, 120, "Raio");
    }
    get multiplicadorAtaque() {
        return 1.3;
    }
}
/** O Arqueiro tem chance de aplicar um golpe crítico. */
export class Arqueiro extends Personagem {
    constructor(nome) {
        super(nome, 120, 34, 6, 90, "Gelo");
    }
    get multiplicadorAtaque() {
        return Math.random() < 0.25 ? 1.8 : 1.22;
    }
}
/** O Curandeiro recupera vida depois de realizar um ataque. */
export class Curandeiro extends Personagem {
    constructor(nome) {
        super(nome, 130, 25, 7, 115, "Natureza");
    }
    get multiplicadorAtaque() {
        return 1.08;
    }
    aplicarEfeitoEspecial(_danoCausado) {
        this.recuperarVida(7);
    }
    /** Recupera até 25 pontos de vida de um aliado por 20 pontos de energia. */
    curarAliado(aliado) {
        if (!this.estaVivo) {
            throw new PersonagemDerrotadoError(this.nome, "curar um aliado");
        }
        if (!aliado.estaVivo) {
            throw new PersonagemDerrotadoError(aliado.nome, "receber cura");
        }
        if (aliado === this) {
            throw new BatalhaInvalidaError("O Curandeiro deve escolher outro personagem para curar.");
        }
        this.consumirEnergia(20);
        return aliado.recuperarVida(25);
    }
}
/** O Paladino recebe 25% menos dano dos ataques. */
export class Paladino extends Personagem {
    constructor(nome) {
        super(nome, 165, 28, 13, 85, "Fogo");
    }
    get multiplicadorAtaque() {
        return 1.14;
    }
    receberDano(dano) {
        return super.receberDano(Math.ceil(dano * 0.75));
    }
}
/** O Vampiro recupera 12% do dano efetivamente causado. */
export class Vampiro extends Personagem {
    constructor(nome) {
        super(nome, 135, 33, 8, 95, "Natureza");
    }
    get multiplicadorAtaque() {
        return 1.16;
    }
    aplicarEfeitoEspecial(danoCausado) {
        this.recuperarVida(Math.floor(danoCausado * 0.12));
    }
}
/** O Ninja tem 20% de chance de esquivar de um ataque recebido. */
export class Ninja extends Personagem {
    constructor(nome) {
        super(nome, 112, 37, 5, 100, "Gelo");
    }
    get multiplicadorAtaque() {
        return 1.28;
    }
    receberDano(dano) {
        if (Math.random() < 0.2)
            return 0;
        return super.receberDano(dano);
    }
}
/** Responsável pelas regras centrais das modalidades de batalha. */
export class Batalha {
    duelar(primeiro, segundo) {
        if (primeiro === segundo) {
            throw new BatalhaInvalidaError("Escolha dois personagens diferentes para o duelo.");
        }
        primeiro.restaurar();
        segundo.restaurar();
        let rodada = 0;
        while (primeiro.estaVivo && segundo.estaVivo && rodada < 100) {
            primeiro.atacar(segundo);
            if (segundo.estaVivo)
                segundo.atacar(primeiro);
            rodada += 1;
        }
        if (primeiro.estaVivo && !segundo.estaVivo)
            return "A";
        if (segundo.estaVivo && !primeiro.estaVivo)
            return "B";
        return "Empate";
    }
    duelarAnimado(primeiro, segundo) {
        return this.duelar(primeiro, segundo);
    }
    batalharEmEquipes(equipeA, equipeB) {
        this.validarEquipes(equipeA, equipeB);
        equipeA.forEach((personagem) => personagem.restaurar());
        equipeB.forEach((personagem) => personagem.restaurar());
        let turnoA = 0;
        let turnoB = 0;
        let rodada = 0;
        while (equipeA.some((personagem) => personagem.estaVivo) &&
            equipeB.some((personagem) => personagem.estaVivo) &&
            rodada < 200) {
            const atacanteA = equipeA.find((personagem, indice) => indice >= turnoA && personagem.estaVivo)
                ?? equipeA.find((personagem) => personagem.estaVivo);
            const defensorB = equipeB.find((personagem, indice) => indice >= turnoB && personagem.estaVivo)
                ?? equipeB.find((personagem) => personagem.estaVivo);
            if (!atacanteA || !defensorB)
                break;
            atacanteA.atacar(defensorB);
            if (!defensorB.estaVivo)
                turnoB = equipeB.indexOf(defensorB) + 1;
            const atacanteB = equipeB.find((personagem) => personagem.estaVivo);
            const defensorA = equipeA.find((personagem) => personagem.estaVivo);
            if (atacanteB && defensorA) {
                atacanteB.atacar(defensorA);
                if (!defensorA.estaVivo)
                    turnoA = equipeA.indexOf(defensorA) + 1;
            }
            rodada += 1;
        }
        const sobreviventesA = equipeA.filter((personagem) => personagem.estaVivo).length;
        const sobreviventesB = equipeB.filter((personagem) => personagem.estaVivo).length;
        const vencedor = sobreviventesA > sobreviventesB
            ? "A"
            : sobreviventesB > sobreviventesA ? "B" : "Empate";
        return { vencedor, sobreviventesA, sobreviventesB };
    }
    sobreviver(personagem, adversarios) {
        if (adversarios.length === 0) {
            throw new BatalhaInvalidaError("O modo Sobrevivência precisa de pelo menos um adversário.");
        }
        if (adversarios.includes(personagem)) {
            throw new BatalhaInvalidaError("O personagem não pode enfrentar a si mesmo no modo Sobrevivência.");
        }
        personagem.restaurar();
        for (const adversario of adversarios) {
            if (!personagem.estaVivo)
                return false;
            adversario.restaurar();
            let rodada = 0;
            while (personagem.estaVivo && adversario.estaVivo && rodada < 100) {
                personagem.atacar(adversario);
                if (adversario.estaVivo)
                    adversario.atacar(personagem);
                rodada += 1;
            }
            if (!personagem.estaVivo)
                return false;
        }
        return personagem.estaVivo;
    }
    validarEquipes(equipeA, equipeB) {
        if (equipeA.length === 0 || equipeB.length === 0) {
            throw new BatalhaInvalidaError("Cada equipe precisa ter pelo menos um personagem.");
        }
        const todos = [...equipeA, ...equipeB];
        if (new Set(todos).size !== todos.length) {
            throw new BatalhaInvalidaError("Um personagem não pode aparecer mais de uma vez ou participar das duas equipes.");
        }
    }
}
