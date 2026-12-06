# Arena de Batalha 2.0

**Instituto Federal de Educação, Ciência e Tecnologia do Piauí (IFPI)**  
**Curso:** Análise e Desenvolvimento de Sistemas (ADS)  
**Disciplina:** Programação Orientada a Objetos  
**Professor:** Ely  
**Tecnologias:** TypeScript, HTML e CSS

> **Observação sobre a equipe:** o projeto foi desenvolvido individualmente por Antonio Gabriel Araujo Beserra (`@antoniogabrielaraujobeserra-sketch`). O enunciado prevê equipes de 3 a 4 integrantes. A entrega individual deve ser confirmada com o professor.

## 1. Identificação

| Integrante | Usuário do GitHub | Responsabilidades principais |
|---|---|---|
| Antonio Gabriel Araujo Beserra | [@antoniogabrielaraujobeserra-sketch](https://github.com/antoniogabrielaraujobeserra-sketch) | Arquitetura, regras de negócio, personagens, modos de batalha, interface, integração, validação e documentação. |

**Repositório:** https://github.com/antoniogabrielaraujobeserra-sketch/arena-de-batalha-2.0

**Aplicação publicada:** aguardando a ativação e a confirmação do GitHub Pages.  
**URL prevista:** https://antoniogabrielaraujobeserra-sketch.github.io/arena-de-batalha-2.0/

> A URL acima só estará disponível depois que o GitHub Pages for configurado e concluir a publicação. O Live Server executa a aplicação localmente e não substitui a publicação na internet.

## 2. Descrição do projeto

Arena de Batalha 2.0 é um jogo de fantasia medieval executado no navegador. O jogador pode criar personagens de diferentes classes, montar equipes, escolher modalidades de batalha e acompanhar os confrontos em uma arena com barras de vida e energia, registro de ações e efeitos visuais.

O projeto foi desenvolvido para aplicar conceitos de Programação Orientada a Objetos em TypeScript, separando as classes e regras centrais do jogo da camada responsável pela interface web.

## 3. Funcionalidades

### 3.1 Cadastro e coleção de personagens

- Cadastro de personagens com nome e escolha de classe.
- Validação para impedir nomes duplicados.
- Exibição da coleção, classe, nível e informações principais dos personagens.
- Remoção de personagens da coleção.
- Salvamento da coleção no `localStorage` do navegador.

### 3.2 Classes de personagens

A aplicação possui sete classes derivadas de `Personagem`:

| Classe | Características implementadas |
|---|---|
| Guerreiro | Atributos equilibrados para combate físico e multiplicador de ataque próprio. |
| Mago | Maior energia inicial e multiplicador de ataque próprio. |
| Arqueiro | Atributos próprios e multiplicador de ataque específico. |
| Curandeiro | Recupera uma quantidade de vida após realizar um ataque. |
| Paladino | Maior vida e defesa iniciais, além de multiplicador de ataque próprio. |
| Vampiro | Recupera parte da vida de acordo com o dano aplicado ao adversário. |
| Ninja | Atributos próprios e multiplicador de ataque específico. |

**Nota técnica:** nem todas as subclasses possuem uma habilidade especial independente. Em algumas, a diferenciação atual ocorre principalmente pelos atributos e pelo multiplicador de ataque. Curandeiro e Vampiro possuem efeitos adicionais sobrescritos.

### 3.3 Modos de batalha

- **Duelo:** dois personagens se enfrentam até que um seja derrotado ou a batalha termine empatada.
- **Equipes:** dois grupos de personagens se enfrentam. O resultado considera a quantidade de sobreviventes de cada equipe.
- **Sobrevivência:** um personagem enfrenta os outros personagens selecionados da coleção em sequência.

### 3.4 Progressão e recompensas

- Concessão de experiência (XP) aos personagens participantes.
- Ganho de XP de acordo com o resultado da batalha.
- Evolução de nível ao acumular experiência.
- Aumento de atributos conforme o nível do personagem.
- Exibição do progresso de XP para o próximo nível.

### 3.5 Conquistas

A interface apresenta sete conquistas:

1. **Primeiro Sangue:** concluir a primeira batalha.
2. **Campeão da Arena:** alcançar cinco vitórias.
3. **Mestre das Equipes:** vencer uma batalha no modo Equipes.
4. **Lenda Viva:** alcançar dez vitórias.
5. **Evolução Constante:** levar um personagem ao nível 5.
6. **Colecionador:** criar personagens das sete classes.
7. **Último de Pé:** vencer uma batalha no modo Sobrevivência.

### 3.6 Estatísticas e histórico

- Contagem de batalhas, vitórias, derrotas e empates.
- Contagem de vitórias no modo Equipes.
- Cálculo da taxa de vitórias.
- Histórico das últimas 30 batalhas, com modalidade, data, resultado e descrição.
- Opção para reiniciar XP, estatísticas, conquistas e histórico, mantendo a coleção de personagens.

### 3.7 Interface e efeitos visuais

- Interface temática de fantasia medieval, com layout responsivo.
- Seleção de personagens e modalidades.
- Arena com identificação dos combatentes e barras de vida e energia.
- Animações de ataque e impacto durante os confrontos.
- Registro textual das ações e dos resultados.
- Mensagens de validação e de erro para orientar o jogador.

## 4. Diferenciais criativos

Os diferenciais implementados são a evolução individual dos personagens, a experiência concedida conforme o resultado das batalhas, as conquistas, as estatísticas, o histórico persistente e a integração de três modalidades em uma mesma coleção de personagens. A identidade visual medieval e os efeitos animados complementam a experiência de jogo.

## 5. Organização do código e conceitos de POO

| Arquivo ou pasta | Responsabilidade |
|---|---|
| `src/jogo.ts` | Tipos, classe abstrata `Personagem`, subclasses e classe `Batalha`. |
| `src/main.ts` | Integração com o HTML, cadastro, seleção, execução visual das batalhas, XP, conquistas, estatísticas e persistência. |
| `index.html` | Estrutura da interface web. |
| `style.css` | Identidade visual, layout responsivo e animações. |
| `dist/` | Arquivos JavaScript gerados pela compilação TypeScript. |
| `package.json` | Configuração do projeto e comandos disponíveis. |

### 5.1 Encapsulamento

A classe abstrata `Personagem` mantém o estado de vida, energia e nível em atributos privados (`_vida`, `_energia` e `_nivel`). O acesso a esses valores é realizado por getters e métodos públicos, como `receberDano`, `recuperarVida`, `recuperarEnergia` e `definirNivel`.

A classe também mantém atributos-base privados e somente leitura para os valores iniciais dos personagens. **A convenção `_nomeAtributo` deve ser conferida em todos os atributos privados antes da entrega final**, pois nem todos os atributos privados do código atual usam esse prefixo.

### 5.2 Herança

`Guerreiro`, `Mago`, `Arqueiro`, `Curandeiro`, `Paladino`, `Vampiro` e `Ninja` herdam da classe abstrata `Personagem`.

### 5.3 Polimorfismo e sobrescrita

As subclasses redefinem o getter protegido `multiplicadorAtaque`. `Curandeiro` e `Vampiro` também sobrescrevem o método protegido `aplicarEfeitoEspecial`, aplicando seus efeitos específicos depois de um ataque.

### 5.4 Reutilização com `super`

Os construtores das subclasses utilizam `super(...)` para inicializar os atributos comuns definidos na classe `Personagem`, evitando repetir a implementação da classe-base.

### 5.5 Separação entre regras e interface

As regras centrais dos personagens e as simulações básicas de batalha estão em `src/jogo.ts`. A interação com elementos HTML, atualização visual, animações, armazenamento no navegador e apresentação de resultados ficam em `src/main.ts`.

## 6. Diagrama de classes

O diagrama abaixo resume a hierarquia de personagens e as principais relações entre as partes do projeto. Ele está incorporado ao README para que a documentação fique em um único arquivo. O GitHub renderiza o bloco Mermaid como um diagrama visual na página do repositório.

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
      +constructor(nome)
      #multiplicadorAtaque number
    }
    class Mago {
      +constructor(nome)
      #multiplicadorAtaque number
    }
    class Arqueiro {
      +constructor(nome)
      #multiplicadorAtaque number
    }
    class Curandeiro {
      +constructor(nome)
      #multiplicadorAtaque number
      #aplicarEfeitoEspecial(danoCausado) void
    }
    class Paladino {
      +constructor(nome)
      #multiplicadorAtaque number
    }
    class Vampiro {
      +constructor(nome)
      #multiplicadorAtaque number
      #aplicarEfeitoEspecial(danoCausado) void
    }
    class Ninja {
      +constructor(nome)
      #multiplicadorAtaque number
    }

    class Batalha {
      +duelar(primeiro, segundo) LadoVencedor
      +duelarAnimado(primeiro, segundo) LadoVencedor
      +batalharEmEquipes(equipeA, equipeB) ResultadoEquipes
      +sobreviver(personagem, adversarios) boolean
    }

    class MainTS {
      <<module>>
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
    MainTS ..> Personagem : instancia e atualiza
    MainTS ..> Batalha : coordena batalhas
```

**Observações sobre o diagrama:**

- `Personagem` é uma classe abstrata e concentra o estado e os comportamentos compartilhados.
- As sete subclasses herdam de `Personagem`.
- `Batalha` contém operações de duelo, equipe e sobrevivência.
- `MainTS` representa o módulo `src/main.ts`, e não uma classe concreta. Ele aparece no diagrama para ilustrar a dependência da interface em relação às classes do domínio.
- A animação visual dos confrontos é coordenada pela camada de interface; o método `duelarAnimado` da classe `Batalha` atualmente delega a execução a `duelar`.

## 7. Contribuições individuais

O projeto foi desenvolvido individualmente. As responsabilidades foram concentradas no único integrante:

| Frente | Contribuições realizadas |
|---|---|
| Arquitetura e POO | Organização da classe abstrata `Personagem`, subclasses e classe `Batalha`; aplicação de encapsulamento, herança e sobrescrita. |
| Mecânicas | Regras de ataque, recuperação, duelo, equipes, sobrevivência, XP, níveis e conquistas. |
| Interface web | Cadastro e seleção de personagens, arena, barras de status, histórico, estatísticas e efeitos visuais. |
| Integração e validação | Integração de TypeScript, HTML e CSS; compilação com `npm run build`; execução e verificações manuais no navegador. |
| Documentação | Elaboração deste README com instruções, descrição das funcionalidades e diagrama de classes. |

> O enunciado solicita equipes de 3 a 4 integrantes. Como o desenvolvimento foi individual, é necessário confirmar com o professor se essa modalidade de entrega foi autorizada.

## 8. Utilização de Inteligência Artificial

A Inteligência Artificial foi utilizada como ferramenta de apoio à aprendizagem, implementação, integração e revisão do projeto. Os dois exemplos abaixo resumem solicitações realizadas durante o desenvolvimento; não são transcrições literais de uma conversa inteira.

| Exemplo de prompt utilizado | Resultado e forma de validação |
|---|---|
| “Ajude a desenvolver as classes de personagens em TypeScript usando classe abstrata, atributos privados, getters, herança, `super` e sobrescrita de métodos.” | A IA auxiliou na elaboração e explicação da estrutura das classes. O resultado foi incorporado ao projeto e validado com a compilação `npm run build` e a execução da aplicação no navegador. |
| “Revise a integração da batalha com a interface e ajude a adicionar animações, XP, níveis, conquistas, estatísticas e salvamento do progresso.” | A IA auxiliou na implementação e integração dessas funcionalidades. A validação foi feita pela compilação TypeScript e por verificações manuais no navegador, incluindo a execução de batalhas e a conferência de conquistas. |

A IA foi utilizada como apoio, e não como substituta da compreensão e validação do código. As sugestões foram integradas ao projeto e verificadas por compilação e execução manual.

## 9. Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- npm (instalado junto com o Node.js).
- Visual Studio Code ou outro editor de código.
- Para abrir localmente pelo VS Code, a extensão Live Server é opcional, mas recomendada.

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

5. Abra o arquivo `index.html` com o Live Server.

### Comandos disponíveis

| Comando | Finalidade |
|---|---|
| `npm install` | Instala as dependências do projeto. |
| `npm run build` | Compila os arquivos TypeScript para JavaScript na pasta `dist/`. |
| `npm test` | Atualmente executa `npm run build`; não executa cenários automatizados das regras de negócio. |

O progresso é salvo no `localStorage` do navegador. Para manter os dados, utilize o mesmo navegador e não limpe os dados locais do site.

## 10. Testes e tratamento de exceções — situação atual

**Este tópico registra a situação real da versão atualmente publicada no repositório.**

### Testes

O comando `npm test` está configurado para executar apenas a compilação TypeScript (`npm run build`). A compilação foi executada com sucesso durante o desenvolvimento, e foram feitas verificações manuais da aplicação no navegador.

Entretanto, o projeto ainda precisa de pelo menos cinco cenários de testes automatizados que verifiquem regras de negócio, habilidades, modos de batalha ou situações de erro. Portanto, a configuração atual de `npm test` **não atende sozinha** ao requisito de cinco testes automatizados do enunciado.

### Tratamento de exceções

A aplicação possui validações na interface e tratamento de falhas em operações como leitura e gravação do `localStorage` e interrupções durante a execução de uma batalha. A função de acesso aos elementos HTML também lança um erro quando um elemento obrigatório não é encontrado.

Entretanto, a versão atual ainda não possui pelo menos três classes de exceções personalizadas específicas, como `JogadorDuplicadoError`, `JogadorNaoEncontradoError` ou `EnergiaInsuficienteError`. Assim, o requisito de exceções personalizadas com `throw`, `try` e `catch` ainda precisa ser complementado.

## 11. Publicação da aplicação

A aplicação está organizada para publicação como site estático, pois utiliza `index.html`, `style.css` e JavaScript compilado na pasta `dist/`.

A publicação pelo GitHub Pages deve ser configurada no repositório:

1. Abra **Settings** do repositório.
2. Acesse **Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha a branch `main` e a pasta `/(root)`.
5. Clique em **Save** e aguarde a conclusão da publicação.
6. Abra o endereço indicado pelo GitHub em **Visit site** e teste a aplicação.

**URL prevista do GitHub Pages:**  
https://antoniogabrielaraujobeserra-sketch.github.io/arena-de-batalha-2.0/

> Depois que a publicação estiver concluída e testada, confirme que a URL acima abre o jogo. Se o GitHub Pages indicar outro endereço, atualize este README com o endereço exibido nas configurações.

## 12. Histórico e identificação das versões no Git

O enunciado solicita somente duas tags:

| Tag | Finalidade |
|---|---|
| `baseline` | Identificar o commit da implementação inicial, anterior às evoluções avaliadas. |
| `v1.0.0` | Identificar o commit da versão final entregue. |

O repositório publicado deve preservar o histórico real do desenvolvimento. A tag `baseline` só deve ser criada a partir do commit que realmente representa a versão inicial; não deve ser apontada artificialmente para a versão final. A tag `v1.0.0` deve ser criada depois de concluir e registrar as alterações finais.

**Situação a conferir:** o histórico publicado atualmente apresenta um único commit na branch `main`. Antes da entrega, é necessário verificar se o commit inicial existe em outro histórico ou pasta. Caso não exista, a forma correta de documentar ou resolver a ausência da `baseline` deve ser combinada com o professor, sem inventar um histórico.

## 13. Roteiro sugerido para a apresentação

1. Apresentar a proposta e a identidade visual do jogo.
2. Demonstrar o cadastro de personagens de classes diferentes.
3. Explicar a classe abstrata `Personagem` e a herança das subclasses.
4. Executar os modos Duelo, Equipes e Sobrevivência.
5. Mostrar barras de vida e energia, registro da batalha e efeitos visuais.
6. Demonstrar XP, evolução de nível, conquistas, estatísticas e histórico.
7. Explicar a organização dos arquivos e como executar o projeto.
8. Apresentar as limitações ainda identificadas e as próximas correções, se houver.

---

**Repositório:** https://github.com/antoniogabrielaraujobeserra-sketch/arena-de-batalha-2.0  
**Tecnologias:** TypeScript · HTML · CSS  
**Instituição:** Instituto Federal de Educação, Ciência e Tecnologia do Piauí (IFPI)
