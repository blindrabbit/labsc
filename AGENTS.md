# Guia para editar o site do LabSC (para pessoas e LLMs)

Site do grupo de pesquisa **Métodos Computacionais em Mecânica dos Sólidos** (Ifes Campus Aracruz),
publicado em https://labsc.aracruz.ifes.edu.br. Gerado com [Hugo](https://gohugo.io) a partir deste repositório:
**todo o conteúdo é Markdown ou YAML**. Ao fazer push na branch `main`, o servidor recompila e publica em até ~1 minuto.

Idioma do conteúdo: português do Brasil. Datas no formato `AAAA-MM-DD`.

## Onde fica cada coisa

| Quero...                         | Edite                                   |
|----------------------------------|-----------------------------------------|
| Publicar uma notícia             | criar `content/noticias/AAAA-MM-DD-slug.md` |
| Adicionar uma publicação         | `data/publicacoes.yaml`                 |
| Adicionar/alterar pessoa         | `data/pessoas.yaml`                     |
| Alterar linhas de pesquisa       | `data/linhas.yaml`                      |
| Adicionar/alterar projeto        | `data/projetos.yaml`                    |
| Adicionar código aberto/dados    | `data/codigos.yaml`                     |
| Contato, parceiros, softwares    | `data/grupo.yaml`                       |
| Texto "O grupo" da página inicial| `content/_index.md`                     |
| Página de oportunidades/vagas    | `content/oportunidades/_index.md`       |
| Destaques visuais (capa, comparador GE, FE², vídeos, galeria de Resultados) | `data/destaques.yaml` |
| Docentes na página inicial       | `capa_local` e `capa_area` da pessoa em `data/pessoas.yaml` |
| Textos da versão em inglês (`/en/`) | `data/en.yaml`                        |
| Fotos e imagens                  | `static/fotos/` (pessoas), `static/imagens/` (notícias), `static/imagens/pesquisa/` (figuras de artigos), `static/img/` (imagens otimizadas em WebP) e `static/video/` — referencie como `/fotos/nome.jpg` |
| Material-fonte do conteúdo atual | `docs/INFORMACOES_PARA_O_SITE_LABSC.md` |

Não é preciso mexer em `layouts/`, `static/assets/` ou `deploy/` para atualizar conteúdo.

## Notícia — modelo

Arquivo `content/noticias/2026-11-20-defesa-de-tcc-fulana.md` (slug em minúsculas, sem acentos, com hífens):

```markdown
---
title: "Título curto e informativo (até ~80 caracteres)"
date: 2026-11-20
autor: "Nome de quem escreveu"
resumo: "Uma frase que aparece no card da notícia e no Google."
tags: [defesa, tcc]
imagem: /imagens/2026-11-20-defesa.jpg      # opcional, proporção 16:9
imagem_alt: "Descrição da imagem para leitores de tela"   # obrigatório se houver imagem
data_exibicao: "novembro de 2026"           # opcional: use quando só se sabe o mês (date fica no dia 01)
---
Primeiro parágrafo respondendo: o quê, quem, quando, onde.

Parágrafos seguintes com detalhes. Use **negrito** com moderação e [links](https://...) quando útil.
```

Tags sugeridas: `institucional`, `publicacao`, `defesa`, `evento`, `premio`, `edital`, `parceria`, `projeto`.

## Publicação — modelo

Em `data/publicacoes.yaml` (se o arquivo contiver só `[]`, substitua `[]` pela lista):

```yaml
- id: ferro2026exemplo     # único: sobrenome + ano + palavra-chave (usado em linhas.yaml e codigos.yaml)
  tipo: artigo            # artigo | congresso | preprint | capitulo | livro | dissertacao | tese | tcc | software | patente
  ano: 2026
  titulo: "Título exatamente como publicado"
  autores: ["Rafael Marin Ferro", "Renato Pavanello"]   # ordem da publicação
  veiculo: "Nome da revista ou do evento"
  volume: "23(1)"                              # opcional
  paginas: "1–18"                              # opcional
  doi: "10.1016/j.exemplo.2026.001"           # só o identificador, sem https://doi.org/
  url: ""                                      # página do artigo (ou link principal se não houver DOI)
  codigo: ""                                   # opcional: link do código/dados (Zenodo, GitHub…)
  linha: otimizacao-topologica                 # id de data/linhas.yaml
  palavras_chave: ["Topology Optimization", "FEniCS"]   # opcional
  resumo: "Um parágrafo em português."         # opcional
  imagem: /imagens/pesquisa/arquivo.png        # opcional: figura de capa
  galeria:                                     # opcional: figuras com legenda
    - arquivo: /imagens/pesquisa/arquivo.png
      legenda: "Figura 1 — O que a figura mostra."
```

