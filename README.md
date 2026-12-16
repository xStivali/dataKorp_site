# DataKorp. Site institucional

Landing page da DataKorp, empresa de desenvolvimento de software, dados e automação, e do **Laztro**, seu primeiro produto: um sistema de gestão e rastreabilidade para a agroindústria artesanal (queijo, mel, embutidos).

**Site:** [datakorp.com.br](https://datakorp.com.br)

![Página inicial da DataKorp](landing%20page/publicar/assets/og.jpg)

## O problema

Muitos pequenos produtores artesanais controlam produção, estoque e validade no caderno ou na planilha, e precisam comprovar a origem do que vendem na hora da inspeção. O Laztro está sendo desenvolvido para organizar isso por lote. O site apresenta a empresa, explica o produto e traz uma prévia navegável do sistema.

## Destaques

- Hero com vórtice de partículas em WebGL (Three.js)
- Painel de LED animado, com um dashboard desenhado pixel a pixel em Canvas 2D
- Janela "O que fazemos" com revelação de imagem por shader
- Prévia interativa do Laztro em JavaScript puro: cadastro de lotes, estoque e rastreabilidade
- Layout responsivo, sem framework de CSS
- Contato direto por WhatsApp com mensagem pré-preenchida

## Tecnologias

HTML, CSS, JavaScript, WebGL / Three.js, Canvas 2D, Preact e esbuild (para empacotar as animações). Hospedagem estática.

## Estrutura

```
landing page/            versão de desenvolvimento
landing page/publicar/   versão de produção, publicada como site estático
```

## Rodando localmente

Não precisa instalar nada: abra `landing page/publicar/index.html` no navegador.

## Créditos

Algumas animações e layouts foram adaptados de componentes do [Originkit](https://originkit.dev). Desenvolvido com auxílio de IA (Claude Code).
