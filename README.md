# Paradigmas das Linguagens de Programação — Simulador Interativo

Simulador web para estudo da **Live 1 — Paradigmas das Linguagens de Programação** (Descomplica).  
Feito com **HTML5**, **CSS**, **JavaScript** e **Bootstrap 5**, pronto para deploy na **Vercel**.

## Objetivo

Oferecer um ambiente interativo para os alunos explorarem paradigmas de programação com conteúdo da live, simuladores práticos, checklist de exercícios e quiz com feedback imediato.

## Funcionalidades

| Módulo | Conteúdo interativo |
|--------|---------------------|
| Origem | Timeline histórica + comparação do mesmo problema em 3 estilos |
| Imperativo | Simulador de tabela de estados (soma 1 a 5) |
| Estruturado | Fluxograma e complexidade ciclomática (McCabe) |
| Orientado a Objetos | Explorador UML `Carro` / `CarroElétrico` (herança e polimorfismo) |
| Lógico | Mini motor Prolog (fatos, `avo/2`, `mamifero/1`) |
| Concorrência | Countdown reativo baseado em eventos |
| Híbrido | Mesmo problema em estilos imperativo, funcional e OO |
| Prática | Checklist de exercícios + links da disciplina |
| Quiz | 8 perguntas com feedback e pontuação |

O progresso (seções visitadas, tarefas e melhor pontuação do quiz) é salvo no `localStorage` do navegador.

## Estrutura do projeto

```
PLP1/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Tema e layout
├── js/
│   └── app.js          # Simuladores, quiz e progresso
├── assets/
│   └── logo.png        # Logo do cabeçalho e rodapé
└── vercel.json         # Configuração de deploy
```

## Como rodar localmente

### Opção 1 — Abrir no navegador

Abra o arquivo `index.html` diretamente no navegador.

### Opção 2 — Servidor local

```bash
npx serve .
```

Acesse o endereço indicado no terminal (geralmente `http://localhost:3000`).

## Deploy na Vercel

### Pelo site

1. Envie este projeto para um repositório no GitHub.
2. Acesse [vercel.com](https://vercel.com) → **Add New Project**.
3. Importe o repositório.
4. Framework Preset: **Other** (site estático).
5. Clique em **Deploy**.

### Pela CLI

```bash
npx vercel
```

## Tecnologias

- HTML5
- CSS3
- JavaScript (ES6+)
- Bootstrap 5.3
- Bootstrap Icons
- Google Fonts (Outfit, JetBrains Mono)

## Links úteis da disciplina

- [GitHub — Paradigmas das Linguagens de Programação](https://github.com/FaculdadeDescomplica/Paradigmas-das-Linguagens-de-Programacao)
- [Avaliação da Live — aluno](https://docs.google.com/forms/d/e/1FAIpQLSd7qQYQg-a8_fzSCrfSB1gA_M4tQ9pXxzYUPZOjrM_4PAe8VQ/viewform)

## Autor

**Rodrigo Braga**  
Analista de Sistemas, Matemático e Engenheiro de Software  

- LinkedIn: [rodrigobragatere](https://www.linkedin.com/in/rodrigobragatere)  
- Site: [rodrigobragatere.com](https://www.rodrigobragatere.com)

---

© @rodrigoBraga — Todos os direitos reservados