Para a publicação aparecer em mais de uma linha, inclua o `id` na lista `publicacoes:` da linha em `data/linhas.yaml`.

Para converter BibTeX/referência ABNT/Lattes: mapeie `@article` → `artigo`, `@inproceedings` → `congresso`,
`@incollection`/`@inbook` → `capitulo`, `@phdthesis` → `tese`, `@mastersthesis` → `dissertacao`, arXiv/preprint → `preprint`.

## Pessoa — modelo

Em `data/pessoas.yaml`, dentro de `pesquisadores:`, `estudantes:` ou `egressos:` (veja os campos no topo do arquivo):

```yaml
  - nome: Nome Completo                # sem "Prof." ou "Dr." — o site acrescenta pelo campo titulacao
    titulacao: Doutorado
    papel: Pesquisador
    instituicao: Ifes Campus Aracruz
    desde: 2026
    lattes: http://lattes.cnpq.br/0000000000000000
    orcid: https://orcid.org/0000-0000-0000-0000
    email: nome@ifes.edu.br            # só e-mail institucional
    foto: /fotos/nome-sobrenome.jpg    # quadrada, ≥ 300×300 px
    bio: "Uma a três frases sobre a pesquisa da pessoa."
```

Estudante (em `estudantes:`): `nome`, `nivel` (comece com `Doutorado` ou `Mestrado` para aparecer em
pós-graduação; ex.: `Mestrado · PROPEMM/Ifes`, `Iniciação Científica · FAPES / PIBIC`, `TCC`), `desde`,
`orientacao` (texto livre), `tema`, `lattes`.

## Projeto e código aberto — modelos

`data/projetos.yaml`: em `projetos:`, cada item tem `titulo`, `situacao` (`andamento` ou `concluido`), `periodo` (`2025 – atual`),
`financiador`, `coordenador`, `integrantes` (lista), `resumo`. Planos de iniciação científica ficam em `planos:`
(`titulo`, `estudante`, `financiador`, `periodo`), sob o título `planos_titulo`.

`data/codigos.yaml`: `id`, `nome`, `ano`, `licenca`, `linguagem`, `autores` (lista), `descricao`,
`links` (lista de `rotulo` + `url`), `publicacoes` (ids de `data/publicacoes.yaml`).

## Imagens otimizadas

Uma figura de `static/imagens/pesquisa/arquivo.png` é mostrada automaticamente a partir de `static/img/site-arquivo.webp`
quando esse arquivo existe (mais leve). Para gerar a versão WebP: `cwebp -q 82 -resize 1600 0 arquivo.png -o static/img/site-arquivo.webp`.
Sem a versão WebP, o site usa o arquivo original. Publicações podem ter `miniatura:` para escolher a imagem do cartão.

## Versão em inglês

As páginas Início, Pesquisa, Resultados, Publicações, Códigos e Pessoas têm versão em inglês em `/en/`
(lista `paginasEN` em `hugo.toml`). Os textos vêm de `data/en.yaml`: a chave é o texto em português exatamente como está
nos dados ou nos modelos, e o valor é a tradução. Texto sem tradução aparece em português. Para conferir o que falta,
compile com `HUGO_PARAMS_MARCARSEMTRADUCAO=true hugo` e procure `⟦` nas páginas de `public/en/`.
Títulos de publicações, nomes de pessoas e veículos ficam no original. O texto "O grupo" em inglês fica em `content/_index.en.md`.

## Regras para LLMs

1. **Não invente fatos.** Nomes, datas, DOIs, títulos, veículos e números devem vir do material fornecido. Se faltar algo obrigatório, pergunte ou deixe o campo vazio (`""`) — nunca preencha com valor plausível.
2. Preserve a indentação YAML (2 espaços) e as aspas em textos com `:` ou `#`.
3. Uma mudança por commit, com mensagem descritiva (ex.: `notícia: defesa de TCC de Fulana`, `publicações: adiciona artigo na Rev. X`).
4. Antes de propor o commit, se possível rode `hugo --minify` (ou `docker run --rm -v "$PWD":/src hugomods/hugo:exts-0.140.2 hugo --source /src --destination /tmp/out`) e confirme que não há erro. O GitHub Actions também verifica cada push.
5. Texto em tom institucional, claro e acessível a estudantes; evite jargão sem explicação na primeira menção.
6. Imagens: sempre com `imagem_alt`; não publique fotos de pessoas sem autorização.
7. Não publique e-mails pessoais (gmail, hotmail…) nem outros dados pessoais de estudantes.
