# Paróquia Nossa Senhora do Carmo

Site institucional da **Paróquia Nossa Senhora do Carmo**, localizada em Divisa Alegre, Minas Gerais, pertencente à Diocese de Araçuaí.

## Sobre o projeto

Este é um site paroquial real, responsivo e editável, desenvolvido para facilitar a vida da comunidade: liturgia, orações, respostas de catequese, notícias, pastorais e álbuns. A equipe de gestão pode atualizar o conteúdo sem editar código, através de um painel administrativo protegido.

O público principal acessa pelo celular, por isso todo o site foi pensado com foco em experiência mobile.

## Stack utilizada

- **Node.js** + **Express.js** com **TypeScript** para o servidor e rotas
- **EJS** como engine de templates para as páginas públicas e de gestão
- **CSS3** puro com variáveis de design system (tokens centralizados em `design-system.css`)
- **JavaScript vanilla** para interações leves (menu mobile, parallax, scroll reveal, text reveal)
- **JSON local** (`src/data/`) para agenda e orações, sem banco de dados

O servidor roda em `http://localhost:3000`. CSS e JS estáticos são servidos com `maxAge: 1d` — use hard-refresh (Ctrl+F5) para ver mudanças.

Não foram utilizadas bibliotecas de frontend (React, Next.js, Tailwind, Vite) por decisão arquitetônica: o ambiente esperado é Node.js + Express + EJS + HTML/CSS/JS puro.

## Estrutura de pastas

```
Paroquia/
├── src/
│   ├── views/
│   │   ├── inicio.ejs
│   │   ├── liturgia.ejs
│   │   ├── oracoes.ejs
│   │   ├── catecismo.ejs
│   │   ├── pastorais.ejs
│   │   ├── catecismo-item.ejs
│   │   ├── catecismo-detalhe.ejs
│   │   ├── oracao-detalhe.ejs
│   │   ├── catequese.ejs
│   │   ├── 404.ejs
│   │   └── partials/
│   │       ├── layout-base.ejs
│   │       ├── layout-header.ejs
│   │       ├── layout-footer.ejs
│   │       ├── layout-gestao-header.ejs
│   │       ├── layout-gestao-footer.ejs
│   │       ├── layout-gestao.ejs
│   │       ├── inicio-conteudo.ejs
│   │       └── ...
│   ├── routes/           # Rotas Express
│   └── data/             # JSON local (agenda, orações)
├── assets/
│   ├── css/
│   │   ├── design-system.css     # Tokens CSS, animações, scroll reveal, text reveal
│   │   ├── layout.css            # Header, footer, grid base, cabeçalhos marrom no mobile
│   │   ├── inicio.css            # Hero da home com gradiente escuro
│   │   ├── liturgia.css          # Hero liturgia com gradiente escuro
│   │   ├── oracoes.css           # Hero orações com gradiente escuro
│   │   ├── catecismo.css         # Hero catecismo com gradiente escuro
│   │   ├── pastorais.css         # Hero pastorais com gradiente escuro
│   │   └── gestao.css            # Estilos do painel administrativo
│   ├── js/
│   │   └── main.js               # Menu mobile, parallax, scroll reveal, text reveal
│   └── images/
├── package.json
├── tsconfig.json
├── README.md
└── ...
```

### Animações implementadas

- **Text reveal:** títulos, subtítulos e botões aparecem linha por linha, de baixo para cima (classe `.texto-revelar` + `.linha` / `.texto-longo`)
- **Scroll reveal:** seções, títulos, imagens e textos surgem de baixo ao rolar com opacidade crescente e intervalo (classe `.scroll-reveal` + `.scroll-reveal-item`, via IntersectionObserver com fallback de 1s)
- **Hover lift:** cards de categorias, orações e artigos do catecismo sobem 2–4px com sombra ao passar o mouse
- **Hover scale:** botões aumentam `scale(1.05)` e mudam de cor com transição
- **Parallax discreto:** fundos das heroes se movem suavemente ao rolar
- **Prefers-reduced-motion:** todas as animações são desativadas quando o usuário solicita redução de movimento

## Assets anexados (respeitar o mapeamento)

O usuário forneceu 5 imagens. Antes de usar, confirme a correspondência:

| Imagem | Destino | Uso no site |
|--------|---------|-------------|
| imagem 1 | Nossa Senhora do Carmo | Devoção, não como foto de evento |
| imagem 2 | Jesus Cristo | Devoção, não como foto de evento |
| imagem 3 | Logo da paróquia | Header e identidade visual |
| imagem 4 | Logo da PASCOM | Rodapé público, sem alterações |
| imagem 5 | Fotografia da igreja | Destaque na página Início |

**Importante:** Não use imagens devocionais (Nossa Senhora, Jesus) como se fossem fotografias de eventos (Crisma, Primeira Comunhão, etc.). Para cada foto faltante, crie um espaço identificado como `[FOTO A INSERIR]`.

## Como executar localmente

### Pré-requisitos

- Node.js 18+ e npm

### Passo a passo

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Inicie o servidor:**
   ```bash
   npm start
   # ou, para desenvolvimento com recarga automática:
   npm run dev
   ```

