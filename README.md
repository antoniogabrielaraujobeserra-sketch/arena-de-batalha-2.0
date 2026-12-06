# Arena de Batalha 2.0

**Instituto Federal de Educação, Ciência e Tecnologia do Piauí (IFPI)**  
**Curso:** Análise e Desenvolvimento de Sistemas (ADS)  
**Disciplina:** Programação Orientada a Objetos  
**Professor:** Ely  
**Tecnologias:** TypeScript, HTML e CSS

## Identificação

**Desenvolvedor:** Antonio Gabriel Araujo Beserra  
**GitHub:** [@antoniogabrielaraujobeserra-sketch](https://github.com/antoniogabrielaraujobeserra-sketch)  
**Repositório:** [Arena de Batalha 2.0](https://github.com/antoniogabrielaraujobeserra-sketch/arena-de-batalha-2.0)

## Descrição

Arena de Batalha 2.0 é um jogo de fantasia medieval executado no navegador. O jogador pode criar personagens de diferentes classes, montar equipes, escolher modalidades de batalha e acompanhar os confrontos em uma arena com barras de vida e energia, registro de ações e efeitos visuais.

O projeto aplica conceitos de Programação Orientada a Objetos em TypeScript e separa as regras principais do jogo da camada responsável pela interface web.

## Funcionalidades

### Cadastro e coleção de personagens

- Cadastro de personagens por nome e classe.
- Validação de nomes duplicados.
- Exibição da coleção e das informações dos personagens.
- Remoção de personagens da coleção.
- Salvamento da coleção no `localStorage` do navegador.

### Classes de personagens

A aplicação possui sete classes derivadas da classe abstrata `Personagem`:

| Classe | Características |
|---|---|
| Guerreiro | Personagem voltado ao combate físico, com atributos e multiplicador de ataque próprios. |
| Mago | Personagem com maior energia inicial e multiplicador de ataque próprio. |
| Arqueiro | Personagem com atributos e multiplicador de ataque específicos. |
| Curandeiro | Recupera parte da própria vida após realizar um ataque. |
| Paladino | Possui atributos próprios de vida, defesa e ataque. |
| Vampiro | Recupera parte da vida de acordo com o dano causado ao adversário. |
| Ninja | Possui atributos e multiplicador de ataque específicos. |

### Modos de batalha

- **Duelo:** dois personagens se enfrentam até que um seja derrotado ou a batalha termine empatada.
- **Equipes:** dois grupos de personagens se enfrentam. O resultado considera a quantidade de sobreviventes de cada equipe.
- **Sobrevivência:** um personagem enfrenta adversários da coleção em sequência.

### Progressão de personagens

- Concessão de experiência (XP) aos personagens participantes.
- Ganho de XP conforme o resultado das batalhas.
- Evolução de nível ao acumular experiência.
- Aumento de atributos conforme o nível do personagem.
- Exibição do progresso de experiência para o próximo nível.

### Conquistas

A aplicação possui conquistas relacionadas ao progresso do jogador:

1. **Primeiro Sangue:** concluir a primeira batalha.
2. **Campeão da Arena:** alcançar cinco vitórias.
3. **Mestre das Equipes:** vencer uma batalha no modo Equipes.
4. **Lenda Viva:** alcançar dez vitórias.
5. **Evolução Constante:** levar um personagem ao nível 5.
6. **Colecionador:** criar personagens das sete classes.
7. **Último de Pé:** vencer uma batalha no modo Sobrevivência.

### Estatísticas e histórico

- Contagem de batalhas, vitórias, derrotas e empates.
- Contagem de vitórias no modo Equipes.
- Cálculo da taxa de vitórias.
- Histórico das últimas 30 batalhas, com data, modalidade, resultado e descrição.
- Opção para reiniciar XP, estatísticas, conquistas e histórico, mantendo a coleção de personagens.

### Interface e efeitos visuais

- Interface temática de fantasia medieval e layout responsivo.
- Cadastro e seleção de personagens e modalidades.
- Arena com identificação dos combatentes e barras de vida e energia.
- Animações de ataque e impacto durante os confrontos.
- Registro das ações e dos resultados das batalhas.
- Mensagens de validação e erro para orientar o jogador.

## Diferenciais do jogo

A Arena de Batalha 2.0 reúne diferentes modalidades de combate em uma mesma coleção de personagens. O sistema de XP e níveis permite acompanhar a evolução dos personagens, enquanto as conquistas, estatísticas e o histórico registram o progresso do jogador. A identidade visual de fantasia medieval e os efeitos animados complementam a experiência de jogo.

## Organização do código

| Arquivo ou pasta | Responsabilidade |
|---|---|
| `src/jogo.ts` | Tipos, classe abstrata `Personagem`, subclasses e classe `Batalha`. |
| `src/main.ts` | Integração com o HTML, cadastro, seleção, execução visual das batalhas, XP, conquistas, estatísticas e persistência. |
| `index.html` | Estrutura da interface web. |
| `style.css` | Identidade visual, layout responsivo e animações. |
| `dist/` | Arquivos JavaScript gerados pela compilação TypeScript. |
| `package.json` | Configuração do projeto e comandos disponíveis. |

## Programação Orientada a Objetos

### Encapsulamento

A classe abstrata `Personagem` mantém atributos de estado, como vida, energia e nível, privados. O acesso a esses valores é realizado por getters e métodos públicos, como `receberDano`, `recuperarVida`, `recuperarEnergia` e `definirNivel`.

### Herança

`Guerreiro`, `Mago`, `Arqueiro`, `Curandeiro`, `Paladino`, `Vampiro` e `Ninja` herdam da classe abstrata `Personagem`.

### Polimorfismo e sobrescrita

As subclasses redefinem comportamentos da classe-base, incluindo o multiplicador de ataque. `Curandeiro` e `Vampiro` também aplicam efeitos especiais próprios após um ataque.

### Reutilização com `super`

Os construtores das subclasses utilizam `super(...)` para inicializar os atributos comuns definidos na classe `Personagem`.

### Separação entre regras e interface

As classes e regras centrais dos personagens e das batalhas ficam em `src/jogo.ts`. A interação com os elementos HTML, a atualização visual, as animações e o armazenamento no navegador ficam em `src/main.ts`.

## Diagrama de classes

O diagrama representa as classes do núcleo do jogo (`src/jogo.ts`) e as interfaces e tipos usados para armazenar os dados da aplicação (`src/main.ts`).

```mermaid
classDiagram
    direction TB

    namespace DominioDoJogo {
        class Personagem {
            <<abstract>>
            -_vida: number
            -_energia: number
            -_nivel: number
            -vidaBase: number
            -ataqueBase: number
            -defesaBase: number
            -energiaBase: number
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
            #multiplicadorAtaque() number
            #custoEspecial() number
            #Personagem(nome, vidaBase, ataqueBase, defesaBase, energiaBase, elemento)
            +definirNivel(nivel: number) void
            +receberDano(dano: number) number
            +recuperarVida(valor: number) number
            +recuperarEnergia(valor: number) number
            +atacar(alvo: Personagem) number
            #aplicarEfeitoEspecial(danoCausado: number) void
            +restaurar() void
        }

        class Guerreiro {
            +Guerreiro(nome: string)
            #multiplicadorAtaque() number
        }
        class Mago {
            +Mago(nome: string)
            #multiplicadorAtaque() number
        }
        class Arqueiro {
            +Arqueiro(nome: string)
            #multiplicadorAtaque() number
        }
        class Curandeiro {
            +Curandeiro(nome: string)
            #multiplicadorAtaque() number
            #aplicarEfeitoEspecial(danoCausado: number) void
        }
        class Paladino {
            +Paladino(nome: string)
            #multiplicadorAtaque() number
        }
        class Vampiro {
            +Vampiro(nome: string)
            #multiplicadorAtaque() number
            #aplicarEfeitoEspecial(danoCausado: number) void
        }
        class Ninja {
            +Ninja(nome: string)
            #multiplicadorAtaque() number
        }
        class Batalha {
            +duelar(primeiro: Personagem, segundo: Personagem) LadoVencedor
            +duelarAnimado(primeiro: Personagem, segundo: Personagem) LadoVencedor
            +batalharEmEquipes(equipeA: Personagem[], equipeB: Personagem[]) object
            +sobreviver(personagem: Personagem, adversarios: Personagem[]) boolean
        }
        class Elemento {
            <<type>>
            Fogo
            Natureza
            Gelo
            Raio
        }
        class TipoPersonagem {
            <<type>>
            Guerreiro
            Mago
            Arqueiro
            Curandeiro
            Paladino
            Vampiro
            Ninja
        }
        class LadoVencedor {
            <<type>>
            A
            B
            Empate
        }
    }

    namespace DadosDaAplicacao {
        class PersonagemSalvo {
            <<interface>>
            +nome: string
            +tipo: TipoPersonagem
        }
        class RegistroHistorico {
            <<interface>>
            +data: string
            +modo: string
            +resultado: Resultado
            +descricao: string
        }
        class ProgressoSalvo {
            <<interface>>
            +batalhasConcluidas: number
            +vitorias: number
            +derrotas: number
            +empates: number
            +vitoriasEquipes: number
            +historico: RegistroHistorico[]
            +experiencia: Record
            +conquistas: string[]
            +vitoriasSobrevivencia: number
        }
        class ModoBatalha {
            <<type>>
            duelo
            equipes
            sobrevivencia
        }
        class Resultado {
            <<type>>
            Vitoria
            Derrota
            Empate
        }
    }

    Personagem <|-- Guerreiro : heranca
    Personagem <|-- Mago : heranca
    Personagem <|-- Arqueiro : heranca
    Personagem <|-- Curandeiro : heranca
    Personagem <|-- Paladino : heranca
    Personagem <|-- Vampiro : heranca
    Personagem <|-- Ninja : heranca

    Personagem --> Elemento : possui
    Batalha ..> Personagem : utiliza
    Batalha ..> LadoVencedor : retorna

    PersonagemSalvo --> TipoPersonagem : identifica tipo
    PersonagemSalvo ..> Personagem : instancia via fabrica
    ProgressoSalvo *-- RegistroHistorico : armazena
    RegistroHistorico --> Resultado : registra

    note for Personagem "Os getters vida, energia, nivel, vidaMaxima, energiaMaxima, ataque e defesa expõem os valores calculados. multiplicadorAtaque e custoEspecial são getters protegidos."
    note for Batalha "batalharEmEquipes retorna um objeto com vencedor, sobreviventesA e sobreviventesB."
    note for Curandeiro "Após atacar, recupera 7 pontos de vida."
    note for Vampiro "Após atacar, recupera 12 por cento do dano causado."
```

### Como interpretar o diagrama

- `Personagem` concentra os atributos compartilhados: vida, energia, nível e atributos-base de combate. Os campos internos são privados; `nome` e `elemento` são públicos e somente leitura.
- As sete classes concretas herdam esses atributos. Elas não declaram novos atributos de instância no código atual: configuram valores próprios no construtor por meio de `super()` e sobrescrevem o getter protegido `multiplicadorAtaque`.
- `Curandeiro` e `Vampiro` também sobrescrevem `aplicarEfeitoEspecial`: o Curandeiro recupera uma quantidade fixa de vida, enquanto o Vampiro recupera vida proporcional ao dano causado.
- `Batalha` utiliza objetos `Personagem` para executar duelo, duelo animado, equipes e sobrevivência. Ela não mantém uma lista permanente de personagens.
- `PersonagemSalvo`, `RegistroHistorico` e `ProgressoSalvo` são interfaces de dados usadas pela aplicação, não classes instanciadas com `new`. O arquivo `main.ts` é um módulo de funções e estado, não uma classe `Main`.

## Desenvolvimento e contribuições

O desenvolvimento do projeto envolveu as seguintes atividades:

| Área | Atividades realizadas |
|---|---|
| Arquitetura e POO | Organização da classe abstrata `Personagem`, subclasses e classe `Batalha`; aplicação de encapsulamento, herança e sobrescrita. |
| Mecânicas | Implementação das regras de ataque, recuperação, duelo, equipes, sobrevivência, XP, níveis e conquistas. |
| Interface web | Desenvolvimento do cadastro, seleção de personagens, arena, barras de status, histórico, estatísticas e efeitos visuais. |
| Integração | Integração de TypeScript, HTML e CSS, compilação e validação da aplicação no navegador. |
| Documentação | Elaboração do README e do diagrama de classes. |

## Utilização de Inteligência Artificial

A Inteligência Artificial foi utilizada como ferramenta de apoio à concepção, implementação, integração e revisão do projeto.

| Exemplo de solicitação | Aplicação no projeto |
|---|---|
| “Ajude a desenvolver as classes de personagens em TypeScript usando classe abstrata, atributos privados, getters, herança, `super` e sobrescrita de métodos.” | Apoio à elaboração e compreensão da estrutura das classes e da hierarquia de personagens. |
| “Revise a integração da batalha com a interface e ajude a adicionar animações, XP, níveis, conquistas, estatísticas e salvamento do progresso.” | Apoio à integração da interface e à implementação dos recursos de progressão e acompanhamento das batalhas. |

As sugestões da IA foram utilizadas como apoio ao desenvolvimento e verificadas por meio da compilação TypeScript e da execução da aplicação no navegador.

## Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- npm instalado.
- Visual Studio Code ou outro editor de código.

### Execução local

1. Clone o repositório:

   ```bash
   git clone https://github.com/antoniogabrielaraujobeserra-sketch/arena-de-batalha-2.0.git
   ```

2. Entre na pasta do projeto:

   ```bash
   cd arena-de-batalha-2.0
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Compile o TypeScript:

   ```bash
   npm run build
   ```

5. Abra o arquivo `index.html` com uma extensão de servidor local, como Live Server.

### Comandos

| Comando | Finalidade |
|---|---|
| `npm install` | Instala as dependências do projeto. |
| `npm run build` | Compila os arquivos TypeScript para JavaScript na pasta `dist/`. |
| `npm test` | Executa o script de teste configurado no projeto. |

O progresso do jogador é armazenado no `localStorage` do navegador.

## Publicação

A aplicação pode ser publicada como site estático pelo GitHub Pages. O repositório do projeto é:

https://github.com/antoniogabrielaraujobeserra-sketch/arena-de-batalha-2.0

**URL da aplicação:** https://antoniogabrielaraujobeserra-sketch.github.io/arena-de-batalha-2.0/
