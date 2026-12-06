export class Personagem {
    nome;
    vidaBase;
    ataqueBase;
    defesaBase;
    energiaBase;
    elemento;
    _vida;
    _energia;
    _nivel = 1;
    constructor(nome, vidaBase, ataqueBase, defesaBase, energiaBase, elemento) {
        this.nome = nome;
        this.vidaBase = vidaBase;
        this.ataqueBase = ataqueBase;
        this.defesaBase = defesaBase;
        this.energiaBase = energiaBase;
        this.elemento = elemento;
        this._vida = vidaBase;
        this._energia = energiaBase;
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
        return this.vidaBase + (this._nivel - 1) * 12;
    }
    get energiaMaxima() {
        return this.energiaBase + (this._nivel - 1) * 4;
    }
    get ataque() {
        return this.ataqueBase + (this._nivel - 1) * 2;
    }
    get defesa() {
        return this.defesaBase + Math.floor((this._nivel - 1) * 0.8);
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
        this._nivel = Math.max(1, Math.floor(nivel));
        this._vida = this.vidaMaxima;
        this._energia = this.energiaMaxima;
    }
    receberDano(dano) {
        const danoFinal = Math.max(1, Math.floor(dano));
        const vidaAnterior = this._vida;
        this._vida = Math.max(0, this._vida - danoFinal);
        return vidaAnterior - this._vida;
    }
    recuperarVida(valor) {
        const vidaAnterior = this._vida;
        this._vida = Math.min(this.vidaMaxima, this._vida + Math.max(0, Math.floor(valor)));
        return this._vida - vidaAnterior;
    }
    recuperarEnergia(valor) {
        const energiaAnterior = this._energia;
        this._energia = Math.min(this.energiaMaxima, this._energia + Math.max(0, Math.floor(valor)));
        return this._energia - energiaAnterior;
    }
    atacar(alvo) {
        if (!this.estaVivo || !alvo.estaVivo)
            return 0;
        const podeUsarEspecial = this._energia >= this.custoEspecial;
        const multiplicador = podeUsarEspecial ? this.multiplicadorAtaque : 1;
        if (podeUsarEspecial) {
            this._energia -= this.custoEspecial;
        }
        else {
            this.recuperarEnergia(8);
        }
        const danoBruto = Math.floor(this.ataque * multiplicador);
        const dano = Math.max(1, danoBruto - Math.floor(alvo.defesa * 0.45));
        const danoAplicado = alvo.receberDano(dano);
        this.aplicarEfeitoEspecial(danoAplicado);
        return danoAplicado;
    }
    aplicarEfeitoEspecial(_danoCausado) {
        // Classes específicas podem adicionar efeitos após o ataque.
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
    get multiplicadorAtaque() { return 1.2; }
}
export class Mago extends Personagem {
    constructor(nome) {
        super(nome, 105, 39, 4, 120, "Raio");
    }
    get multiplicadorAtaque() { return 1.3; }
}
export class Arqueiro extends Personagem {
    constructor(nome) {
        super(nome, 120, 34, 6, 90, "Gelo");
    }
    get multiplicadorAtaque() { return 1.22; }
}
export class Curandeiro extends Personagem {
    constructor(nome) {
        super(nome, 130, 25, 7, 115, "Natureza");
    }
    get multiplicadorAtaque() { return 1.08; }
    aplicarEfeitoEspecial(_danoCausado) {
        this.recuperarVida(7);
    }
}
export class Paladino extends Personagem {
    constructor(nome) {
        super(nome, 165, 28, 13, 85, "Fogo");
    }
    get multiplicadorAtaque() { return 1.14; }
}
export class Vampiro extends Personagem {
    constructor(nome) {
        super(nome, 135, 33, 8, 95, "Natureza");
    }
    get multiplicadorAtaque() { return 1.16; }
    aplicarEfeitoEspecial(danoCausado) {
        this.recuperarVida(Math.floor(danoCausado * 0.12));
    }
}
export class Ninja extends Personagem {
    constructor(nome) {
        super(nome, 112, 37, 5, 100, "Gelo");
    }
    get multiplicadorAtaque() { return 1.28; }
}
/** Classe de batalha mantida como ponto central para simulações simples. */
export class Batalha {
    duelar(primeiro, segundo) {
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
        equipeA.forEach((personagem) => personagem.restaurar());
        equipeB.forEach((personagem) => personagem.restaurar());
        let turnoA = 0;
        let turnoB = 0;
        let rodada = 0;
        while (equipeA.some((p) => p.estaVivo) &&
            equipeB.some((p) => p.estaVivo) &&
            rodada < 200) {
            const atacanteA = equipeA.find((p, indice) => indice >= turnoA && p.estaVivo)
                ?? equipeA.find((p) => p.estaVivo);
            const defensorB = equipeB.find((p, indice) => indice >= turnoB && p.estaVivo)
                ?? equipeB.find((p) => p.estaVivo);
            if (!atacanteA || !defensorB)
                break;
            atacanteA.atacar(defensorB);
            if (!defensorB.estaVivo)
                turnoB = equipeB.indexOf(defensorB) + 1;
            const atacanteB = equipeB.find((p) => p.estaVivo);
            const defensorA = equipeA.find((p) => p.estaVivo);
            if (atacanteB && defensorA) {
                atacanteB.atacar(defensorA);
                if (!defensorA.estaVivo)
                    turnoA = equipeA.indexOf(defensorA) + 1;
            }
            rodada += 1;
        }
        const sobreviventesA = equipeA.filter((p) => p.estaVivo).length;
        const sobreviventesB = equipeB.filter((p) => p.estaVivo).length;
        const vencedor = sobreviventesA > sobreviventesB
            ? "A"
            : sobreviventesB > sobreviventesA ? "B" : "Empate";
        return { vencedor, sobreviventesA, sobreviventesB };
    }
    sobreviver(personagem, adversarios) {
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
}
