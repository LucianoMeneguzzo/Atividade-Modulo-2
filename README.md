# DevCraft — Landing Page (projeto de estudo)

Landing page de exemplo criada para praticar Git, HTML, CSS e JavaScript, incluindo consumo de uma API pública (ViaCEP).

**Site local:** abra `index.html` no navegador — não precisa de servidor.

## Estrutura de arquivos

```
devcraft-landing/
├── index.html    → estrutura da página
├── style.css     → paleta de cores, tipografia e layout
├── script.js     → CTA, envio do formulário, ViaCEP e animação de rolagem
├── .gitignore    → arquivos que o Git deve ignorar
└── README.md     → este arquivo
```

## Seções da página

Cabeçalho → Hero → Estatísticas → O que você vai aprender → Instrutor → Depoimentos → Horários → FAQ → Formulário de inscrição → Rodapé.

⚠️ **Antes de entregar**, personalize: o nome/bio do instrutor (`index.html`, seção `#instrutor`), os links de redes sociais no rodapé (estão como `href="#"`) e o nome no crédito final (`[Seu Nome Aqui]`).

## Design system

- **Cores:** `#0B0E1A` (ink), `#F7F7FB` (paper), `#4F46E5` (indigo/primária), `#F5A623` (âmbar/CTA), `#8B5CF6` e `#EC4899` (gradiente decorativo). Todas as combinações de texto/fundo foram checadas contra o padrão WCAG AA (contraste mínimo 4.5:1).
- **Fontes:** Space Grotesk (títulos), Inter (texto), JetBrains Mono (detalhes/código).

## Comandos Git usados neste projeto

```bash
mkdir devcraft-landing && cd devcraft-landing
git init
git checkout -b main
git add .
git commit -m "chore: estrutura inicial da landing page"
git checkout -b develop
# ... trabalho contínuo na develop ...
git add .
git commit -m "feat: redesign visual mais chamativo"
git checkout main
git merge develop
```

## Publicando no GitHub (passo a passo completo)

### 1. Criar a conta
Acesse **github.com** → **Sign up** → informe e-mail, crie uma senha, escolha um nome de usuário → confirme o código enviado ao seu e-mail.

### 2. Criar o repositório
No canto superior direito, clique em **+** → **New repository** → dê um nome (ex: `devcraft-landing`) → deixe **Public** → **NÃO** marque "Add a README" (você já tem um) → **Create repository**.

### 3. Conectar o projeto local e enviar (push)
GitHub vai mostrar comandos prontos. Em resumo:
```bash
git remote add origin https://github.com/SEU-USUARIO/devcraft-landing.git
git push -u origin main
git push -u origin develop
```

### 4. Autenticação (o pulo do gato)
O GitHub não aceita mais sua senha normal no `git push`. Quando ele pedir usuário/senha, você usa um **token**:
1. No GitHub: foto de perfil → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. Dê um nome, escolha o repositório (`devcraft-landing`) e permissão de leitura/escrita em "Contents".
3. Gere e **copie o token na hora** (ele some depois).
4. No `git push`, use seu usuário normalmente e **cole o token no campo de senha**.

*Alternativa mais simples para iniciantes:* instalar o **GitHub Desktop**, que faz login pelo navegador e cuida da autenticação por você.

### 5. Ativar o GitHub Pages (deixar o site no ar, de graça)
No repositório → **Settings** → **Pages** (em "Code and automation") → em **Source**, escolha **Deploy from a branch** → **Branch: main** → pasta `/root` → **Save**. Em alguns minutos o site fica disponível em:
```
https://SEU-USUARIO.github.io/devcraft-landing/
```

## Checklist do exercício

- [x] Repositório Git configurado
- [x] Branches `main` e `develop`
- [x] Cabeçalho com nome do projeto
- [x] Slogan/descrição
- [x] Botão de chamada para ação
- [x] Formulário (nome, e-mail, mensagem)
- [x] Ação do botão via JavaScript (rolagem + mensagem de agradecimento)
- [x] Consumo da API ViaCEP
- [x] Paleta de cores e fontes definidas
- [x] Publicação (GitHub Pages)
