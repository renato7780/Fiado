# Caderneta de fiado

App web para celular que anota compras fiadas e pagamentos. Não precisa compilar.

- `index.html`: o app inteiro.
- `sw.js`: guarda o app no aparelho para abrir sem internet. Mudou algo? A versão nova aparece na segunda abertura.
- `manifest.webmanifest` e ícones: instalação na tela de início.
- `asap.woff2`, `passion-one.woff2`: fontes do Google Fonts, licença SIL OFL 1.1.

## Onde ficam os dados

- **No site:** só no aparelho de cada pessoa (`localStorage`). Não vão para servidor nenhum.
- **Como artifact no Claude:** no banco de dados do artifact (`db`), na conta de quem criou.
- **Ajustes > Baixar cópia / Trazer cópia** leva os dados de um lugar para o outro. Não envie esse arquivo para o repositório: ele tem dados de clientes.

Valores ficam em centavos. Pagamentos abatem primeiro as compras mais antigas, e é daí que saem os dias em aberto.