3. **Acesse o site público:** `http://localhost:3000/`

4. **Acesse o painel de gestão:** `http://localhost:3000/gestao/`

CSS e JS são servidos com cache de 1 dia (`maxAge: 1d`). Se não vir as mudanças, faça um **hard-refresh (Ctrl+F5)** ou acione `?v=20261211` nos arquivos estáticos.

## Páginas e funcionalidades implementadas

### Navegação pública
Início · Liturgia · Orações · Catecismo · Pastorais · Catequese · 404

### Início
- Cabeçalho com logo, nome da paróquia, localização e navegação
- Menu mobile compacto e funcional
- Hero com imagem de fundo escurecida por gradiente preto (~30–50%)
- Atalhos visíveis para Liturgia, Orações, Catequese, Pastorais
- Seção "Nossa padroeira" com imagem de Nossa Senhora do Carmo
- Liturgia do dia em destaque
- Tiles de acesso rápido às seções
- Text reveal em títulos, subtítulos e botões
- Scroll reveal nas seções ao rolar
- Rodapé com endereço, contato, redes sociais, links institucionais e Diocese de Araçuaí
- Logo da PASCOM no rodapé com preenchimento branco e bordas arredondadas

### Liturgia
- Consulta por data
- Celebração, cor litúrgica, referências das leituras
- Estados de carregamento, erro e indisponibilidade
- Hero com imagem de fundo escurecida
- Text reveal e scroll reveal

### Orações
- Índice com pesquisa e categorias
- Cards de categoria com hover lift (subir 2–4px com sombra)
- Detalhe de cada oração com texto justificado
- Cabeçalho marrom no mobile nas páginas de detalhe
- Hero com imagem de fundo escurecida
- Text reveal e scroll reveal

### Catecismo
- Arquivo de artigos com cards e hover lift
- Detalhe de cada artigo com texto justificado
- Cabeçalho marrom no mobile nas páginas de item e detalhe
- Hero com imagem de fundo escurecida
- Text reveal e scroll reveal

### Pastorais
- Diretório: Dízimo, Sobriedade, PASCOM, Social, Pessoa Idosa
- Cada pastoral: descrição, responsável, contato, horários, chamada para participação
- Hero com imagem de fundo escurecida
- Text reveal e scroll reveal

### Catequese
- Índice de perguntas e respostas
- Formulário para enviar dúvidas
- Text reveal e scroll reveal

### 404
- Página de erro com mensagem amigável e botão de voltar
- Text reveal e scroll reveal

### Painel de gestão (/gestao)
- Dashboard, login, agenda e outras telas administrativas
- Text reveal em títulos, subtítulos e botões
- Scroll reveal nos painéis

### Recursos visuais aplicados a todo o site
- Gradiente escuro nas imagens de fundo de todas as heroes (Início, Liturgia, Orações, Catecismo, Pastorais)
- Border-radius aumentado nos cards (0.5rem → 0.8rem)
- object-position: top na imagem de Nossa Senhora (categoria Marianas)
- Text-align justify em descrições, hero-subtitulo e textos longos
- Cabeçalho marrom no mobile nas páginas de item e detalhe (catecismo e orações)

## Campos e decisões que dependem da paróquia

- **Domínio:** definir o domínio real (substituir `paroquiacarmo.example.com`)
- **Subdomínio de gestão:** configurar `gestao.[DOMÍNIO]` para produção futura
- **Horários de missa e celebrações:** preencher via painel /gestao
- **Contatos:** e-mail, telefone, endereço completo
- **Nomes de padres e responsáveis pelas pastorais**
- **Datas de eventos e celebrações**
- **Textos reais:** notícias, reflexões, orações, respostas de catequese
- **Licenças e autorizações:** de orações de terceiros, uso de imagem (especialmente crianças)
- **Fotos reais:** logo da paróquia (imagem 3), logo da PASCOM (imagem 4), foto da igreja (imagem 5), fotos de eventos
- **Credenciais de equipe:** criar usuários no painel com senhas seguras
- **Redes sociais:** links reais para Facebook, Instagram, YouTube

## Decisões de arquitetura

1. **Separação de camadas:** apresentação (EJS/CSS), lógica de negócio (Express + TypeScript), persistência via JSON local (`src/data/`), autenticação de sessão para o painel de gestão.
2. **JSON local para conteúdo:** agenda e orações são mantidas em arquivos JSON locais, sem dependência de banco de dados MySQL.
3. **Design system com tokens CSS:** cores, tipografia, espaçamento e raios centralizados em `design-system.css` para fácil manutenção da identidade paroquial (marrom, dourado, creme).
4. **Conteúdo com placeholders:** todas as informações não fornecidas pela paróquia são marcadas claramente — nenhum dado falso é inventado.
5. **Sem bibliotecas de frontend:** escolha deliberada para manter o projeto simples e manutenível em ambiente Node.js + Express.

## Testes

O projeto pode ser testado em 360, 768 e 1280 px navegando pelas páginas e fluxos principais, inspecionando erros de console e rede.

## Licença

Projeto desenvolvido para a Paróquia Nossa Senhora do Carmo. Conteúdo devocional (imagens 1 e 2) respeita os direitos autorais originais.