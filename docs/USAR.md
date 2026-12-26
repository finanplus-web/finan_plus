# Usar o Finan+ web

O Finan+ web é um site estático: pode ir para o GitHub Pages ([veja como](DESENVOLVER.md#publicar-no-github-pages)) ou para qualquer hospedagem com **HTTPS** (Netlify, Cloudflare Pages, um servidor próprio…); nesse caso, publique o conteúdo de `_site/` gerado por `npm run build && npm run site`. Não há servidor de aplicação, banco de dados nem conta: tudo roda e fica no navegador.

- **Instalar:** abra o endereço e use "Instalar app" (Chrome/Edge no computador), "Adicionar à tela inicial" (Android) ou Compartilhar › "Adicionar à Tela de Início" (iPhone).
- **Abrir direto da pasta:** dê dois cliques no `index.html` (endereço `file://…`). Funciona sem instalar nada, com os dados criptografados. Nesse modo não há instalação como app nem cache offline (o arquivo já está no computador), e os dados ficam separados dos de um endereço `https://`. Se o navegador não oferecer o armazenamento criptografado para arquivos locais, o app avisa e guarda sem criptografia.
- **Testar como site no computador:** `python3 -m http.server 8000` na pasta do projeto e abra `http://localhost:8000`.
- **Atualizar:** `npm run site` carimba uma versão nova no `sw.js` de `_site/` (no GitHub Pages isso é automático). Na próxima abertura o navegador baixa os arquivos novos.

## Vindo do "Minhas Finanças" (Finan+ web 0.5.0)

Publique esta versão **no mesmo endereço** da antiga. Na primeira abertura, os dados antigos são migrados e passam a ficar criptografados; o PIN antigo continua valendo. Os dados de um site ficam presos ao endereço dele: num endereço novo, use o backup JSON da versão antiga (Ajustes › Dados › Restaurar).

## Onde ficam os seus dados

| O quê | Onde |
|---|---|
| Dados (criptografados, AES-256-GCM) | IndexedDB do site, banco `finan-plus`: versão atual e anterior |
| Chave | IndexedDB do site, como chave **não extraível** do WebCrypto |
| Configurações deste aparelho | localStorage `finanplus_device`: hash do PIN, avisos, assistente, dicas dispensadas. Não vão para o backup |

O backup JSON (Ajustes › Dados) é o mesmo formato do app Android e da versão Linux: dá para levar os dados entre os três. "Limpar dados do site" no navegador apaga tudo: faça backups.
