# A.R Systems

Site institucional da A.R Systems: sistemas de agendamento, emissor de fluxograma, automações e landing pages para pequenos negócios.

Feito com HTML, CSS e JavaScript puro, sem framework, sem build e sem dependências para instalar.

## Como rodar

```bash
python3 -m http.server 8079
```

Depois, abra <http://127.0.0.1:8079>.

## Arquivos

| Arquivo | O que faz |
| --- | --- |
| `index.html` | A página inteira, com textos e contatos |
| `config.js` | Contatos: WhatsApp, mensagem pronta, Instagram e GitHub |
| `estilo.css` | Visual. Cores e fonte ficam no `:root`, no começo do arquivo |
| `site.js` | Menu, janelas dos projetos, prints ampliados e rolagem |
| `imagens/` | Prints dos projetos |

## Como mudar

- **Contatos:** edite o `config.js` e troque também os links escritos no `index.html`, que valem quando o JavaScript está desligado.
- **Cores:** edite as variáveis do `:root` no `estilo.css`.
- **Textos e imagens provisórios:** busque por `PREENCHER` e `RASCUNHO` no código.

## Detalhes

- Funciona sem JavaScript: os projetos aparecem todos abertos, um embaixo do outro.
- Adapta-se a celular, tablet e computador.
- Respeita a opção do aparelho de reduzir animações.
- Não usa formulário nem cookies próprios. A fonte vem do Google Fonts.

## Créditos

Ícones de marcas da [Simple Icons](https://simpleicons.org) (CC0); os demais seguem o desenho da [Lucide](https://lucide.dev) (ISC). Fonte [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk).

Os prints usam dados de exemplo.
