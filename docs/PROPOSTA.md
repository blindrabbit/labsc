# Proposta inicial — site do LabSC

Grupo de Pesquisa **Métodos Computacionais em Mecânica dos Sólidos** (Ifes Campus Aracruz, CNPq 6140038379168358)
Endereço: https://labsc.aracruz.ifes.edu.br · Versão 1 — 12/11/2026

## 1. Referências analisadas

| Grupo | O que fazem bem | O que adotamos |
|---|---|---|
| **LTM – FEM/UNICAMP** (ltm.fem.unicamp.br) — Otimização Topológica e Análise Multifísica; parceiro do grupo | Menu curto e claro (Pessoas, Pesquisa, Produção, Oportunidades); chamada de vagas na home; PT/EN | Mesma arquitetura de menu; CTA de oportunidades na home. Corrigimos: sem menu "More" duplicado e com notícias recentes visíveis na home |
| **TopOpt / DTU** (Dinamarca) | Pesquisa apresentada com imagens de resultados; códigos e apps abertos para download | Futuro: seção "Recursos" com códigos Python/FEniCS do grupo |
| **Paulino Group – Princeton** | Linhas de pesquisa com figuras e publicações ligadas a cada linha | Cada linha tem âncora própria e conta/filtra as publicações associadas |
| **ERSL – UW-Madison** e **M2DO – UC San Diego** | Páginas de pessoas com foto, foco de pesquisa e ex-membros; publicações por ano | Cards de pessoas com Lattes/ORCID; egressos; publicações agrupadas por ano com filtro por tipo |

## 2. Boas práticas aplicadas

- **Navegação:** 5 itens + Contato, sempre visíveis; menu móvel acessível; página atual destacada.
- **Home em funil:** quem somos → o que pesquisamos → notícias → quem faz → como participar → contato.
- **Acessibilidade (WCAG 2.1 AA):** contraste verificado, "pular para o conteúdo", foco visível, textos alternativos, respeito a "reduzir movimento", modo escuro automático.
- **Desempenho e SEO:** site estático (sem banco de dados), HTML gerado no servidor, dados estruturados schema.org `ResearchOrganization`, RSS de notícias, página 404.
- **Identidade:** verde institucional dos Institutos Federais; ilustração-assinatura com malha de elementos finitos (placa com furo, solução de Kirsch) gerada pelo próprio site.
- **Segurança:** HTTPS (Let's Encrypt via Traefik), CSP restritiva, container nginx sem root, somente leitura.

## 3. Conteúdo alimentado por Git + LLMs

Todo o conteúdo é Markdown/YAML num repositório Git. Fluxo:

1. Alguém (ou um assistente de IA, seguindo `AGENTS.md`) cria/edita um arquivo — ex.: nova notícia ou publicação.
2. Commit/push na branch `main` do GitHub (ou edição direto pela interface web do GitHub).
3. GitHub Actions compila o site para validar.
4. O serviço `labsc_sync` no servidor puxa a mudança e publica em até 1 minuto. Se a compilação falhar, a versão anterior continua no ar.

## 4. Infraestrutura (Docker Swarm)

Stack `labsc` no Swarm do campus, atrás do Traefik `infra_traefik` (rede `traefik_public`, TLS automático):

- `labsc_sync` — Hugo + git: busca o conteúdo e gera o site.
- `labsc_web` — nginx sem privilégios: só serve os arquivos estáticos gerados.

## 5. Próximos passos

| # | Ação | Responsável |
|---|---|---|
| 1 | Criar repositório no GitHub (ex.: `ifes-aracruz/labsc`) e configurar `REPO_URL` no stack | TI / grupo |
| 2 | Preencher Lattes, ORCID, fotos e mini-bios em `data/pessoas.yaml` | pesquisadores |
| 3 | Importar publicações (Lattes → `data/publicacoes.yaml`, com apoio de LLM) | grupo |
| 4 | Descrição detalhada e equipe de cada linha de pesquisa | líderes das linhas |
| 5 | Imagens de resultados de simulação para home e linhas | grupo |
| 6 | Versão em inglês (Hugo multilíngue) | fase 2 |
| 7 | Página "Recursos": códigos, tutoriais FEniCS/Python, material de disciplinas | fase 2 |
| 8 | Página de projetos (financiamento, período, equipe) | fase 2 |
