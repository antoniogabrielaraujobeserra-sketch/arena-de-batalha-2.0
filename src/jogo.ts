export type Elemento = "Fogo" | "Natureza" | "Gelo" | "Raio";
export type TipoPersonagem =
  | "Guerreiro"
  | "Mago"
  | "Arqueiro"
  | "Curandeiro"
  | "Paladino"
  | "Vampiro"
  | "Ninja";

export abstract class Personagem {
  private _vida: number;
  private _energia: number;
  private _nivel = 1;

  protected constructor(
    public readonly nome: string,
    private readonly vidaBase: number,
    private readonly ataqueBase: number,
    private readonly defesaBase: number,
    private readonly energiaBase: number,
    public readonly elemento: Elemento
  ) {
    this._vida = vidaBase;
    this._energia = energiaBase;
  }

  get vida(): number {
    return this._vida;
  }

  get energia(): number {
    return this._energia;
  }

  get nivel(): number {
    return this._nivel;
  }

  get vidaMaxima(): number {
    return this.vidaBase + (this._nivel - 1) * 12;
  }

  get energiaMaxima(): number {
    return this.energiaBase + (this._nivel - 1) * 4;
  }

  get ataque(): number {
    return this.ataqueBase + (this._nivel - 1) * 2;
  }

  get defesa(): number {
    return this.defesaBase + Math.floor((this._nivel - 1) * 0.8);
  }

  get estaVivo(): boolean {
    return this._vida > 0;
  }

  protected get multiplicadorAtaque(): number {
    return 1;
  }

  protected get custoEspecial(): number {
    return 15;
  }

  definirNivel(nivel: number): void {
    this._nivel = Math.max(1, Math.floor(nivel));
    this._vida = this.vidaMaxima;
    this._energia = this.energiaMaxima;
  }

  receberDano(dano: number): number {
    const danoFinal = Math.max(1, Math.floor(dano));
    const vidaAnterior = this._vida;
    this._vida = Math.max(0, this._vida - danoFinal);
    return vidaAnterior - this._vida;
  }

  recuperarVida(valor: number): number {
    const vidaAnterior = this._vida;
    this._vida = Math.min(this.vidaMaxima, this._vida + Math.max(0, Math.floor(valor)));
    return this._vida - vidaAnterior;
  }

  recuperarEnergia(valor: number): number {
    const energiaAnterior = this._energia;
    this._energia = Math.min(this.energiaMaxima, this._energia + Math.max(0, Math.floor(valor)));
    return this._energia - energiaAnterior;
  }

  atacar(alvo: Personagem): number {
    if (!this.estaVivo || !alvo.estaVivo) return 0;

    const podeUsarEspecial = this._energia >= this.custoEspecial;
    const multiplicador = podeUsarEspecial ? this.multiplicadorAtaque : 1;
    if (podeUsarEspecial) {
      this._energia -= this.custoEspecial;
    } else {
      this.recuperarEnergia(8);
    }

    const danoBruto = Math.floor(this.ataque * multiplicador);
    const dano = Math.max(1, danoBruto - Math.floor(alvo.defesa * 0.45));
    const danoAplicado = alvo.receberDano(dano);
    this.aplicarEfeitoEspecial(danoAplicado);
    return danoAplicado;
  }

  protected aplicarEfeitoEspecial(_danoCausado: number): void {
    // Classes específicas podem adicionar efeitos após o ataque.
  }

  restaurar(): void {
    this._vida = this.vidaMaxima;
    this._energia = this.energiaMaxima;
  }
}

export class Guerreiro extends Personagem {
  constructor(nome: string) {
    super(nome, 150, 31, 9, 65, "Fogo");
  }
  protected override get multiplicadorAtaque(): number { return 1.2; }
}

export class Mago extends Personagem {
  constructor(nome: string) {
    super(nome, 105, 39, 4, 120, "Raio");
  }
  protected override get multiplicadorAtaque(): number { return 1.3; }
}

export class Arqueiro extends Personagem {
  constructor(nome: string) {
    super(nome, 120, 34, 6, 90, "Gelo");
  }
  protected override get multiplicadorAtaque(): number { return 1.22; }
}

