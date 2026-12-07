# Arena de Batalha 2.0

**Instituto Federal de Educação, Ciência e Tecnologia do Piauí (IFPI)**  
**Curso:** Análise e Desenvolvimento de Sistemas (ADS)  
**Disciplina:** Programação Orientada a Objetos  
**Professor:** Ely  
**Tecnologias:** TypeScript, HTML e CSS

## Identificação

**Desenvolvedor:** Antonio Gabriel Araujo Beserra  
**GitHub:** [@antoniogabrielaraujobeserra-sketch](https://github.com/antoniogabrielaraujobeserra-sketch)  
**Repositório:** [arena-de-batalha-2.0](https://github.com/antoniogabrielaraujobeserra-sketch/arena-de-batalha-2.0)

## Descrição

Arena de Batalha 2.0 é um jogo de fantasia medieval executado no navegador. O jogador pode criar personagens de diferentes classes, formar equipes, escolher modalidades de batalha e acompanhar os confrontos em uma arena com barras de vida e energia, registro de ações e efeitos visuais.

O projeto utiliza Programação Orientada a Objetos em TypeScript e separa as regras de negócio da interface web.

## Funcionalidades

### Personagens

A aplicação possui sete classes derivadas da classe abstrata `Personagem`:

| Personagem | Habilidade ou característica |
|---|---|
| Guerreiro | Ataque físico fortalecido. |
| Mago | Alto poder de ataque e reserva de energia. |
| Arqueiro | Chance de 25% de aplicar um golpe crítico. |
| Curandeiro | Pode gastar 20 pontos de energia para recuperar até 25 pontos de vida de um aliado; também recupera 7 pontos após atacar. |
| Paladino | Recebe 25% menos dano dos ataques. |
| Vampiro | Recupera 12% do dano efetivamente causado. |
| Ninja | Possui 20% de chance de esquivar de um ataque recebido. |

### Modos de batalha

- **Duelo:** dois personagens batalham até um deles ser derrotado ou o combate terminar empatado.
- **Equipes:** dois grupos se enfrentam; o resultado considera a quantidade de sobreviventes.
- **Sobrevivência:** um personagem enfrenta os adversários da coleção em sequência.

### Progressão e persistência

- Ganho de experiência (XP) após as batalhas.
- Evolução de nível e aumento dos atributos.
- Conquistas por objetivos alcançados.
- Estatísticas de vitórias, derrotas, empates e batalhas concluídas.
- Histórico das últimas 30 batalhas.
- Salvamento da coleção e do progresso no `localStorage` do navegador.

### Interface

- Cadastro, seleção e remoção de personagens.
- Visualização dos atributos, níveis e progresso de XP.
- Arena com barras de vida e energia.
- Animações de ataque, impacto e dano.
- Mensagens de validação e de erro.

## Diferenciais criativos

A identidade do jogo combina fantasia medieval com habilidades específicas para cada classe, fazendo com que os personagens tenham comportamentos diferentes durante os confrontos. Além das modalidades de batalha, o projeto incorpora um sistema de progressão e recursos que mantêm o avanço do jogador entre as partidas:

- **Habilidades próprias das classes:** golpe crítico do Arqueiro, cura do Curandeiro, resistência do Paladino, recuperação de vida do Vampiro e esquiva do Ninja.
- **Evolução dos personagens:** as batalhas concedem experiência (XP), permitindo subir de nível e melhorar atributos.
- **Conquistas:** objetivos alcançados durante a progressão são registrados no jogo.
- **Histórico e estatísticas:** o jogador pode acompanhar resultados, vitórias, derrotas, empates e as últimas 30 batalhas.
- **Persistência:** personagens e progresso são salvos no `localStorage` do navegador.
- **Apresentação dos combates:** animações de ataque, impacto e dano acompanham as ações na arena.

## Programação Orientada a Objetos

### Encapsulamento

A classe `Personagem` mantém os atributos internos privados seguindo o padrão `_nomeAtributo`, como `_vida`, `_energia`, `_nivel`, `_vidaBase`, `_ataqueBase`, `_defesaBase` e `_energiaBase`. Getters públicos permitem consultar os valores e métodos controlados alteram o estado.

### Herança e reutilização com `super`

`Guerreiro`, `Mago`, `Arqueiro`, `Curandeiro`, `Paladino`, `Vampiro` e `Ninja` herdam de `Personagem`. Os construtores das subclasses usam `super(...)` para inicializar os atributos compartilhados.

### Polimorfismo e sobrescrita

As subclasses sobrescrevem comportamentos como o multiplicador de ataque e, quando necessário, o recebimento de dano ou os efeitos especiais. Assim, cada classe mantém regras próprias sem duplicar a lógica central de combate.

### Separação entre regras e interface

- `src/jogo.ts`: classes de domínio, personagens e regras de batalha.
- `src/erros.ts`: exceções personalizadas do domínio.
- `src/validacoes.ts`: validações reutilizáveis para cadastro e busca de personagens.
- `src/main.ts`: integração com HTML, atualização visual, animações e persistência.

## Tratamento de exceções

O projeto define exceções específicas para situações inválidas:

| Exceção | Situação tratada |
|---|---|
| `PersonagemDuplicadoError` | Tentativa de cadastrar um nome já existente. |
| `PersonagemNaoEncontradoError` | Busca por personagem que não está na coleção. |
| `PersonagemDerrotadoError` | Tentativa de um personagem derrotado realizar uma ação de combate. |
| `EnergiaInsuficienteError` | Uso de habilidade especial sem energia suficiente. |
| `BatalhaInvalidaError` | Seleção ou configuração inválida de uma batalha. |

As exceções são lançadas com `throw` nas regras e validações. A interface utiliza `try/catch` para apresentar mensagens compreensíveis ao jogador.

## Testes automatizados

Os testes utilizam o test runner nativo do Node.js, sem dependência de framework externo. Os 18 cenários cobrem:

1. Criação das sete classes e atributos iniciais.
2. Aplicação de dano em um ataque.
3. Limite máximo de recuperação de vida.
4. Habilidade de cura do Curandeiro.
5. Recuperação de vida do Vampiro.
6. Redução de dano do Paladino.
7. Bloqueio de ataque por personagem derrotado.
8. Exceção por energia insuficiente.
9. Rejeição de duelo de um personagem contra si mesmo.
10. Validação de equipes vazias ou com personagens repetidos.
11. Bloqueio de nomes duplicados.
12. Exceção ao buscar personagem inexistente.
13. Resultado válido do duelo e restauração dos combatentes.
14. Contagem de sobreviventes no modo Equipes.
15. Resultado do modo Sobrevivência.
16. Cura de um aliado pelo Curandeiro com consumo de energia.
17. Golpe crítico do Arqueiro quando a chance é ativada.
18. Esquiva do Ninja quando a chance é ativada.

Para executar os testes:

```bash
npm install
npm test
```

O comando `npm test` compila o TypeScript e executa os cenários automatizados.

## Diagrama de classes

```mermaid
classDiagram
    direction TB

    class Personagem {
        <<abstract>>
        -_vida: number
        -_energia: number
        -_nivel: number
        -_vidaBase: number
        -_ataqueBase: number
        -_defesaBase: number
        -_energiaBase: number
        +nome: string
        +elemento: Elemento
        +vida: number
        +energia: number
        +nivel: number
        +vidaMaxima: number
        +energiaMaxima: number
        +ataque: number
        +defesa: number
        +estaVivo: boolean
        #multiplicadorAtaque: number
        #custoEspecial: number
        +definirNivel(nivel) void
        +receberDano(dano) number
        +recuperarVida(valor) number
        +recuperarEnergia(valor) number
        +atacar(alvo) number
        +usarHabilidadeEspecial(alvo) number
        #consumirEnergia(quantidade) void
        #aplicarEfeitoEspecial(dano) void
        +restaurar() void
    }

    class Guerreiro {
        +Guerreiro(nome)
        #multiplicadorAtaque: number
    }
    class Mago {
        +Mago(nome)
        #multiplicadorAtaque: number
    }
    class Arqueiro {
        +Arqueiro(nome)
        #multiplicadorAtaque: number
    }
    class Curandeiro {
        +Curandeiro(nome)
        #multiplicadorAtaque: number
        #aplicarEfeitoEspecial(dano) void
        +curarAliado(aliado) number
    }
    class Paladino {
        +Paladino(nome)
        #multiplicadorAtaque: number
        +receberDano(dano) number
    }
    class Vampiro {
        +Vampiro(nome)
        #multiplicadorAtaque: number
        #aplicarEfeitoEspecial(dano) void
    }
    class Ninja {
        +Ninja(nome)
        #multiplicadorAtaque: number
        +receberDano(dano) number
    }

    class Batalha {
        +duelar(primeiro, segundo) LadoVencedor
        +duelarAnimado(primeiro, segundo) LadoVencedor
        +batalharEmEquipes(equipeA, equipeB) Object
        +sobreviver(personagem, adversarios) boolean
        -validarEquipes(equipeA, equipeB) void
    }

    class PersonagemDuplicadoError
    class PersonagemNaoEncontradoError
    class PersonagemDerrotadoError
    class EnergiaInsuficienteError
    class BatalhaInvalidaError

    class Validacoes {
        <<module>>
        +validarNomeUnico(nome, registros) void
        +exigirRegistro(nome, registros) RegistroComNome
    }
    class RegistroComNome {
        <<interface>>
        +nome: string
    }
    class Elemento {
        <<type>>
        Fogo
        Natureza
        Gelo
        Raio
    }
    class LadoVencedor {
        <<type>>
        A
        B
        Empate
    }
    class Error

    Personagem <|-- Guerreiro
    Personagem <|-- Mago
    Personagem <|-- Arqueiro
    Personagem <|-- Curandeiro
    Personagem <|-- Paladino
    Personagem <|-- Vampiro
    Personagem <|-- Ninja
    Personagem --> Elemento
    Batalha ..> Personagem
    Batalha ..> LadoVencedor
    Validacoes ..> RegistroComNome
    Validacoes ..> PersonagemDuplicadoError
    Validacoes ..> PersonagemNaoEncontradoError
    Personagem ..> PersonagemDerrotadoError
    Personagem ..> EnergiaInsuficienteError
    Personagem ..> BatalhaInvalidaError
    Batalha ..> BatalhaInvalidaError
    Error <|-- PersonagemDuplicadoError
    Error <|-- PersonagemNaoEncontradoError
    Error <|-- PersonagemDerrotadoError
    Error <|-- EnergiaInsuficienteError
    Error <|-- BatalhaInvalidaError
```

O método `batalharEmEquipes` retorna um objeto anônimo com três propriedades: `vencedor` (`LadoVencedor`), `sobreviventesA` (`number`) e `sobreviventesB` (`number`). O retorno foi representado como `Object` no diagrama porque o código não declara uma classe ou um tipo nomeado `ResultadoEquipes`.

## Desenvolvimento e contribuições

**Desenvolvedor:** Antonio Gabriel Araujo Beserra  
**Responsabilidade:** desenvolvimento individual do projeto, incluindo arquitetura, mecânicas, interface, integração, documentação e testes.

## Utilização de Inteligência Artificial

A IA foi utilizada como ferramenta de apoio à implementação, revisão e validação do projeto.

| Exemplo de prompt | Resultado e validação |
|---|---|
| “Revise a hierarquia de personagens TypeScript e ajuste o encapsulamento para usar atributos privados no padrão `_nomeAtributo`.” | A estrutura de `Personagem` foi revisada e compilada com TypeScript em modo estrito. |
| “Crie cenários automatizados para regras de combate, habilidades especiais e exceções personalizadas.” | Foram preparados 18 cenários e executados com o test runner nativo do Node.js. |

## Como executar

### Pré-requisitos

- Node.js e npm instalados.
- Visual Studio Code ou outro editor de código.

### Execução local

```bash
git clone https://github.com/antoniogabrielaraujobeserra-sketch/arena-de-batalha-2.0.git
cd arena-de-batalha-2.0
npm install
npm run build
```

Depois, abra `index.html` com um servidor local, como a extensão Live Server do Visual Studio Code.

### Comandos

| Comando | Finalidade |
|---|---|
| `npm install` | Instala as dependências. |
| `npm run build` | Compila TypeScript para JavaScript na pasta `dist/`. |
| `npm test` | Compila o projeto e executa os 18 testes automatizados. |

## Publicação

**Repositório:** https://github.com/antoniogabrielaraujobeserra-sketch/arena-de-batalha-2.0  
**Aplicação:** https://antoniogabrielaraujobeserra-sketch.github.io/arena-de-batalha-2.0/
