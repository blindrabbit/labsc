# Site do LabSC — Ifes Campus Aracruz

https://labsc.aracruz.ifes.edu.br · Grupo de Pesquisa Métodos Computacionais em Mecânica dos Sólidos

- **Como editar conteúdo:** veja [AGENTS.md](AGENTS.md) (serve para pessoas e para assistentes de IA).
- **Pré-visualizar localmente:** `docker run --rm -p 1313:1313 -v "$PWD":/src hugomods/hugo:exts-0.140.2 hugo server --source /src --bind 0.0.0.0`
  e abra http://localhost:1313.
- **Publicação:** push na `main` → o serviço `labsc_sync` no servidor do campus recompila em até 1 minuto.
  Infraestrutura em [deploy/](deploy/) (Docker Swarm + Traefik + nginx).

## Estrutura

```
content/   textos em Markdown (página inicial, notícias, oportunidades…)
data/      dados estruturados em YAML (grupo, linhas, pessoas, publicações, projetos, códigos)
layouts/   templates Hugo (visual)
static/    CSS, JS, fotos e imagens (figuras dos artigos em static/imagens/pesquisa/)
deploy/    stack Swarm, nginx e script de sincronização
docs/      proposta do site e material-fonte do conteúdo
```