export class Curandeiro extends Personagem {
  constructor(nome: string) {
    super(nome, 130, 25, 7, 115, "Natureza");
  }
  protected override get multiplicadorAtaque(): number { return 1.08; }
  protected override aplicarEfeitoEspecial(_danoCausado: number): void {
    this.recuperarVida(7);
  }
}

export class Paladino extends Personagem {
  constructor(nome: string) {
    super(nome, 165, 28, 13, 85, "Fogo");
  }
  protected override get multiplicadorAtaque(): number { return 1.14; }
}

export class Vampiro extends Personagem {
  constructor(nome: string) {
    super(nome, 135, 33, 8, 95, "Natureza");
  }
  protected override get multiplicadorAtaque(): number { return 1.16; }
  protected override aplicarEfeitoEspecial(danoCausado: number): void {
    this.recuperarVida(Math.floor(danoCausado * 0.12));
  }
}

export class Ninja extends Personagem {
  constructor(nome: string) {
    super(nome, 112, 37, 5, 100, "Gelo");
  }
  protected override get multiplicadorAtaque(): number { return 1.28; }
}

export type LadoVencedor = "A" | "B" | "Empate";

/** Classe de batalha mantida como ponto central para simulações simples. */
export class Batalha {
  duelar(primeiro: Personagem, segundo: Personagem): LadoVencedor {
    primeiro.restaurar();
    segundo.restaurar();
    let rodada = 0;

    while (primeiro.estaVivo && segundo.estaVivo && rodada < 100) {
      primeiro.atacar(segundo);
      if (segundo.estaVivo) segundo.atacar(primeiro);
      rodada += 1;
    }

    if (primeiro.estaVivo && !segundo.estaVivo) return "A";
    if (segundo.estaVivo && !primeiro.estaVivo) return "B";
    return "Empate";
  }

  duelarAnimado(primeiro: Personagem, segundo: Personagem): LadoVencedor {
    return this.duelar(primeiro, segundo);
  }

  batalharEmEquipes(equipeA: Personagem[], equipeB: Personagem[]): {
    vencedor: LadoVencedor;
    sobreviventesA: number;
    sobreviventesB: number;
  } {
    equipeA.forEach((personagem) => personagem.restaurar());
    equipeB.forEach((personagem) => personagem.restaurar());
    let turnoA = 0;
    let turnoB = 0;
    let rodada = 0;

    while (
      equipeA.some((p) => p.estaVivo) &&
      equipeB.some((p) => p.estaVivo) &&
      rodada < 200
    ) {
      const atacanteA = equipeA.find((p, indice) => indice >= turnoA && p.estaVivo)
        ?? equipeA.find((p) => p.estaVivo);
      const defensorB = equipeB.find((p, indice) => indice >= turnoB && p.estaVivo)
        ?? equipeB.find((p) => p.estaVivo);
      if (!atacanteA || !defensorB) break;
      atacanteA.atacar(defensorB);
      if (!defensorB.estaVivo) turnoB = equipeB.indexOf(defensorB) + 1;

      const atacanteB = equipeB.find((p) => p.estaVivo);
      const defensorA = equipeA.find((p) => p.estaVivo);
      if (atacanteB && defensorA) {
        atacanteB.atacar(defensorA);
        if (!defensorA.estaVivo) turnoA = equipeA.indexOf(defensorA) + 1;
      }
      rodada += 1;
    }

    const sobreviventesA = equipeA.filter((p) => p.estaVivo).length;
    const sobreviventesB = equipeB.filter((p) => p.estaVivo).length;
    const vencedor: LadoVencedor = sobreviventesA > sobreviventesB
      ? "A"
      : sobreviventesB > sobreviventesA ? "B" : "Empate";
    return { vencedor, sobreviventesA, sobreviventesB };
  }

  sobreviver(personagem: Personagem, adversarios: Personagem[]): boolean {
    personagem.restaurar();
    for (const adversario of adversarios) {
      if (!personagem.estaVivo) return false;
      adversario.restaurar();
      let rodada = 0;
      while (personagem.estaVivo && adversario.estaVivo && rodada < 100) {
        personagem.atacar(adversario);
        if (adversario.estaVivo) adversario.atacar(personagem);
        rodada += 1;
      }
      if (!personagem.estaVivo) return false;
    }
    return personagem.estaVivo;
  }
}
