# jotafólio — portfólio de João Oliveira

Site de uma página, em português e inglês, com modo claro (branco e azul) e modo escuro (canvas do Figma em azul neon).

## O que tem nesta pasta

| Arquivo | Para que serve |
|---|---|
| `index.html` | A página (textos em português já escritos, para o Google ler) |
| `style.css` | Todo o visual: cores dos dois modos, grid, tamanhos |
| `script.js` | Idiomas, modo escuro, filtros, visualizador de imagens, e-mail |
| `img/` | As 34 imagens dos projetos |
| `favicon.svg`, `apple-touch-icon.png` | Ícone da aba e do celular |
| `og-image.jpg` | Imagem que aparece quando o link é compartilhado (LinkedIn, WhatsApp) |
| `.nojekyll` | Arquivo vazio que deixa o GitHub Pages publicar a pasta como está |

## Ver no computador

Dê dois cliques em `index.html`. Funciona sem internet; a fonte Lexend só carrega quando estiver online.

## Publicar no GitHub Pages (grátis)

1. Abra https://github.com/new
2. Em **Repository name**, escreva `jotafolio`. Deixe **Public** (repositório privado pede plano pago para o Pages). Clique em **Create repository**.
3. Clique em **uploading an existing file** e arraste **o conteúdo** desta pasta (os arquivos e a pasta `img`, não a pasta de fora). Clique em **Commit changes**.
   - O `.nojekyll` fica oculto no Windows. Se ele não subir, tudo bem: o site funciona sem ele.
4. Vá em **Settings → Pages**. Em **Source**, escolha **Deploy from a branch**; em **Branch**, escolha **main** e **/(root)**. Clique em **Save**.
5. Em 1 ou 2 minutos o site abre em:
   - Português: https://joaoqueiroz2603-design.github.io/jotafolio/
   - Inglês: https://joaoqueiroz2603-design.github.io/jotafolio/?lang=en

Se usar outro nome de repositório, troque `jotafolio` no `index.html` (Ctrl+H) nas linhas `canonical`, `alternate`, `og:url` e `og:image`.

## Trocar uma imagem por uma versão em alta resolução

As imagens foram recortadas dos frames que você exportou para o Readymag, então algumas ficam pequenas (os posts têm 302 px de largura).

1. No Figma, exporte a peça em **2x**, em WebP (ou PNG).
2. Salve dentro de `img/` com **o mesmo nome** do arquivo antigo e substitua.
3. Se exportar em PNG, troque a extensão no `index.html` (Ctrl+H: `post-01-2027.webp` → `post-01-2027.png`).

Mantenha a mesma proporção da peça. Os nomes são autoexplicativos (`post-…`, `cartas-…`, `imersao-…`, `pct-…` = 1% Melhor, `cyber-…`, `jota-…`, `profile`).

## Editar um texto

- Abra `script.js`. Logo no início está o `I18N`: cada texto tem a versão `"pt"` e a `"en"` lado a lado.
- O `index.html` também guarda o texto em português (para o Google e para quem está sem JavaScript). Se mudar um texto em português, mude nos dois lugares.

## Trocar links

- LinkedIn e Behance: no `index.html` (Ctrl+F: `linkedin` ou `behance`).
- E-mail: no `script.js`, nas linhas `EMAIL_USER` e `EMAIL_DOMAIN`. O e-mail é montado pelo script para dificultar robôs de spam.

## Depois de publicar: trocar os links antigos do Readymag

- No portfólio principal (repositório `joaoqueiroz2603-design.github.io`), abra `docs/index.html`, aperte Ctrl+H e troque
  `https://readymag.website/u1011878626/6569316/2/` por `https://joaoqueiroz2603-design.github.io/jotafolio/`.
- No campo **Portfolio** do currículo, no LinkedIn e no Behance.

## Para conferir antes de publicar

- **Banner de valores do Cyberganso** (`img/cyber-00-valores.webp`): está escrito "Companherismo", sem o "i". Corrija no Figma e exporte com o mesmo nome.
- **Mockup da fita** (`img/cyber-05-fita.webp`): ainda aparece o texto do modelo, "BOX mockup".
- **Licenças**: se algum mockup ou foto de banco exigir crédito, coloque no rodapé.
- **Valorant**: a legenda do banner final já credita os personagens à Riot Games.

## Créditos

- Fonte Lexend: Google Fonts, licença SIL Open Font License.
- Marcas e logotipos de terceiros pertencem aos seus titulares (aviso no rodapé do site).
