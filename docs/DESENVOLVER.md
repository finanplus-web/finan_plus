# Desenvolver o Finan+ web

## Código e testes

O código-fonte legível está em `js/*.js` (módulos). O navegador carrega `js/app.bundle.js`, que junta esses módulos num arquivo comum para o app abrir também direto da pasta (`file://`, onde os navegadores bloqueiam módulos). Depois de mudar qualquer arquivo em `js/`, o dicionário ou as licenças, gere de novo:

```sh
npm install        # instala esbuild (gera o bundle) e fake-indexeddb (testes); só para desenvolvimento
npm run build      # gera js/app.bundle.js e js/embedded-data.js
npm test           # 95 testes (node --test)
```

```
index.html, style.css     estrutura e visual (visual "Saldo gigante", 11 opções de tema, layout de computador)
js/core.js                núcleo sem interface (testado): modelo, dinheiro, finanças, operações, backup
js/assist.js              assistente: texto, dicionário, categorias, resumo, dicas, perguntas
js/report.js, js/pdf.js   números do relatório e gerador de PDF próprio
js/store.js               armazenamento criptografado, migração, PIN
js/app.js                 início, bloqueio, navegação, atalhos, avisos, virada do dia
js/screens.js             telas (Início, Lançamentos, Meu dinheiro, Resumo, Assistente, Ajustes)
js/simulator.js           contas do simulador "E se…?" e comparação dos Relatórios
js/simsheet.js            folha do simulador
js/editors.js             editores e diálogos (lançamento, meta, conta, cartão, fatura…)
js/ui.js, js/ctx.js       utilidades de interface e estado compartilhado
js/icons.js               ícones Phosphor embutidos (gerado por tools/phosphor-icons.mjs)
js/app.bundle.js          GERADO: todos os módulos num arquivo (é o que o index.html carrega)
js/embedded-data.js       GERADO: dicionário e licenças embutidos
sw.js, manifest.webmanifest   funcionamento offline e instalação
assistente/dicionario.txt dicionário aberto do assistente
tests/                    testes (node --test)
tools/build.mjs           gera o bundle (npm run build)
tools/site.mjs            monta _site/ para publicar (npm run site)
.github/workflows/        publicação automática no GitHub Pages
tools/demo-data.js        dados fictícios para capturas de tela
licenca/, third_party/    licenças e créditos
```

Uma biblioteca vai junto com o app: o **PDF.js** da Mozilla (Apache 2.0), em `js/vendor/pdfjs.js`, carregado só quando a pessoa usa "Ler fatura ou boleto" (ver [FATURAS.md](recursos/FATURAS.md) e `third_party/pdfjs/`). Ela é gerada a partir do pacote `pdfjs-dist` com `npm run vendor:pdfjs`. As outras dependências de desenvolvimento são o `esbuild` (MIT), que só junta os arquivos, e o `fake-indexeddb` (Apache 2.0), usado nos testes; essas não vão para o app.

## Publicar no GitHub Pages

Tudo já está configurado (`.github/workflows/pages.yml`). A cada envio para a branch `main`, o GitHub instala, gera o bundle, **roda os testes** (95 hoje) (se algum falhar, nada é publicado), monta o site e publica. A versão do service worker é carimbada com o commit, então os aparelhos recebem a atualização sozinhos.

1. Crie um repositório no GitHub (ex.: `finan-plus-web`), público ou privado (Pages em repositório privado exige plano pago).
2. Nesta pasta (use o seu e-mail "noreply" do GitHub, em Settings › Emails, para não deixar seu e-mail pessoal público no histórico):
   ```sh
   git init -b main
   git config user.name "Seu nome ou apelido"
   git config user.email "SEU-ID+usuario@users.noreply.github.com"
   git add .
   git commit -m "Finan+ web 1.1.0"
   git remote add origin https://github.com/SEU-USUARIO/finan-plus-web.git
   git push -u origin main
   ```
3. No GitHub: **Settings › Pages › Build and deployment › Source: GitHub Actions**.
4. Abra a aba **Actions** e espere o "Publicar no GitHub Pages" ficar verde (1–2 min). O endereço aparece lá e em Settings › Pages: `https://SEU-USUARIO.github.io/finan-plus-web/`.

Para publicar uma mudança: edite, `git commit` e `git push`. Para ver localmente exatamente o que vai ao ar: `npm run preview` (abre em `http://localhost:8000`).

Funciona no endereço com subpasta do GitHub Pages (todos os caminhos são relativos) e também em domínio próprio. O site publicado contém só o necessário: `index.html`, `style.css`, `sw.js`, `manifest.webmanifest`, `js/` (o bundle e o código-fonte legível), `icons/`, `assistente/`, `licenca/`, `third_party/` e a documentação.

## Licença e créditos

Finan+ — Copyright (C) 2026 Juscelino Be.

Software livre sob a **GNU GPL v3 ou posterior** (`GPL-3.0-or-later`). O texto completo está em `LICENSE` e dentro do app, em *Ajustes › Sobre*. Todos os arquivos de código trazem o aviso de copyright e `SPDX-License-Identifier: GPL-3.0-or-later`.

Ícone do app (F+): desenho próprio do Finan+, GPL-3.0-or-later, com as fontes em vetor em [`docs/icone/`](icone/). Ícones da interface: Phosphor Icons, licença MIT (compatível com a GPL v3), os mesmos do app Android e do Linux. Detalhes em `third_party/phosphor/`.
