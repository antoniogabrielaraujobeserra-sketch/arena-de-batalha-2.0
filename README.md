# Arena de Batalha 2.0

**Instituto Federal de Educação, Ciência e Tecnologia do Piauí (IFPI)**  
**Curso:** Análise e Desenvolvimento de Sistemas (ADS)  
**Disciplina:** Programação Orientada a Objetos  
**Professor:** Ely  
**Tecnologias:** TypeScript, HTML e CSS

> **Situação da equipe:** este projeto foi desenvolvido individualmente por Antonio Gabriel Araujo Beserra (`@antoniogabrielaraujobeserra-sketch`). O enunciado da atividade prevê equipes de 3 a 4 integrantes; portanto, a entrega individual deve ser confirmada e autorizada pelo professor.

## 1. Identificação

| Integrante | GitHub | Responsabilidades |
|---|---|---|
| Antonio Gabriel Araujo Beserra | [@antoniogabrielaraujobeserra-sketch](https://github.com/antoniogabrielaraujobeserra-sketch) | Modelagem e arquitetura, regras de negócio, personagens, modos de batalha, interface, integração e validação manual. |

**Repositório:** https://github.com/antoniogabrielaraujobeserra-sketch/arena-de-batalha-2.0

**Aplicação publicada:** PENDENTE — inserir aqui o endereço público da aplicação quando ela estiver hospedada. O Live Server executa a aplicação localmente e não equivale à publicação na internet.

## 2. Descrição

Arena de Batalha 2.0 é um jogo de fantasia medieval com interface web. O jogador cria personagens de diferentes classes, monta equipes, acompanha batalhas animadas e desenvolve sua coleção por meio de experiência, níveis, conquistas e estatísticas.

O projeto separa as regras dos personagens e das batalhas, implementadas em TypeScript, da camada de interface, construída com HTML, CSS e TypeScript no navegador.

## 3. Funcionalidades implementadas

### Personagens

A aplicação contém sete classes:

- **Guerreiro:** combatente com atributos voltados ao ataque e à resistência.
- **Mago:** personagem com ataque elevado e maior reserva de energia.
- **Arqueiro:** personagem com multiplicador próprio de ataque.
- **Curandeiro:** recupera parte da própria vida após atacar.
- **Paladino:** possui atributos de vida e defesa mais elevados.
- **Vampiro:** recupera parte da vida de acordo com o dano causado.
- **Ninja:** possui multiplicador próprio de ataque.

O cadastro impede nomes repetidos, permite remover personagens e mantém a coleção salva no navegador.

### Modos de batalha

- **Duelo:** dois personagens se enfrentam até que um seja derrotado ou ocorra empate.
- **Equipes:** dois grupos se enfrentam; vence o grupo com mais sobreviventes.
- **Sobrevivência:** um personagem enfrenta os demais integrantes da coleção em sequência.

### Progressão e persistência

- Ganho de experiência após batalhas, com valores diferentes conforme o resultado.
- Evolução de nível e aumento de atributos conforme o nível.
- Sete conquistas relacionadas a batalhas, vitórias, evolução, coleção e sobrevivência.
- Estatísticas de batalhas, vitórias, derrotas, empates, vitórias em equipes e taxa de vitória.
- Histórico das últimas 30 batalhas.
- Salvamento de personagens e progresso usando `localStorage` do navegador.

### Interface

- Tema visual de fantasia medieval.
- Seleção de personagens e modalidades.
- Barras de vida e energia.
- Animações de ataque, efeitos de impacto e indicação visual de dano.
- Registro textual das ações e dos resultados.
- Mensagens de validação e erro na interface.

## 4. Diferenciais criativos

Os principais diferenciais são a progressão individual de cada personagem, o ganho de XP conforme o resultado da batalha, o histórico persistente, as conquistas e os três modos de jogo integrados à mesma coleção de personagens. A interface apresenta animações e efeitos visuais durante os confrontos.

## 5. Organização do código e POO

| Arquivo | Responsabilidade |
|---|---|
| `src/jogo.ts` | Tipos, classe abstrata `Personagem`, subclasses e classe `Batalha`. |
| `src/main.ts` | Interface, criação e seleção de personagens, simulações animadas, XP, conquistas, estatísticas e persistência. |
| `index.html` | Estrutura da aplicação. |
| `style.css` | Identidade visual, responsividade e animações. |
| `dist/` | JavaScript gerado pela compilação TypeScript. |

### Conceitos de orientação a objetos

- **Encapsulamento:** a classe `Personagem` mantém vida, energia e nível em atributos privados, com acesso por getters e métodos públicos controlados.
- **Herança:** `Guerreiro`, `Mago`, `Arqueiro`, `Curandeiro`, `Paladino`, `Vampiro` e `Ninja` herdam de `Personagem`.
- **Polimorfismo e sobrescrita:** as subclasses redefinem o multiplicador de ataque; Curandeiro e Vampiro também sobrescrevem o efeito especial aplicado após o ataque.
- **Reutilização com `super`:** os construtores das subclasses chamam o construtor da classe-base por meio de `super(...)`.
- **Separação de responsabilidades:** as regras centrais dos personagens estão em `src/jogo.ts`; a interface e a interação com o navegador estão em `src/main.ts`.

O diagrama de classes está no arquivo [`DIAGRAMA_DE_CLASSES.md`](DIAGRAMA_DE_CLASSES.md).

## 6. Contribuições individuais

O desenvolvimento foi realizado por um único estudante, que assumiu as seguintes frentes:

| Frente | Principais atividades |
|---|---|
| Arquitetura | Estruturação da classe abstrata `Personagem`, subclasses e classe `Batalha`. |
| Mecânicas | Implementação das classes de personagens, ataques, recuperação, modos de batalha e progressão. |
| Interface | Cadastro, seleção, arena, barras de status, animações e apresentação dos resultados. |
| Integração e validação | Integração entre TypeScript, HTML e CSS; execução do build e testes manuais no navegador. |
| Documentação | Preparação deste README e do diagrama de classes. |

## 7. Utilização de Inteligência Artificial

A IA foi utilizada como apoio para compreender conceitos de POO, estruturar e revisar código, integrar a interface e resolver problemas de execução. Os exemplos abaixo são **resumos representativos dos pedidos feitos durante o desenvolvimento**, e não transcrições literais de conversas.

| Exemplo de solicitação | Resultado e validação |
|---|---|
| “Ajude a estruturar uma hierarquia de personagens em TypeScript usando classe abstrata, herança, encapsulamento, `super` e sobrescrita de métodos.” | A estrutura da classe `Personagem` e das subclasses foi desenvolvida e revisada. A validação incluiu compilação com `npm run build` e execução da aplicação no navegador. |
| “Revise a integração das batalhas com a interface e ajude a implementar efeitos visuais, experiência, níveis, conquistas e salvamento do progresso.” | Foram integrados efeitos de combate, progressão e persistência com `localStorage`. A aplicação foi aberta no navegador e as batalhas foram testadas manualmente. |

A IA foi utilizada como ferramenta auxiliar. O código foi integrado ao projeto e verificado por compilação e execução manual.

## 8. Como executar

### Pré-requisitos

- Node.js e npm instalados.
- Visual Studio Code (ou outro editor).
- Extensão Live Server, caso queira executar a aplicação localmente pelo VS Code.

### Passos

1. Clone o repositório:

   ```bash
   git clone https://github.com/antoniogabrielaraujobeserra-sketch/arena-de-batalha-2.0.git
   ```

2. Entre na pasta:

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

5. Abra `index.html` com o Live Server.

### Comandos disponíveis

- `npm run build`: compila os arquivos TypeScript.
- `npm test`: no estado atual do repositório, executa apenas `npm run build`. Isso é uma verificação de compilação, não uma suíte de testes automatizados das regras de negócio.

## 9. Testes e limitações conhecidas

**Atenção: esta seção deve ser atualizada antes da entrega final.** Na versão atualmente publicada no repositório, o script `npm test` executa somente a compilação TypeScript. Ainda não há uma suíte de pelo menos cinco cenários automatizados de regras de negócio.

Também não foram localizadas classes de exceções personalizadas dedicadas aos cenários sugeridos no enunciado. Há validações na interface e blocos `try/catch` para leitura e gravação do `localStorage` e para interrupções durante a batalha, mas isso não equivale à implementação de pelo menos três classes de exceções personalizadas com `throw`, `try` e `catch`.

Esses dois pontos precisam ser concluídos e validados para atender integralmente aos requisitos obrigatórios de tratamento de exceções e testes.

## 10. Publicação e versão

- **Repositório GitHub:** https://github.com/antoniogabrielaraujobeserra-sketch/arena-de-batalha-2.0
- **URL pública da aplicação:** PENDENTE.
- **Tag `baseline`:** deve apontar para o commit real da versão inicial, anterior às evoluções avaliadas. Não criar essa tag apontando para a versão final.
- **Tag `v1.0.0`:** deve ser criada somente depois que a versão final estiver concluída e registrada no Git.

O histórico atualmente visível no repositório contém um único commit na branch `main`. Portanto, a versão inicial (`baseline`) não está identificada no histórico publicado atual. A tag não deve ser inventada; é necessário verificar se a versão inicial ainda existe em outra pasta ou se o professor orientará como proceder.

## 11. Apresentação

A demonstração pode apresentar:

1. Cadastro de personagens de classes diferentes.
2. Comparação dos atributos e níveis.
3. Execução de duelo, batalha em equipes e sobrevivência.
4. Efeitos visuais, barras de vida e energia e registro das ações.
5. Ganho de XP, evolução, conquistas, estatísticas e histórico.

Durante a apresentação, explique a hierarquia de classes, os métodos sobrescritos e a separação entre regras de negócio e interface.


# Diagrama de Classes — Arena de Batalha 2.0

O diagrama abaixo representa a hierarquia de personagens e as principais relações identificadas na implementação atual.

```mermaid
classDiagram
    direction TB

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
      +definirNivel(nivel) void
      +receberDano(dano) number
      +recuperarVida(valor) number
      +recuperarEnergia(valor) number
      +atacar(alvo) number
      #multiplicadorAtaque number
      #custoEspecial number
      #aplicarEfeitoEspecial(danoCausado) void
      +restaurar() void
    }

    class Guerreiro {
      #multiplicadorAtaque number
    }
    class Mago {
      #multiplicadorAtaque number
    }
    class Arqueiro {
      #multiplicadorAtaque number
    }
    class Curandeiro {
      #multiplicadorAtaque number
      #aplicarEfeitoEspecial(danoCausado) void
    }
    class Paladino {
      #multiplicadorAtaque number
    }
    class Vampiro {
      #multiplicadorAtaque number
      #aplicarEfeitoEspecial(danoCausado) void
    }
    class Ninja {
      #multiplicadorAtaque number
    }

    class Batalha {
      +duelar(primeiro, segundo) LadoVencedor
      +duelarAnimado(primeiro, segundo) LadoVencedor
      +batalharEmEquipes(equipeA, equipeB) ResultadoEquipes
      +sobreviver(personagem, adversarios) boolean
    }

    class MainTS {
      -personagens: PersonagemSalvo[]
      -experiencia: Record
      -historicoBatalhas: RegistroHistorico[]
      +criarPersonagem()
      +iniciarBatalha()
      +adicionarExperiencia()
      +registrarBatalha()
      +atualizarConquistas()
      +salvarProgresso()
    }

    Personagem <|-- Guerreiro
    Personagem <|-- Mago
    Personagem <|-- Arqueiro
    Personagem <|-- Curandeiro
    Personagem <|-- Paladino
    Personagem <|-- Vampiro
    Personagem <|-- Ninja

    Batalha ..> Personagem : utiliza
    MainTS ..> Personagem : cria e atualiza
    MainTS ..> Guerreiro : instancia
    MainTS ..> Mago : instancia
    MainTS ..> Arqueiro : instancia
    MainTS ..> Curandeiro : instancia
    MainTS ..> Paladino : instancia
    MainTS ..> Vampiro : instancia
    MainTS ..> Ninja : instancia
```

## Observações

- `Personagem` é abstrata e concentra os atributos e comportamentos comuns.
- As sete subclasses herdam de `Personagem` e sobrescrevem o multiplicador de ataque. `Curandeiro` e `Vampiro` também sobrescrevem o efeito especial.
- `Batalha` reúne operações gerais de simulação. A interface atual também possui rotinas de simulação animada em `src/main.ts` para atualizar os elementos visuais durante os confrontos.
- `MainTS` representa o módulo `src/main.ts`, não uma classe concreta do código. Ele foi exibido como módulo para facilitar a leitura das responsabilidades da interface e da integração.
