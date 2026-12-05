# Especificação de Conteúdo e Dados Estruturados — Site LabSC (IFES Campus Aracruz)

Este documento reúne todas as informações solicitadas na proposta técnica (`docs/PROPOSTA.md`) para alimentar o repositório GitHub do site do grupo de pesquisa **[Métodos Computacionais em Mecânica dos Sólidos](https://aracruz.ifes.edu.br)** (**LabSC**), sediado no [Instituto Federal do Espírito Santo (IFES) – Campus Aracruz](https://aracruz.ifes.edu.br) e integrado ao [Programa de Pós-Graduação em Engenharia Metalúrgica e de Materiais (PROPEMM – IFES Campus Vitória)](https://propemm.vitoria.ifes.edu.br/docentes), seguindo a referência estrutural do [Laboratório de Otimização Topológica e Análise Multifísica (LTM/UNICAMP)](https://www.ltm.fem.unicamp.br).

Além deste guia consolidado, o pacote compactado atualizado (`Pacote_Site_LabSC_IFES_Aracruz.zip`) contém a pasta `data/` com os arquivos `.yaml` prontos para commit no Git e a pasta `imagens/` com **81 figuras técnicas extraídas e convertidas em alta resolução** dos 10 artigos anexados e a foto de perfil extraída do [Currículo Lattes do Prof. Dr. Rafael Marin Ferro](http://lattes.cnpq.br/1421321717323203).

---

## 1. Significado da Sigla "LabSC" e Identidade no Cabeçalho

Para preencher o cabeçalho, o rodapé e a seção institucional ("Sobre o Laboratório"):

* **Sigla Principal:** **LabSC** — **Laboratório de Simulação Computacional** *(ou, na denominação expandida do projeto financiado pelo CNPq Chamada Universal 44/2024: **Laboratório Integrado de Simulação Computacional e Realidade Virtual**)*.
* **Grupo de Pesquisa Certificado pelo CNPq (desde 2022):** **Métodos Computacionais em Mecânica dos Sólidos**.
* **Núcleo Associado de P&D:** **NAMA-Vibra** (*Núcleo Avançado de Manufatura Aditiva Metálica e Análise de Vibração*).
* **Subtítulo Institucional Sugerido para o Cabeçalho:**
  * Linha 1: `LabSC — Laboratório de Simulação Computacional`
  * Linha 2: `Grupo de Pesquisa em Métodos Computacionais em Mecânica dos Sólidos · IFES Campus Aracruz & PROPEMM`
* **Texto Institucional de Apresentação (Página Inicial — inspirado no [LTM/UNICAMP](https://www.ltm.fem.unicamp.br)):**
  > O **Laboratório de Simulação Computacional (LabSC)** é a base física e computacional do grupo de pesquisa **Métodos Computacionais em Mecânica dos Sólidos** do [Instituto Federal do Espírito Santo (IFES) – Campus Aracruz](https://aracruz.ifes.edu.br), atuando em estreita integração com o [Programa de Pós-Graduação em Engenharia Metalúrgica e de Materiais (PROPEMM/IFES)](https://propemm.vitoria.ifes.edu.br/docentes) e em cooperação científica com o [Laboratório de Otimização Topológica e Análise Multifísica (LTM/UNICAMP)](https://www.ltm.fem.unicamp.br).
  >
  > Nossa pesquisa concentra-se em métodos computacionais aplicados à mecânica dos sólidos, otimização topológica estrutural 3D estática e dinâmica, confiabilidade estrutural (RBTO), manufatura aditiva de estruturas *lattice* e metamateriais, inteligência artificial aplicada ao projeto mecânico paramétrico (CAD/CAE/VR) e modelagem de tratamentos térmicos e integridade de materiais. Nossos projetos contam com fomento do CNPq, FAPES, CAPES e parcerias tecnológicas com o setor industrial.

---

## 2. Textos Revisados das Linhas de Pesquisa (`data/linhas_pesquisa.yaml`)

Os resumos de uma frase do espelho do CNPq foram expandidos e revisados tecnicamente para seguir o padrão de laboratórios internacionais (DTU TopOpt, Paulino Group/Princeton, ERSL/UW-Madison), conectando cada linha aos softwares utilizados, projetos vigentes, publicações e imagens de destaque.

```yaml
# data/linhas_pesquisa.yaml
linhas_pesquisa:
  - id: otimizacao-topologica
    titulo: "Otimização Topológica Estrutural, Multicomponente e Baseada em Confiabilidade (RBTO)"
    resumo_curto: "Desenvolvimento de formulações e algoritmos para distribuição ótima de material em sistemas 3D multicomponentes, dinâmicos, multimateriais e sob incertezas."
    descricao_completa: >
      Investigação de metodologias de otimização topológica (SIMP, filtros de Helmholtz, projeção de Heaviside e restrições de tensão/conectividade) aplicadas a estruturas tridimensionais e sistemas multicomponentes submetidos a carregamentos estáticos e harmônicos (minimização de compliance dinâmica e controle de autovalores). Inclui formulações de Otimização Topológica Baseada em Confiabilidade (RBTO) via Performance Measure Approach (PMA) e metamodelos (MOP/optiSLang) para ligas metálicas e compósitos anisotrópicos (CFRP/GFRP), bem como códigos abertos de alto desempenho em GPU (Python/Taichi e FEniCS/Dolfin-Adjoint/Ipopt) e modelos substitutos neurais generativos (3D U-Net com Flow Matching).
    ferramentas: ["FEniCS / FEniCSx", "Dolfin-Adjoint", "Ipopt", "Gmsh", "Python / Taichi / CuPy (GPU)", "Ansys Mechanical & optiSLang", "Autodesk Inventor Nastran"]
    imagem_destaque: "imagens/artigo1_lajss2026_graphical_abstract_cantilever_3d.jpg"
    publicacoes_relacionadas: ["ferro2026lajss", "ferro2026arxiv_gpu", "medani2026mecsol", "pedrini2026mecsol", "araujo2026mecsol", "ucelli2025cobem", "ferro2024mecsol", "ferro2023cmes", "ferro2023lajss"]

  - id: manufatura-aditiva-metamateriais
    titulo: "Manufatura Aditiva, Estruturas Lattice e Metamateriais Mecânicos"
    resumo_curto: "Projeto multiescala, simulação não linear e validação experimental de estruturas celulares e metamateriais impressos em 3D para absorção de vibrações e redução de massa."
    descricao_completa: >
      Integração entre otimização topológica multiescala e manufatura aditiva (FDM e manufatura aditiva metálica) para concepção de componentes leves com células unitárias periódicas (estruturas lattice tipo Diamante/Octet e Cúbica) e metamateriais hierárquicos. Abrange atenuação passiva de vibrações em perfis estruturais metálicos (vigas I com alma celular), modelagem constitutiva elasto-plástica, análise da anisotropia induzida pelo processo de impressão 3D, condensação de zona de processo em análise multiescala FE² de compósitos e validação experimental em ensaios mecânicos e vibracionais.
    ferramentas: ["Ansys Workbench & Mechanical", "FEniCSx (FE²)", "Autodesk Inventor", "PrusaSlicer", "Máquina Universal de Ensaios EMIC"]
    imagem_destaque: "imagens/artigo10_mecsol2026_vigai_lattice_fig4_comparacao_uniforme_vs_otimizada.png"
    publicacoes_relacionadas: ["araujo2026mecsol", "bastos2025cilamce", "pedrini2026preprint_fe2"]

  - id: ia-cad-cae-realidade-virtual
    titulo: "Inteligência Artificial Generativa, Deep Learning, Automação CAD/CAE 3D e Realidade Virtual"
    resumo_curto: "Modelos generativos neurais 3D, geração automática de projetos mecânicos paramétricos guiada por LLMs, visualização imersiva em Realidade Virtual (VR) e transformação digital."
    descricao_completa: >
      Desenvolvimento de arquiteturas de aprendizado profundo (como 3D Conditional U-Net treinada via Flow Matching condicionada por campos físicos de elementos finitos para triagem ultrarrápida de topologias 3D em GPU) e fluxos automatizados que integram Modelos de Linguagem de Grande Escala (LLMs) a softwares open-source de modelagem paramétrica e malha (FreeCAD via protocolo MCP, Gmsh e FEniCSx). Engobla ainda ambientes imersivos em Realidade Virtual (Meta Quest 3) para ensino e visualização espacial em engenharia e modelos de gestão digital de projetos (CAD/CAE/CAM/PLM) na indústria metalmecânica.
    ferramentas: ["PyTorch / 3D U-Net / Flow Matching", "Taichi / CuPy", "FreeCAD (MCP)", "Gmsh", "Meta Quest 3 (VR)", "Autodesk Inventor"]
    imagem_destaque: "imagens/artigo9_mecsol2026_deeplearning_fig1_arquitetura_3d_unet_flow_matching.png"
    publicacoes_relacionadas: ["pedrini2026mecsol", "ferro2026conem_ia", "fanchiotti2025cobem"]

  - id: mef-integridade-materiais
    titulo: "Análise Numérica via Método dos Elementos Finitos (MEF) e Engenharia de Materiais"
    resumo_curto: "Modelagem termomecânica, cinética de transformação de fases assistida por IA, desgaste tribológico, soldagem, corrosão e visão computacional."
    descricao_completa: >
      Aplicação do Método dos Elementos Finitos (MEF), Método dos Elementos Discretos (DEM) e modelagem computacional em Python à caracterização e previsão de desempenho de materiais metálicos e estruturas. Inclui simulação da cinética de precipitação e dissolução de carbonetos (equação de Avrami e parâmetro de Hollomon-Jaffe) em ciclos de revenimento rápido de aços ferramenta (AISI D2), análise tribológica microabrasiva, simulação termomecânica de sequências de soldagem, calibração DEM de desgaste em chutes de transferência, vedação metálica em manifolds submarinos e monitoramento de ensaios mecânicos por visão computacional.
    ferramentas: ["Python (NumPy, Matplotlib)", "Ansys Mechanical / Rocky", "FEniCSx", "MEV-FEG / DRX / Dilatometria"]
    imagem_destaque: "imagens/artigo7_cobem2025_aisid2_fig7b_simulacao_python_avrami_evolucao.png"
    publicacoes_relacionadas: ["conci2026conem", "conci2025cobem", "lemos2025enmc", "dehetemany2025cilamce_alg", "dehetemany2025cilamce_hier"]

  - id: dinamica-estrutural-estruturas-metalicas
    titulo: "Dinâmica Estrutural, Vibrações Mecânicas e Construção Metálica"
    resumo_curto: "Análise modal e harmônica, controle passivo de vibrações, monitoramento de condição de máquinas (MCM) e dimensionamento avançado de estruturas de aço."
    descricao_completa: >
      Estudo do comportamento dinâmico e vibracional de estruturas metálicas de suporte de máquinas rotativas, vigas I industriais, conjuntos moto-bomba e sistemas dos setores de óleo e gás, mineração e siderurgia. Engloba análise modal e resposta harmônica (FRF), monitoramento de condição de máquina (MCM), análise comparativa entre sistemas treliçados e vigas de alma cheia e ensino aplicado de construção metálica com ferramentas computacionais e metodologia BIM.
    ferramentas: ["Ansys Mechanical (Modal & Harmonic)", "FEniCS", "Strap / mCalc3D", "Sensores de Vibração / MCM"]
    imagem_destaque: "imagens/artigo10_mecsol2026_vigai_lattice_fig5_comparacao_frf_mitigacao_vibracao.png"
    publicacoes_relacionadas: ["araujo2026mecsol", "ferro2014gjre", "ferro2014simmec", "ferro2014construmetal"]
```

---

## 3. Equipe, Links do Lattes, ORCID e Mini-Bios (`data/pessoas.yaml`)

Atualizado conforme solicitado: foram retirados os professores Adonias Ribeiro Franco Jr., Paula Fernanda da Silva Farina e Leandro Bitti Santa Anna, e foi incluído **Renan Campagnaro Soprani** ([Coordenadoria de Tecnologia da Informação do IFES Campus Aracruz](https://aracruz.ifes.edu.br/diretorias?showall=1) e pesquisador em Computação Aplicada no [PPCOMP/IFES](https://ppcomp.serra.ifes.edu.br/corpo-discente)), além da atualização do e-mail de contato de Leonilson Toffoli Pedrini (e-mail pessoal omitido) extraído do artigo `MSL-2026-0001.pdf`.

```yaml
# data/pessoas.yaml
coordenador:
  - nome: "Prof. Dr. Rafael Marin Ferro"
    cargo: "Líder do Grupo de Pesquisa e Coordenador do LabSC / NAMA-Vibra"
    instituicao: "IFES – Campus Aracruz & PROPEMM (IFES – Campus Vitória)"
    email: "rafael.ferro@ifes.edu.br"
    lattes: "http://lattes.cnpq.br/1421321717323203"
    orcid: "https://orcid.org/0000-0002-3229-2170"
    foto: "imagens/perfil_rafael_marin_ferro.jpg"
    mini_bio: >
      Doutor em Engenharia Mecânica na área de Mecânica dos Sólidos e Projeto Mecânico pela Universidade Estadual de Campinas (UNICAMP, 2023), Mestre em Engenharia Civil (Estruturas) pela Universidade Federal do Espírito Santo (UFES, 2014), MBA em Gerenciamento de Projetos pela FGV (2011) e Engenheiro Mecânico pela UFES (2008). É Professor EBTT em Dedicação Exclusiva na Coordenação de Engenharia Mecânica do IFES Campus Aracruz (desde 2012) e Docente Permanente do Programa de Pós-Graduação em Engenharia Metalúrgica e de Materiais (PROPEMM – IFES Campus Vitória). Coordena o LabSC e o núcleo NAMA-Vibra, atuando em otimização topológica estrutural 3D, dinâmica das estruturas, método dos elementos finitos, manufatura aditiva e inteligência artificial aplicada a sistemas mecânicos.

pesquisadores_e_colaboradores:
  - nome: "Prof. Dr. Renato Pavanello"
    cargo: "Pesquisador Colaborador Sênior (LTM/UNICAMP)"
    instituicao: "Faculdade de Engenharia Mecânica – UNICAMP"
    email: "pava@fem.unicamp.br"
    lattes: "http://lattes.cnpq.br/1014571239084005"
    orcid: "https://orcid.org/0000-0002-3883-1411"
    site: "https://www.ltm.fem.unicamp.br"
    mini_bio: >
      Professor Titular do Departamento de Mecânica Computacional da Faculdade de Engenharia Mecânica da UNICAMP e coordenador do Laboratório de Otimização Topológica e Análise Multifísica (LTM). Doutor em Engenharia Mecânica pelo INSA de Lyon (França, 1991), Mestre pela UNICAMP (1985) e Engenheiro Mecânico pela UFBA (1982). Especialista em mecânica dos sólidos computacional, método dos elementos finitos e otimização topológica de sistemas acoplados multifísicos e dinâmicos.

  - nome: "Prof. Dr. Rodolfo Giacomim Mendes de Andrade"
    cargo: "Pesquisador Colaborador (IFES Vitória / PROPEMM)"
    instituicao: "IFES – Campus Vitória"
    email: "rodolfo.andrade@ifes.edu.br"
    lattes: "http://lattes.cnpq.br/1365534511804372"
    orcid: ""
    mini_bio: >
      Docente do Departamento de Construção Civil do IFES Campus Vitória e pesquisador colaborador em modelagem numérica via Método dos Elementos Finitos, otimização topológica acelerada por Deep Learning, estruturas multiescala impressas em 3D, análise termomecânica de estruturas em situação de incêndio e monitoramento de ensaios mecânicos por visão computacional.

  - nome: "Prof. Maycoln Depianti Conci"
    cargo: "Pesquisador (IFES Aracruz)"
    instituicao: "IFES – Campus Aracruz / UNICAMP"
    email: "mconci@ifes.edu.br"
    lattes: "http://lattes.cnpq.br/6047887468240116"
    orcid: ""
    mini_bio: >
      Professor de Engenharia Mecânica no IFES Campus Aracruz e doutorando na UNICAMP. Atua em engenharia metalúrgica e de materiais, tratamentos térmicos de aços ferramenta (AISI D2), caracterização microestrutural, tribologia (desgaste microabrasivo) e simulação computacional de transformações de fases com suporte de Inteligência Artificial.

  - nome: "Prof. Dr. Ivanor Martins da Silva"
    cargo: "Pesquisador Integrante (Projeto CNPq Universal)"
    instituicao: "IFES – Campus Aracruz"
    email: "ivanor@ifes.edu.br"
    lattes: "http://lattes.cnpq.br/5003505468745903"
    orcid: ""
    mini_bio: >
      Doutor e Graduado em Engenharia Mecânica, docente do curso de Engenharia Mecânica do IFES Campus Aracruz e pesquisador integrante do Laboratório Integrado de Simulação Computacional e Realidade Virtual (CNPq Universal).

  - nome: "Prof. Dr. Josimar Antônio Cusini Grippa"
    cargo: "Pesquisador Integrante (Projeto CNPq Universal)"
    instituicao: "IFES – Campus Aracruz"
    email: "grippa@ifes.edu.br"
    lattes: "http://lattes.cnpq.br/7096917285646976"
    orcid: ""
    mini_bio: >
      Doutor e Graduado em Engenharia Mecânica, docente do curso de Engenharia Mecânica do IFES Campus Aracruz e pesquisador integrante do Laboratório Integrado de Simulação Computacional e Realidade Virtual (CNPq Universal).

  - nome: "Renan Campagnaro Soprani"
    cargo: "Pesquisador e Colaborador (Tecnologia da Informação & Computação Aplicada)"
    instituicao: "IFES – Campus Aracruz"
    email: "suporte.ar@ifes.edu.br"
    lattes: ""
    orcid: ""
    mini_bio: >
      Responsável pela Coordenadoria de Tecnologia da Informação (CTI) do IFES Campus Aracruz e pesquisador na área de Computação Aplicada (PPCOMP/IFES), atuando em infraestrutura computacional, sistemas e desenvolvimento tecnológico em apoio às pesquisas de simulação e inteligência artificial do laboratório.

  - nome: "Prof. Me. Ernandes Marcos Scopel"
    cargo: "Pesquisador Colaborador / Coordenador de Curso"
    instituicao: "IFES – Campus Aracruz"
    email: "ernandes.scopel@ifes.edu.br"
    lattes: "http://lattes.cnpq.br/4908640922684691"
    orcid: ""
    mini_bio: >
      Mestre em Tecnologias Sustentáveis e Engenheiro Mecânico, docente e Coordenador do Curso de Engenharia Mecânica do IFES Campus Aracruz, com colaboração em projetos de estruturas metálicas e metodologia BIM.

estudantes_pos_graduacao:
  - nome: "Leonilson Toffoli Pedrini"
    nivel: "Doutorado (PROPEMM / IFES)"
    inicio: 2025
    email: ""
    papel: "Coorientado pelo Prof. Dr. Rafael Marin Ferro"
    tema: "Otimização Topológica Multi-objetivo de Estrutura-Material com Suporte de Modelos Preditivos de Inteligência Artificial (Flow Matching 3D U-Net) e Homogeneização Multiescala FE²"
    lattes: ""
    orcid: ""

  - nome: "Marco Aurélio dos Santos"
    nivel: "Mestrado (PROPEMM / IFES)"
    inicio: 2026
    papel: "Orientado pelo Prof. Dr. Rafael Marin Ferro"
    tema: "Otimização Numérica da Sequência de Soldagem em Juntas Metálicas Visando à Integridade Estrutural e Mitigação de Distorções"
    lattes: ""

  - nome: "Diego Arrivabene"
    nivel: "Mestrado (PROPEMM / IFES)"
    inicio: 2026
    papel: "Orientado pelo Prof. Dr. Rafael Marin Ferro"
    tema: "Metodologia Experimental e Computacional para Calibração DEM Aplicada à Estimativa de Desgaste em Chutes de Transferência"
    lattes: ""

  - nome: "Ramon da Silva Gonçalves"
    nivel: "Mestrado (PROPEMM / IFES)"
    inicio: 2026
    papel: "Orientado pelo Prof. Dr. Rafael Marin Ferro"
    tema: "Influência das Propriedades Mecânicas e Metalúrgicas de Materiais de Vedação Metálicos no Desempenho sob Condições Extremas de Pressão em Sistemas Flangeados de Manifolds Submarinos"
    lattes: ""

  - nome: "Jailson Moraes Bastos Júnior"
    nivel: "Mestrado (PROPEMM / IFES) e Egresso de Engenharia Mecânica (IFES Aracruz)"
    inicio: 2026
    email: "jailson.bastos@ifes.edu.br"
    papel: "Coorientado no Mestrado e orientado no TCC pelo Prof. Dr. Rafael Marin Ferro"
    tema: "Otimização Topológica Concorrente Multiescala de Estruturas Poliméricas Monomateriais para Desempenho Multifuncional em Desgaste e Impacto"
    lattes: ""

  - nome: "Rodolpho Soares Delunardo"
    nivel: "Mestrado (PROPEMM / IFES)"
    inicio: 2025
    papel: "Coorientado pelo Prof. Dr. Rafael Marin Ferro"
    tema: "Desenvolvimento de Modelo Numérico para Predição da Taxa de Corrosão por Ácido Clorídrico em Aço Microligado"
    lattes: ""

estudantes_graduacao_atuais:
  - nome: "Letícia Fanchiotti da Silva"
    nivel: "Iniciação Científica (FAPES / PIBITI / IFES)"
    email: ""
    tema: "Automação Inteligente na Modelagem Paramétrica 3D de Componentes Mecânicos Utilizando IA Generativa, FreeCAD/Gmsh e Fluxo de CAD para Ativos Imersivos"
    lattes: ""

  - nome: "Marcos Guilherme Ucelli Araújo"
    nivel: "Iniciação Científica (FAPES / PIBITI / PIBIC) e TCC (Engenharia Mecânica – IFES Aracruz)"
    email: ""
    tema: "Mitigação de Vibrações em Vigas Metálicas de Perfil I e Sistemas Multicomponentes Utilizando Otimização Topológica Multiescala e Estruturas Lattice"
    lattes: ""

  - nome: "Lenise Amorim Medani"
    nivel: "Iniciação Científica (FAPES / PIBIC – Projeto PJ8810)"
    tema: "Otimização Topológica Baseada em Confiabilidade (RBTO): Análise Comparativa de Ligas Metálicas e Materiais Compósitos Anisotrópicos em Suportes de Alto Desempenho"
    lattes: ""

  - nome: "Gabrielly Machado de Souza"
    nivel: "Iniciação Científica e TCC (Engenharia Mecânica – IFES Aracruz)"
    tema: "Otimização Topológica de Estruturas Multicomponentes e Metamateriais Hierárquicos e Montáveis para Absorção de Vibrações em Larga Escala"
    lattes: ""

  - nome: "Lívia Coelho dos Reis"
    nivel: "Iniciação Científica (FAPES – IFES Aracruz)"
    tema: "Desenvolvimento de Interface em Realidade Virtual (VR) e Avaliação Pedagógica do Suporte à Visão Espacial em Engenharia"
    lattes: ""

  - nome: "Luiz Henrique Vieira Marques"
    nivel: "Iniciação Científica (IFES Aracruz)"
    tema: "Otimização Topológica Baseada em Confiabilidade (RBTO) com Aceleração por Inteligência Artificial"
    lattes: ""

  - nome: "Ricardo Rodrigues Ribeiro"
    nivel: "TCC (Engenharia Mecânica – IFES Aracruz)"
    tema: "Análise Comparativa entre Sistemas Estruturais Treliçados e com Vigas de Alma Cheia"
    lattes: ""

  - nome: "Rafael Lombardi Lemos"
    nivel: "TCC (Engenharia Mecânica – IFES Aracruz)"
    tema: "Estudo e Análise de Vibração em Suporte de Conjunto Moto-Bomba Utilizando o Software Ansys"
    lattes: ""

egressos_e_membros_anteriores:
  - nome: "Gabriel Delboni Dehete-Many"
    nivel: "Mestre em Engenharia Metalúrgica e de Materiais (PROPEMM/IFES, 2026)"
    tema: "Monitoramento de Elementos de Aço via Processamento de Imagem e Hierarquia de Modelos Numéricos"
  - nome: "Júlia Lopes da Costa Abreu"
    nivel: "Engenheira Mecânica (TCC IFES Aracruz, 2025)"
    email: ""
    tema: "Desenvolvimento e Validação de Estruturas Multiescala Otimizadas em Polímeros de Impressão 3D"
  - nome: "Arthur Barbosa Bezerra"
    nivel: "Pesquisador Colaborador de Graduação (IFES Aracruz)"
    email: ""
    tema: "Desempenho Tribológico do Aço Ferramenta AISI D2 em Rotas Alternativas de Tratamento Térmico"
```

---

## 4. Catálogo Completo de Publicações e Imagens Associadas (`data/publicacoes.yaml`)

Atualizado com os resumos completos, palavras-chave, métricas quantitativas e galerias de imagens dos novos artigos anexados do **MECSOL 2026** (`MSL-2026-0001.pdf` e `MSL-2026-0138.pdf`), além de todos os demais artigos:

```yaml
# data/publicacoes.yaml
publicacoes:
  # ==================== PERIÓDICOS E PREPRINTS (2026) ====================
  - id: "ferro2026lajss"
    ano: 2026
    tipo: "periodico"
    linha_pesquisa: "otimizacao-topologica"
    titulo: "Minimization of structural dynamic compliance in 3d multi-component systems through topology optimization"
    autores: ["Rafael Marin Ferro", "Renato Pavanello"]
    veiculo: "Latin American Journal of Solids and Structures (LAJSS)"
    volume: "23(1)"
    paginas: "e8637 (1–18)"
    doi: "https://doi.org/10.1590/1679-7825/e8637"
    url_artigo: "https://lajss.org/LAJSS/article/view/8637"
    palavras_chave: ["Topology Optimization", "Multi-component Structures", "Dynamic Compliance", "Structural Connectivity", "FEniCS"]
    resumo: >
      Desenvolve um método de otimização topológica 3D para estruturas multicomponentes visando minimizar a compliance dinâmica sob cargas harmônicas no domínio da frequência. Utiliza uma cadeia de ferramentas 100% open-source (Gmsh, Meshio, FEniCS, Dolfin-Adjoint, Ipopt e ParaView) com interpolação SIMP, filtro de Helmholtz e projeção de Heaviside, analisando vigas em balanço simples, dupla e multicomponente com fixação por pinos e evidenciando o desafio da perda de conectividade estrutural em excitações acima da primeira ressonância.
    imagem_capa: "imagens/artigo1_lajss2026_graphical_abstract_cantilever_3d.jpg"
    galeria_imagens:
      - arquivo: "imagens/artigo1_lajss2026_graphical_abstract_cantilever_3d.jpg"
        legenda: "Graphical Abstract — Otimização topológica 3D da viga multicomponente sob carga estática, 25,5 Hz e 35,5 Hz."
      - arquivo: "imagens/artigo1_lajss2026_fig2_geometrias_vigas_3d.jpg"
        legenda: "Figura 2 — Geometrias analisadas: (a) Viga simples contínua, (b) Viga dupla com offset, (c) Viga multicomponente conectada por pinos."
      - arquivo: "imagens/artigo1_lajss2026_fig3_conexao_nos_malha_multicomponente.jpg"
        legenda: "Figura 3 — Acoplamento cinemático por compartilhamento de nós na interface da malha tetraédrica entre componentes e conectores."
      - arquivo: "imagens/artigo1_lajss2026_fig6_modos_vibracao_multicomponent_beam.jpg"
        legenda: "Figura 6 — Primeiros quatro modos de vibração da viga em balanço multicomponente (Modo 4 de referência em 30,56 Hz)."
      - arquivo: "imagens/artigo1_lajss2026_fig9_rotina_implementacao_numerica_fenics.jpg"
        legenda: "Figura 9 — Fluxograma completo da rotina de implementação numérica open-source (Gmsh, Meshio, FEniCS, Dolfin-Adjoint, Ipopt e ParaView)."
      - arquivo: "imagens/artigo1_lajss2026_fig16_espectro_multicomponent_cantilever.jpg"
        legenda: "Figura 16 — Espectro de compliance dinâmica em escala logarítmica antes e após a otimização (25,5 Hz e 35,5 Hz)."
      - arquivo: "imagens/artigo1_lajss2026_fig17_topologia_otimizada_multicomponent_cantilever.jpg"
        legenda: "Figura 17 — Topologias 3D otimizadas para o sistema multicomponente."

  - id: "ferro2026arxiv_gpu"
    ano: 2026
    tipo: "preprint"
    linha_pesquisa: "otimizacao-topologica"
    titulo: "An open source Python code for three-dimensional topology optimization in single precision on a consumer GPU"
    autores: ["Rafael Marin Ferro", "Colaboradores LabSC"]
    veiculo: "arXiv Preprint / Zenodo Open-Source Repository"
    doi: "https://doi.org/10.48550/arXiv.2611.12027"
    url_artigo: "https://arxiv.org/html/2611.12027v1"
    url_codigo: "https://doi.org/10.5281/zenodo.24050327"
    palavras_chave: ["3D Topology Optimization", "GPU Computing", "Taichi", "Multigrid Preconditioner", "Open-Source Python"]
    resumo: >
      Apresenta o código aberto em Python TOF3D (sob licença MIT) para otimização topológica 3D em precisão simples em uma única GPU de consumo utilizando kernels em Taichi, pré-condicionador multigrid geométrico conjugado (MGCG), filtragem por FFT e otimizador MMA, abrangendo problemas de compliance mínima, restrição de tensão P-norm, mecanismos complacentes e preenchimento poroso (infill).

  - id: "pedrini2026preprint_fe2"
    ano: 2026
    tipo: "preprint"
    linha_pesquisa: "manufatura-aditiva-metamateriais"
    titulo: "Process-zone condensation: a discretization-exact reduced cell model for FE² analysis of composites with fibre-matrix debonding and matrix plasticity"
    autores: ["Leonilson Toffoli Pedrini", "Maycoln Depianti Conci", "Rafael Marin Ferro"]
    veiculo: "Preprint & Repositório de Código/Dados"
    ano_publicacao: 2026
    resumo: >
      Modelo reduzido exato na discretização por condensação da zona de processo para análise multiescala FE² de materiais compósitos considerando descolamento fibra-matriz e plasticidade da matriz, acompanhado de código e dados abertos.

  # ==================== PERIÓDICOS (2023 e 2014) ====================
  - id: "ferro2023cmes"
    ano: 2023
    tipo: "periodico"
    linha_pesquisa: "otimizacao-topologica"
    titulo: "A Simple and Efficient Structural Topology Optimization Implementation Using Open-Source Software for All Steps of the Algorithm: Modeling, Sensitivity Analysis and Optimization"
    autores: ["Rafael Marin Ferro", "Renato Pavanello"]
    veiculo: "CMES – Computer Modeling in Engineering & Sciences"
    volume: "136(2)"
    paginas: "1371–1397"
    doi: "https://doi.org/10.32604/cmes.2023.026043"
    palavras_chave: ["Topology Optimization", "Open-Source Software", "FEniCS", "Dolfin-Adjoint", "Ipopt", "Gmsh"]
    resumo: >
      Implementação simples, completa e eficiente de otimização topológica estrutural utilizando exclusivamente softwares livres e de código aberto em todas as etapas do algoritmo: geração de malha (Gmsh), modelagem de elementos finitos (FEniCS), análise de sensibilidade adjunta automatizada (Dolfin-Adjoint) e otimização não linear em larga escala (Ipopt).

  - id: "ferro2023lajss"
    ano: 2023
    tipo: "periodico"
    linha_pesquisa: "otimizacao-topologica"
    titulo: "Sequential method of topological optimization in multi-component systems"
    autores: ["Rafael Marin Ferro", "Renato Pavanello"]
    veiculo: "Latin American Journal of Solids and Structures (LAJSS)"
    volume: "20(6)"
    paginas: "1–18 (e501)"
    doi: "https://doi.org/10.1590/1679-78257576"
    url_artigo: "https://www.scielo.br/j/lajss/a/cxZSxqxTJGJpQkrsMCqkwvx/?lang=en"
    palavras_chave: ["Sequential Topology Optimization", "Multi-component Systems", "3D Finite Element Method", "Open-Source"]
    resumo: >
      Propõe um método sequencial inovador para otimização topológica de sistemas estruturais multicomponentes 3D com ferramentas open-source, no qual cada componente é otimizado sequencialmente incorporando a resposta estrutural atualizada dos subdomínios adjacentes e elementos de conexão.

  - id: "ferro2014gjre"
    ano: 2014
    tipo: "periodico"
    linha_pesquisa: "dinamica-estrutural-estruturas-metalicas"
    titulo: "Dynamic Analysis of Support Frame Structures of Rotating Machinery"
    autores: ["Rafael Marin Ferro", "Walnório Graça Ferreira", "Adenilcia Fernanda Grobério Calenzani"]
    veiculo: "Global Journal of Researches in Engineering"
    volume: "14"
    paginas: "29–33"
    resumo: >
      Análise dinâmica e vibracional de pórticos estruturais de aço utilizados como suporte de máquinas rotativas sob excitação harmônica.

  # ==================== CONGRESSOS (2026) ====================
  - id: "pedrini2026mecsol"
    ano: 2026
    tipo: "congresso"
    linha_pesquisa: "ia-cad-cae-realidade-virtual"
    titulo: "Accelerating 3D Topology Optimization: A Deep Learning Approach for Rapid Candidate Generation"
    autores: ["Leonilson Toffoli Pedrini", "Rodolfo Giacomim Mendes de Andrade", "Gustavo L. X. da Costa", "Rafael Marin Ferro"]
    veiculo: "Proceedings of the 10th International Symposium on Solid Mechanics (MECSOL 2026), São José dos Campos – SP (Artigo MSL-2026-0001)"
    palavras_chave: ["Topology Optimization", "Deep Learning", "Flow Matching", "3D U-Net", "Surrogate Models"]
    resumo: >
      Avalia um modelo substituto neural 3D fisicamente condicionado (3D Conditional U-Net com 55,95 milhões de parâmetros treinada via Flow Matching sobre 1,69 milhão de exemplos) para geração rápida de candidatos em otimização topológica tridimensional. O modelo recebe mapas de condição de contorno de Dirichlet, forças aplicadas e campos físicos iniciais de elementos finitos (energia de deformação e tensão equivalente de von Mises calculados em Taichi/CUDA) em um domínio cúbico em balanço 32×32×32 para seis frações de volume (0,10 a 0,30). A inferência neural com integração de Heun em 10 passos requer cerca de 0,38 s por caso em GPU, frente a 22–25 s do solver SIMP de referência em GPU (PyTopo3D/CuPy), alcançando aceleração nominal de 58–63× e alta correlação geométrica (0,900 a 0,938) para triagem inicial seguida de verificação por MEF.
    imagem_capa: "imagens/artigo9_mecsol2026_deeplearning_fig1_arquitetura_3d_unet_flow_matching.png"
    galeria_imagens:
      - arquivo: "imagens/artigo9_mecsol2026_deeplearning_fig1_arquitetura_3d_unet_flow_matching.png"
        legenda: "Figura 1 — Arquitetura da 3D Conditional U-Net treinada por Flow Matching condicionada por mapas de contorno, carga, energia de deformação, tensão de von Mises e escalares globais."
      - arquivo: "imagens/artigo9_mecsol2026_deeplearning_fig2_comparacao_baixa_fracao_volume.png"
        legenda: "Figura 2 — Comparação qualitativa entre a referência SIMP em GPU (PyTopo3D) e a amostra gerada pelo modelo neural para baixas frações de volume (V* = 0,10, 0,15 e 0,18)."
      - arquivo: "imagens/artigo9_mecsol2026_deeplearning_fig3_comparacao_alta_fracao_volume.png"
        legenda: "Figura 3 — Comparação qualitativa entre a referência SIMP em GPU (PyTopo3D) e a amostra gerada pelo modelo neural para frações de volume intermediárias e altas (V* = 0,20, 0,25 e 0,30)."

  - id: "araujo2026mecsol"
    ano: 2026
    tipo: "congresso"
    linha_pesquisa: "manufatura-aditiva-metamateriais"
    titulo: "Vibration Mitigation in Steel I-Beams via Web Domain Topology Optimization Using Lattice Structures"
    autores: ["Marcos Guilherme Ucelli Araújo", "Rafael Marin Ferro"]
    veiculo: "Proceedings of the 10th International Symposium on Solid Mechanics (MECSOL 2026), São José dos Campos – SP (Artigo MSL-2026-0138)"
    palavras_chave: ["Structural Dynamics", "Topology Optimization", "Lattice Structures", "Mechanical Metamaterials"]
    resumo: >
      Investiga a aplicação de otimização topológica multiescala multiobjetivo restrita ao domínio da alma de vigas metálicas de perfil I (seção W250×44,8 em escala 0,5 com massa concentrada de 2 kg simulando máquina rotativa acoplada) para mitigação passiva de vibrações no ANSYS Workbench. O meio contínuo da alma é substituído por estruturas celulares periódicas de célula unitária cúbica (10 mm) com densidade graduada (0,1 a 0,9) sob restrição de 50% de fração de volume, buscando simultaneamente maximizar a primeira frequência natural de flexão vertical e minimizar a compliance estática. Em relação ao arranjo celular uniforme de mesma massa, a topologia multiescala otimizada formou diagonais tracionadas/comprimidas que reduziram a compliance estática em 57,24% (de 9,135×10⁻³ mJ para 3,907×10⁻³ mJ), elevaram a frequência natural fundamental em 15,61% (de 584,77 Hz para 676,03 Hz) e atenuaram em 32,72% a amplitude de deslocamento no pico de ressonância da Função de Resposta em Frequência (FRF).
    imagem_capa: "imagens/artigo10_mecsol2026_vigai_lattice_fig4_comparacao_uniforme_vs_otimizada.png"
    galeria_imagens:
      - arquivo: "imagens/artigo10_mecsol2026_vigai_lattice_fig1_workflow_ansys_workbench.png"
        legenda: "Figura 1 — Fluxos de trabalho no ANSYS Workbench acoplando análise modal, estrutural estática, otimização de estrutura lattice e validação harmônica."
      - arquivo: "imagens/artigo10_mecsol2026_vigai_lattice_fig2_condicoes_contorno_massa_concentrada.png"
        legenda: "Figura 2 — Condições de contorno do modelo de elementos finitos da viga I biapoiada com massa concentrada no centro da mesa superior."
      - arquivo: "imagens/artigo10_mecsol2026_vigai_lattice_fig3_celula_unitaria_cubica_alma.png"
        legenda: "Figura 3 — Topologia da célula unitária cúbica periódica (10 mm) empregada para preenchimento do domínio da alma preservando as mesas sólidas."
      - arquivo: "imagens/artigo10_mecsol2026_vigai_lattice_fig4_comparacao_uniforme_vs_otimizada.png"
        legenda: "Figura 4 — Comparação entre o arranjo celular uniforme (superior) e a estrutura lattice funcionalmente graduada otimizada (inferior) com formação de bielas diagonais."
      - arquivo: "imagens/artigo10_mecsol2026_vigai_lattice_fig5_comparacao_frf_mitigacao_vibracao.png"
        legenda: "Figura 5 — Funções de Resposta em Frequência (FRFs) demonstrando o deslocamento da ressonância de 585 Hz para 676 Hz (+15,61%) e redução de 32,72% na amplitude de vibração."

  - id: "medani2026mecsol"
    ano: 2026
    tipo: "congresso"
    linha_pesquisa: "otimizacao-topologica"
    titulo: "Reliability-Based Topology Optimization of High-Performance Supports: Comparative Analysis of Metallic and Anisotropic Composite Materials"
    autores: ["Lenise Amorim Medani", "Rafael Marin Ferro"]
    veiculo: "Proceedings of the 10th International Symposium on Solid Mechanics (MECSOL 2026), São José dos Campos – SP (Artigo MEC26-0143)"
    palavras_chave: ["Reliability-Based Topology Optimization (RBTO)", "Ansys optiSLang", "Metamodel of Optimal Prognosis (MOP)", "Structural Support", "Composite Materials"]
    resumo: >
      Estrutura automatizada de Otimização Topológica Baseada em Confiabilidade (RBTO) acoplando o solver Ansys MAPDL ao ambiente estocástico optiSLang via Metamodelo de Prognóstico Ótimo (MOP, CoP > 91%) e Performance Measure Approach (PMA, índice de confiabilidade alvo β = 3,0). Compara ligas metálicas isotrópicas (ASTM A36 e AISI 4340) com compósitos anisotrópicos reforçados por fibras (CFRP e GFRP), alcançando redução de massa de até 80,0% com CFRP e demonstrando o espessamento adaptativo de membros estruturais para absorver incertezas de orientação de fibras e cargas multidirecionais.
    imagem_capa: "imagens/artigo3_mecsol2026_rbto_fig4_densidade_topologica_aco_vs_compositos.png"
    galeria_imagens:
      - arquivo: "imagens/artigo3_mecsol2026_rbto_fig1_dominio_cantilever_3d.jpg"
        legenda: "Figura 1 — Domínio de projeto 3D (10 x 20 x 100 mm) engastado e submetido a força de tração axial com incertezas."
      - arquivo: "imagens/artigo3_mecsol2026_rbto_fig2_superficie_resposta_mop_optislang.jpg"
        legenda: "Figura 2 — Validação estocástica no Ansys optiSLang: (a) superfície de resposta 3D MOP (CoP = 100%), (b) amostragem LHS e (c) histograma gaussiano de deslocamento."
      - arquivo: "imagens/artigo3_mecsol2026_rbto_fig3_deformacao_aco_vs_compositos.png"
        legenda: "Figura 3 — Distribuição de deformação total nos suportes otimizados em aço ASTM A36, aço AISI 4340, compósito CFRP e compósito GFRP."
      - arquivo: "imagens/artigo3_mecsol2026_rbto_fig4_densidade_topologica_aco_vs_compositos.png"
        legenda: "Figura 4 — Comparação da distribuição final de densidade topológica sob restrições probabilísticas RBTO (β = 3,0)."

  - id: "conci2026conem"
    ano: 2026
    tipo: "congresso"
    linha_pesquisa: "mef-integridade-materiais"
    titulo: "Efeitos de Rotas Alternativas de Tratamentos Térmicos no Desempenho Tribológico do Aço Ferramenta AISI D2"
    autores: ["Maycoln Depianti Conci", "Arthur Barbosa Bezerra", "Rafael Marin Ferro", "Letícia Fanchiotti da Silva", "Adonias Ribeiro Franco Jr", "Júlio Cesar Araujo Toqueiro", "Paula Fernanda da Silva Farina"]
    veiculo: "Proceedings of the XIII Congresso Nacional de Engenharia Mecânica (CONEM 2026), São Luís – MA (Artigo CONEM2026-1257)"
    palavras_chave: ["Aço Ferramenta AISI D2", "Revenimento Rápido", "Parâmetro de Hollomon-Jaffe", "Desgaste Microabrasivo"]
    resumo: >
      Avalia o efeito de ciclos de duplo revenimento de curta duração (10 s e 60 s em banho de sal entre 500 °C e 750 °C) comparados ao revenimento convencional (2 h) sobre a dureza Vickers, evolução microestrutural (MEV-FEG) e resistência ao desgaste microabrasivo por esfera livre (equação de Archard) do aço ferramenta AISI D2. Demonstra que revenimentos rápidos entre 500 °C e 600 °C atingem o pico de endurecimento secundário (até 779 HV) e proporcionam resistência ao desgaste equivalente ou superior ao tratamento convencional, validando a previsibilidade pelo parâmetro de Hollomon-Jaffe.
    imagem_capa: "imagens/artigo8_conem2026_tribologia_fig3_mosaico_mev_tempos_curtos.jpg"
    galeria_imagens:
      - arquivo: "imagens/artigo8_conem2026_tribologia_fig1_microestrutura_st_aust1040.jpg"
        legenda: "Figura 1 — Microestruturas do aço AISI D2 (a) recozido (ST, 282 HV) e (b) temperado a 1040 °C (AUST-1040, 829 HV)."
      - arquivo: "imagens/artigo8_conem2026_tribologia_fig2_microestrutura_duplo_revenido.jpg"
        legenda: "Figura 2 — Microestrutura após duplo revenimento de 2 h a (a) 500 °C (704 HV) e (b) 700 °C."
      - arquivo: "imagens/artigo8_conem2026_tribologia_fig3_mosaico_mev_tempos_curtos.jpg"
        legenda: "Figura 3 — Mosaico MEV-FEG das microestruturas de duplo revenido em tempos curtos (10 s e 1 min) a 500 °C, 600 °C e 700 °C."
      - arquivo: "imagens/artigo8_conem2026_tribologia_fig4_dureza_amostras.jpg"
        legenda: "Figura 4 — Perfil de dureza Vickers (HV) das condições de tratamento térmico estudadas."
      - arquivo: "imagens/artigo8_conem2026_tribologia_fig5_coeficiente_desgaste.png"
        legenda: "Figura 5 — Coeficiente específico de desgaste microabrasivo (m²/N) para cada rota de revenimento."
      - arquivo: "imagens/artigo8_conem2026_tribologia_fig6_desgaste_vs_dureza.png"
        legenda: "Figura 6 — Correlação inversa entre o coeficiente específico de desgaste (κ) e a dureza Vickers."
      - arquivo: "imagens/artigo8_conem2026_tribologia_fig7_volume_desgastado_vs_dureza.png"
        legenda: "Figura 7 — Volume desgastado (mm³) versus dureza para diferentes temperaturas e tempos de revenimento."

  - id: "ferro2026conem_ia"
    ano: 2026
    tipo: "congresso"
    linha_pesquisa: "ia-cad-cae-realidade-virtual"
    titulo: "Metodologia para Geração Automática de Componentes Mecânicos 3D: Uma Abordagem Integrando IA e Ferramentas Open-Source"
    autores: ["Rafael Marin Ferro", "Letícia Fanchiotti da Silva"]
    veiculo: "Proceedings of the XIII Congresso Nacional de Engenharia Mecânica (CONEM 2026)"
    resumo: >
      Proposta de fluxo automatizado para geração de modelos mecânicos paramétricos 3D a partir de especificações em linguagem natural utilizando modelos de Inteligência Artificial Generativa (LLMs) integrados a ferramentas open-source de CAD e malha (FreeCAD e Gmsh).

  # ==================== CONGRESSOS (2025) ====================
  - id: "bastos2025cilamce"
    ano: 2025
    tipo: "congresso"
    linha_pesquisa: "manufatura-aditiva-metamateriais"
    titulo: "Development and validation of optimized multiscale structures in 3d-printed polymers: an integrated simulation and experimental approach"
    autores: ["Jailson Moraes Bastos Junior", "Júlia Lopes da Costa Abreu", "Rodolfo Giacomim Mendes de Andrade", "Rafael Marin Ferro"]
    veiculo: "Proceedings of the XLVI Ibero-Latin-American Congress on Computational Methods in Engineering (CILAMCE 2025), Vitória – ES"
    palavras_chave: ["Topology Optimization", "Additive Manufacturing", "Lattice Structures", "Fused Deposition Modeling", "Polylactic Acid", "Finite Element Analysis"]
    resumo: >
      Fluxo integrado numérico-experimental combinando otimização topológica SIMP, estruturas lattice multiescala com célula unitária tipo Diamante (Octet 1, densidade graduada de 30% a 90%), simulação estática não linear (Large Deflection e plasticidade multilinear no Ansys 2025 R1) e fabricação por impressão 3D FDM em PLA. A validação experimental em flexão de três pontos (ASTM D790) demonstrou redução de 30% de massa, erro inferior a 10% no regime elástico (até 11 mm de deflexão) e caracterização da transição dúctil-frágil induzida pela concentração de tensões nas hastes do lattice.
    imagem_capa: "imagens/artigo4_cilamce2025_fig5b_deslocamento_total_lattice.jpg"
    galeria_imagens:
      - arquivo: "imagens/artigo4_cilamce2025_fig1_condicoes_contorno_ansys.jpg"
        legenda: "Figura 1 — Condições de contorno do ensaio de flexão em três pontos modeladas no Ansys 2025 R1."
      - arquivo: "imagens/artigo4_cilamce2025_fig2_viga_otimizada_lattice_diamante.jpg"
        legenda: "Figura 2 — Viga otimizada multiescala com estrutura lattice tipo Diamante (redução de 30% de massa)."
      - arquivo: "imagens/artigo4_cilamce2025_fig3b_fatiamento_prusaslicer_lattice.png"
        legenda: "Figura 3b — Visualização do fatiamento para impressão 3D FDM no PrusaSlicer 2.9.2."
      - arquivo: "imagens/artigo4_cilamce2025_fig4b_ensaio_flexao_viga_otimizada_lattice.jpg"
        legenda: "Figura 4b — Ensaio experimental de flexão em três pontos (ASTM D790) da viga otimizada em máquina universal EMIC."
      - arquivo: "imagens/artigo4_cilamce2025_fig5b_deslocamento_total_lattice.jpg"
        legenda: "Figura 5b — Campo de deslocamento total simulado na viga otimizada com estrutura lattice."
      - arquivo: "imagens/artigo4_cilamce2025_fig6_curva_forca_deslocamento.png"
        legenda: "Figura 6 — Curvas Força vs. Deslocamento experimentais e numéricas para as vigas sólida e otimizada."
      - arquivo: "imagens/artigo4_cilamce2025_fig7b_tensao_von_mises_lattice.jpg"
        legenda: "Figura 7b — Distribuição de tensões equivalentes de von Mises (MPa) obtida na simulação não linear."
      - arquivo: "imagens/artigo4_cilamce2025_fig8_curva_tensao_deformacao.png"
        legenda: "Figura 8 — Curvas Tensão de von Mises vs. Deformação comparando os modelos não otimizado e otimizado."

  - id: "ucelli2025cobem"
    ano: 2025
    tipo: "congresso"
    linha_pesquisa: "otimizacao-topologica"
    titulo: "Topology Optimization of a Mounting Device for Suspension"
    autores: ["Marcos Guilherme Ucelli Araújo", "Rafael Marin Ferro"]
    veiculo: "Proceedings of the 28th ABCM International Congress of Mechanical Engineering (COBEM 2025), Curitiba – PR (Artigo COB-2025-0757)"
    palavras_chave: ["Topology Optimization", "Sustainability", "Structural Efficiency", "Finite Element Analysis", "SIMP"]
    resumo: >
      Aplica a otimização topológica pelo método SIMP (Autodesk Inventor Nastran) a um dispositivo de fixação de suspensão veicular em duas configurações geométricas (dois braços e três braços), impondo restrição de fração volumétrica de 50% e preservação de regiões de conexão parafusadas. O modelo de dois braços teve massa reduzida de 52,70 g para 26,35 g, enquanto a configuração de três braços (reduzida de 73,35 g para 36,68 g) proporcionou redistribuição mais eficiente dos caminhos de carga e maior rigidez global.
    imagem_capa: "imagens/artigo5_cobem2025_suspensao_fig7_painel_completo_3_bracos.png"
    galeria_imagens:
      - arquivo: "imagens/artigo5_cobem2025_suspensao_fig1a_modelo_2_bracos.png"
        legenda: "Figura 1a — Geometria inicial e cotas do modelo de suporte de suspensão com dois braços."
      - arquivo: "imagens/artigo5_cobem2025_suspensao_fig1b_modelo_3_bracos.png"
        legenda: "Figura 1b — Geometria inicial e cotas do modelo de suporte de suspensão com três braços."
      - arquivo: "imagens/artigo5_cobem2025_suspensao_fig3b_condicoes_contorno_3_bracos.png"
        legenda: "Figura 3b — Condições de contorno: regiões fixas (F), aplicação de carga (L) e zonas não otimizáveis (N)."
      - arquivo: "imagens/artigo5_cobem2025_suspensao_fig6_painel_completo_2_bracos.png"
        legenda: "Figura 6 — Campo de densidade SIMP e geometria final otimizada do suporte de dois braços (-50% de massa)."
      - arquivo: "imagens/artigo5_cobem2025_suspensao_fig7_painel_completo_3_bracos.png"
        legenda: "Figura 7 — Campo de densidade SIMP e geometria final otimizada do suporte de três braços (-50% de massa)."
      - arquivo: "imagens/artigo5_cobem2025_suspensao_fig9_convergencia_3_bracos.png"
        legenda: "Figura 9 — Histórico de convergência da compliance e fração de volume ao longo das iterações."

  - id: "fanchiotti2025cobem"
    ano: 2025
    tipo: "congresso"
    linha_pesquisa: "ia-cad-cae-realidade-virtual"
    titulo: "Adoption of Digital Technologies in Mechanical Project Management: A Case Study in a Brazilian Metalworking Company"
    autores: ["Letícia Fanchiotti da Silva", "Rafael Marin Ferro"]
    veiculo: "Proceedings of the 28th ABCM International Congress of Mechanical Engineering (COBEM 2025), Curitiba – PR (Artigo COB-2025-1826)"
    palavras_chave: ["Mechanical Project Management", "Innovation", "Digital Transformation", "CAD", "CAE", "CAM", "PLM"]
    resumo: >
      Estudo de caso aplicado em empresa do setor metalmecânico do Sudeste brasileiro estruturado via Design Thinking e metodologia 5W2H para transição de processos tradicionais (AutoCAD 2D e planilhas isoladas) para um modelo de gestão digital integrando modelagem paramétrica 3D (Autodesk Inventor), simulação CAE, automação assistida por Inteligência Artificial e controle de versão em nuvem, projetando redução de até 33% no lead time de desenvolvimento, 30% no tempo de detalhamento e 40% em erros de documentação.
    imagem_capa: "imagens/artigo6_cobem2025_gestao_fig1_fluxograma_tradicional_vs_digital.png"
    galeria_imagens:
      - arquivo: "imagens/artigo6_cobem2025_gestao_fig1_fluxograma_tradicional_vs_digital.png"
        legenda: "Figura 1 — Fluxograma comparativo entre o método tradicional de projeto mecânico e o modelo avançado digital (CAD 3D paramétrico, CAE automatizado, IA e nuvem)."

  - id: "conci2025cobem"
    ano: 2025
    tipo: "congresso"
    linha_pesquisa: "mef-integridade-materiais"
    titulo: "Prediction of the Microstructural Development of AISI D2 Tool Steel During Tempering with Artificial Intelligence Support"
    autores: ["Maycoln Depianti Conci", "Rafael Marin Ferro", "Júlio Cesar Araujo Toqueiro", "Paula Fernanda da Silva Farina"]
    veiculo: "Proceedings of the 28th ABCM International Congress of Mechanical Engineering (COBEM 2025), Curitiba – PR (Artigo COB-2025-0090)"
    palavras_chave: ["AISI D2 Tool Steel", "Short Tempering", "Hollomon-Jaffe Parameter", "Avrami Equation", "Artificial Intelligence"]
    resumo: >
      Investiga a evolução microestrutural do aço ferramenta AISI D2 submetido a têmpera a 1040 °C e duplo revenimento convencional (2 h) e ultrarrápido (10 s e 1 min) entre 500 °C e 750 °C via dilatometria, difração de raios X (DRX), MEV-FEG e microdureza Vickers. Implementa uma abordagem computacional em Python assistida por IA para simular bidimensionalmente a cinética de nucleação, crescimento difusional (equação de Johnson-Mehl-Avrami-Kolmogorov) e dissolução parcial de bordas de carbonetos eutéticos e secundários durante o revenimento.
    imagem_capa: "imagens/artigo7_cobem2025_aisid2_fig7b_simulacao_python_avrami_evolucao.png"
    galeria_imagens:
      - arquivo: "imagens/artigo7_cobem2025_aisid2_fig1_microestrutura_recozido_temperado.jpg"
        legenda: "Figura 1 — Microestruturas do aço AISI D2 (a) recozido (matriz ferrítica) e (b) temperado (matriz martensítica com carbonetos eutéticos e secundários)."
      - arquivo: "imagens/artigo7_cobem2025_aisid2_fig2_curva_dilatometrica.png"
        legenda: "Figura 2 — Curva dilatométrica e derivada identificando as temperaturas críticas Ac1 (830 °C), Ac3 (905 °C) e Ms (230 °C)."
      - arquivo: "imagens/artigo7_cobem2025_aisid2_fig5_mev_feg_carbonetos_700C.jpg"
        legenda: "Figura 5 — Detalhes em MEV-FEG (50.000x e 100.000x) da dissolução parcial de bordas de carbonetos a 700 °C por 1 min (ST700-1min)."
      - arquivo: "imagens/artigo7_cobem2025_aisid2_fig6_difratogramas_drx.jpg"
        legenda: "Figura 6 — Difratogramas de raios X (DRX) evidenciando a evolução da austenita retida e ferritização da matriz no super-revenimento."
      - arquivo: "imagens/artigo7_cobem2025_aisid2_fig7a_simulacao_python_avrami_inicial.png"
        legenda: "Figura 7a — Estágio inicial da simulação computacional em Python (equação de Avrami) da precipitação de carbonetos."
      - arquivo: "imagens/artigo7_cobem2025_aisid2_fig7b_simulacao_python_avrami_evolucao.png"
        legenda: "Figura 7b — Evolução simulada da nucleação de carbonetos secundários finos e dissolução parcial dos carbonetos preexistentes."

  - id: "lemos2025enmc"
    ano: 2025
    tipo: "congresso"
    linha_pesquisa: "mef-integridade-materiais"
    titulo: "Influência da armadura de aço na transferência de calor em vigas de concreto armado em situação de incêndio: uma abordagem via MEF"
    autores: ["B. R. Lemos", "Rodolfo Giacomim Mendes de Andrade", "Rafael Marin Ferro"]
    veiculo: "Proceedings of the XXVIII Encontro Nacional de Modelagem Computacional (ENMC 2025), Montes Claros – MG"

  - id: "dehetemany2025cilamce_alg"
    ano: 2025
    tipo: "congresso"
    linha_pesquisa: "mef-integridade-materiais"
    titulo: "Proposed Algorithm for Detecting Displacement of Points of Interest in SAE1020 Steel Element Under Tension"
    autores: ["Gabriel Delboni Dehete-Many", "E. M. Nascimento", "Rafael Marin Ferro", "Rodolfo Giacomim Mendes de Andrade"]
    veiculo: "Proceedings of the XLVI Ibero-Latin-American Congress on Computational Methods in Engineering (CILAMCE 2025), Vitória – ES"

  - id: "dehetemany2025cilamce_hier"
    ano: 2025
    tipo: "congresso"
    linha_pesquisa: "mef-integridade-materiais"
    titulo: "Hierarquia de Modelos Numéricos para Ensaio de Elemento de Aço SAE 1020 Submetido à Tração"
    autores: ["Gabriel Delboni Dehete-Many", "G. E. Sousa", "C. Patrocinio Junior", "Rafael Marin Ferro", "Rodolfo Giacomim Mendes de Andrade"]
    veiculo: "Proceedings of the XLVI Ibero-Latin-American Congress on Computational Methods in Engineering (CILAMCE 2025), Vitória – ES"

  # ==================== CONGRESSOS (2024, 2022 e 2014) ====================
  - id: "ferro2024mecsol"
    ano: 2024
    tipo: "congresso"
    linha_pesquisa: "otimizacao-topologica"
    titulo: "Minimization of Structural Dynamic Compliance in 3D Multicomponent Systems: A Topological Optimization Approach"
    autores: ["Rafael Marin Ferro", "Renato Pavanello"]
    veiculo: "Proceedings of the 9th International Symposium on Solid Mechanics (MECSOL 2024), Florianópolis – SC"
    doi: "https://doi.org/10.26678/ABCM.MECSOL2024.MSL24-0035"
    resumo: >
      Apresenta a formulação variacional elastodinâmica no domínio da frequência e a implementação open-source (Gmsh, Meshio, FEniCS, Dolfin-Adjoint, Ipopt e ParaView) para minimização de compliance dinâmica em uma viga em balanço multicomponente 3D conectada por pinos (18.771 elementos tetraédricos), comparando excitações abaixo (25,5 Hz) e acima (35,5 Hz) da primeira frequência natural de flexão no plano da carga (30,56 Hz).
    imagem_capa: "imagens/artigo2_mecsol2024_fig6_topologia_otimizada_3d_alta_res.png"
    galeria_imagens:
      - arquivo: "imagens/artigo2_mecsol2024_fig1_estrutura_multicomponente.png"
        legenda: "Figura 1 — Exemplo conceitual de estrutura multicomponente submetida a carregamento dinâmico."
      - arquivo: "imagens/artigo2_mecsol2024_fig2_geometria_viga_pinos.png"
        legenda: "Figura 2 — Geometria e condições de contorno da viga em balanço multicomponente com fixação por pinos (2 domínios)."
      - arquivo: "imagens/artigo2_mecsol2024_fig3_modos_vibracao.png"
        legenda: "Figura 3 — Modos de vibração obtidos no FEniCS e validados contra o Ansys (desvio < 10%)."
      - arquivo: "imagens/artigo2_mecsol2024_fig5_espectro_otimizado.png"
        legenda: "Figura 5 — Deslocamento da frequência de ressonância para 116 Hz (otimizada em 25,5 Hz) e 122 Hz (otimizada em 35,5 Hz)."
      - arquivo: "imagens/artigo2_mecsol2024_fig6_topologia_otimizada_3d_alta_res.png"
        legenda: "Figura 6 — Resultados 3D e vistas laterais da otimização topológica sob carga estática, 25,5 Hz e 35,5 Hz."

  - id: "ferro2022mecsol"
    ano: 2022
    tipo: "congresso"
    linha_pesquisa: "otimizacao-topologica"
    titulo: "Structural Topology Optimization in 3D Multi-Component Elements Using FEniCS"
    autores: ["Rafael Marin Ferro", "Renato Pavanello"]
    veiculo: "Proceedings of the 8th International Symposium on Solid Mechanics (MECSOL 2022), Campinas – SP"

  - id: "ferro2014simmec"
    ano: 2014
    tipo: "congresso"
    linha_pesquisa: "dinamica-estrutural-estruturas-metalicas"
    titulo: "Estado da Arte: Análise Dinâmica de Estruturas de Aço Suportes de Máquinas Rotativas"
    autores: ["Rafael Marin Ferro", "Walnório Graça Ferreira", "Adenilcia Fernanda Grobério Calenzani"]
    veiculo: "Anais do XI Simpósio de Mecânica Computacional (SIMMEC) / II Encontro Mineiro de Modelagem Computacional (EMMCOMP 2014), Juiz de Fora – MG"

  - id: "ferro2014construmetal"
    ano: 2014
    tipo: "congresso"
    linha_pesquisa: "dinamica-estrutural-estruturas-metalicas"
    titulo: "Análise Dinâmica de Estruturas Metálicas Suportes de Máquinas Rotativas"
    autores: ["Rafael Marin Ferro", "Walnório Graça Ferreira", "Adenilcia Fernanda Grobério Calenzani"]
    veiculo: "Anais do VI Congresso Latino-Americano da Construção Metálica (CONSTRUMETAL 2014), São Paulo – SP"
```

---

## 5. Seção de Códigos Abertos / Conteúdo Compartilhado (`data/codigos_abertos.yaml`)

Seguindo a proposta de incluir uma área de códigos abertos inspirada no [LTM/UNICAMP](https://www.ltm.fem.unicamp.br) e no grupo TopOpt da DTU, esta seção já nasce populada com os softwares desenvolvidos pelo grupo:

```yaml
# data/codigos_abertos.yaml
codigos_abertos:
  - id: "tof3d-gpu"
    nome: "TOF3D — 3D GPU Topology Optimization in Python/Taichi"
    ano: 2026
    licenca: "MIT License"
    linguagem: "Python / Taichi / NumPy / SciPy"
    autores: ["Rafael Marin Ferro", "Equipe LabSC"]
    doi_zenodo: "https://doi.org/10.5281/zenodo.24050327"
    preprint_arxiv: "https://arxiv.org/html/2611.12027v1"
    descricao: >
      Código aberto em Python (~2.000 linhas em 6 módulos) para otimização topológica 3D baseada em densidade em precisão simples executada em uma única GPU de consumo. Implementa operador de elementos finitos livre de matriz em kernels Taichi, pré-condicionador Multigrid Conjugado Gradiente (MGCG), filtro de densidade via FFT, otimizador Method of Moving Asymptotes (MMA) em GPU e 4 problemas clássicos: minimização de compliance, restrição de tensão P-norm, mecanismos complacentes e preenchimento poroso (porous infill), validados contra o Ansys MAPDL.

  - id: "fenics-multicomponent-topopt"
    nome: "Open-Source 3D Multi-Component Static & Dynamic Topology Optimization Framework"
    ano: "2023–2026"
    licenca: "Open-Source (CC BY 4.0)"
    linguagem: "Python (Gmsh + Meshio + FEniCS + Dolfin-Adjoint + Ipopt + ParaView)"
    autores: ["Rafael Marin Ferro", "Renato Pavanello"]
    artigos_base:
      - "https://doi.org/10.32604/cmes.2023.026043"
      - "https://doi.org/10.1590/1679-78257576"
      - "https://doi.org/10.1590/1679-7825/e8637"
    descricao: >
      Metodologia e rotinas em Python utilizando exclusivamente pacotes livres para geração de malhas 3D multicomponentes com subdomínios congelados de conexão (Gmsh/Meshio), solução elástica estática e elastodinâmica no domínio da frequência (FEniCS), diferenciação automática adjunta (Dolfin-Adjoint) e programação não linear de grande porte (Ipopt).

  - id: "fe2-process-zone-condensation"
    nome: "Process-Zone Condensation Reduced Cell Model for FE² Analysis of Composites"
    ano: 2026
    licenca: "Open-Source"
    linguagem: "Python / FE²"
    autores: ["Leonilson Toffoli Pedrini", "Rafael Marin Ferro"]
    descricao: >
      Código e conjunto de dados abertos para análise multiescala FE² de compósitos com descolamento fibra-matriz e plasticidade da matriz via condensação exata na discretização da zona de processo.
```

---

## 6. Projetos Vigentes, Notícias Iniciais e Oportunidades (`data/projetos_e_noticias.yaml`)

Para garantir que o site já estreie com a seção de **Notícias**, **Projetos de Pesquisa** e **Oportunidades** preenchida:

```yaml
# data/projetos_e_noticias.yaml
projetos_atuais:
  - titulo: "Laboratório Integrado de Simulação Computacional e Realidade Virtual Aplicado à Modelagem e Otimização de Sistemas Mecânicos com Inteligência Artificial"
    periodo: "2025 – Atual"
    financiador: "CNPq (Chamada Universal 44/2024)"
    coordenador: "Prof. Dr. Rafael Marin Ferro"
    integrantes: ["Prof. Dr. Ivanor Martins da Silva", "Prof. Dr. Josimar Antônio Cusini Grippa", "Renan Campagnaro Soprani"]
    resumo: >
      Implantação de infraestrutura integrada de simulação computacional (MEF/Otimização Topológica), modelagem paramétrica automatizada conduzida por Inteligência Artificial e visualização imersiva em Realidade Virtual (VR) aplicada ao ensino e à pesquisa em Engenharia Mecânica no IFES Campus Aracruz.

  - titulo: "NAMA-Vibra — Núcleo Avançado de Manufatura Aditiva Metálica e Análise de Vibração"
    periodo: "2025 – Atual"
    financiador: "FAPES / SECTI-ES / MCI / IFES"
    coordenador: "Prof. Dr. Rafael Marin Ferro"
    resumo: >
      Desenvolvimento de soluções em manufatura aditiva metálica, projeto generativo via otimização topológica 3D e análise experimental e numérica de vibrações para demandas industriais do Espírito Santo.

  - titulo: "Otimização Topológica Multidisciplinar de Estruturas e Materiais"
    periodo: "2025 – Atual"
    financiador: "IFES / FAPES (Suporte técnico consultivo ESSS / Ansys)"
    coordenador: "Prof. Dr. Rafael Marin Ferro"
    integrantes: ["Marcos Guilherme Ucelli Araújo", "Lenise Amorim Medani"]
    resumo: >
      Investigações em metamateriais via otimização topológica multiescala para absorção de vibrações e otimização confiável (RBTO) de suportes estruturais comparando ligas metálicas e compósitos utilizando Ansys, PyAnsys, optiSLang e FEniCSx.

  - titulo: "Desenvolvimento de Metodologia para Geração Automática de Projetos Mecânicos Paramétricos em 3D com IA Generativa Integrada a Ferramentas CAD/CAE"
    periodo: "2025 – Atual"
    financiador: "IFES / FAPES"
    coordenador: "Prof. Dr. Rafael Marin Ferro"
    integrantes: ["Letícia Fanchiotti da Silva"]
    resumo: >
      Integração de modelos LLM com softwares open-source (FreeCAD via módulo MCP, Gmsh e FEniCSx) para geração automatizada de scripts de modelagem paramétrica 3D e validação estrutural por Elementos Finitos a partir de descrições em linguagem natural.

noticias_recentes:
  - data: "2026-11"
    titulo: "Lançamento do código aberto TOF3D para Otimização Topológica 3D em GPU (arXiv & Zenodo)"
    resumo: "O grupo disponibilizou o pacote open-source TOF3D em Python/Taichi para otimização topológica 3D em precisão simples em GPUs de consumo, com repositório aberto no Zenodo (DOI: 10.5281/zenodo.24050327) e preprint no arXiv (2611.12027)."

  - data: "2026-10"
    titulo: "Trabalhos do LabSC apresentados no 10º Simpósio Internacional de Mecânica dos Sólidos (MECSOL 2026)"
    resumo: "Pesquisadores do grupo apresentaram três trabalhos completos em São José dos Campos (SP): aceleração de otimização topológica 3D em 60x via 3D U-Net com Flow Matching (MSL-2026-0001), mitigação passiva de vibrações em vigas I com estruturas lattice cúbicas (MSL-2026-0138) e Otimização Topológica Baseada em Confiabilidade (RBTO) de compósitos e aços (MEC26-0143)."

  - data: "2026-08"
    titulo: "Participação no XIII Congresso Nacional de Engenharia Mecânica (CONEM 2026)"
    resumo: "O grupo apresentou pesquisas sobre geração automática de componentes 3D integrando IA e ferramentas open-source e sobre o desempenho tribológico do aço ferramenta AISI D2 submetido a rotas de revenimento rápido."

  - data: "2026-01"
    titulo: "Artigo publicado no periódico Latin American Journal of Solids and Structures (LAJSS)"
    resumo: "Publicado o artigo 'Minimization of structural dynamic compliance in 3d multi-component systems through topology optimization' (v. 23, e8637, 2026), em coautoria com o Prof. Dr. Renato Pavanello (LTM/UNICAMP)."

oportunidades:
  texto_chamada: "Temos oportunidades para Iniciação Científica (PIBIC/PIBITI/FAPES), Trabalho de Conclusão de Curso (TCC) em Engenharia Mecânica (IFES Campus Aracruz) e Mestrado/Doutorado junto ao PROPEMM (IFES Campus Vitória)!"
  areas_interesse:
    - "Otimização Topológica 3D Estática, Dinâmica e Baseada em Confiabilidade (RBTO)"
    - "Manufatura Aditiva Polimérica e Metálica, Estruturas Lattice e Metamateriais"
    - "Inteligência Artificial Generativa, Deep Learning (3D U-Net / Flow Matching) e Realidade Virtual (VR)"
    - "Simulação Computacional pelo Método dos Elementos Finitos (Ansys, PyAnsys, FEniCSx) e Elementos Discretos (DEM)"
  contato_inscricao: "Interessados devem enviar currículo Lattes e histórico escolar para rafael.ferro@ifes.edu.br."
```

---

## 7. Mapa Completo das 81 Imagens Extraídas no Pacote (`Pacote_Site_LabSC_IFES_Aracruz.zip`)

| Origem (Arquivo PDF) | Prefixo na pasta `imagens/` | Quantidade | Principais Figuras Incluídas para o Site |
| :--- | :--- | :---: | :--- |
| [Currículo Lattes](http://lattes.cnpq.br/1421321717323203) | `perfil_rafael_marin_ferro.jpg` | 1 | Foto 3x4 oficial do currículo Lattes do coordenador Prof. Dr. Rafael Marin Ferro. |
| [LAJSS 2026 (`final_lajss8637_EN.pdf`)](https://doi.org/10.1590/1679-7825/e8637) | `artigo1_lajss2026_*` | 19 | *Graphical Abstract*, geometrias 3D das vigas, acoplamento de nós da malha multicomponente, modos de vibração (FEniCS vs. Ansys), rotina numérica, espectros de compliance dinâmica e topologias 3D otimizadas. |
| [MECSOL 2024 (`MSL-2024-0035.pdf`)](https://doi.org/10.26678/ABCM.MECSOL2024.MSL24-0035) | `artigo2_mecsol2024_*` | 7 | Estrutura multicomponente, geometria da viga com pinos, modos de vibração, espectros de frequência, topologia 3D otimizada em alta resolução (1386×750 px) e convergência. |
| MECSOL 2026 (`MEC26-0143_compressed.pdf`) | `artigo3_mecsol2026_rbto_*` | 4 | Domínio cantilever 3D sob tração axial, superfície de resposta MOP 3D + Anthill LHS + histograma no Ansys optiSLang, campos de deformação e densidades topológicas RBTO (ASTM A36, AISI 4340, CFRP e GFRP). |
| CILAMCE 2025 (`Artigo[206]...pdf`) | `artigo4_cilamce2025_*` | 12 | Condições de contorno no Ansys, viga otimizada com lattice Diamante, fatiamento no PrusaSlicer, fotos do ensaio de flexão na EMIC, deslocamentos, tensões de von Mises e gráficos vetoriais renderizados em 300 DPI (Força vs. Deslocamento e Tensão vs. Deformação). |
| COBEM 2025 (`51845-marcos.pdf`) | `artigo5_cobem2025_suspensao_*` | 14 | Desenhos técnicos dos modelos de suspensão de 2 e 3 braços, referência automotiva, condições de contorno, fluxograma, painéis compostos e individuais de densidade SIMP e geometria otimizada e curvas de convergência. |
| COBEM 2025 (`51989-leticia.pdf`) | `artigo6_cobem2025_gestao_*` | 1 | Fluxograma comparativo completo entre Métodos Tradicionais e Métodos Avançados Digitais (CAD 3D, CAE, IA e nuvem). |
| COBEM 2025 (`53266-Maycoln.pdf`) | `artigo7_cobem2025_aisid2_*` | 8 | Microestruturas do aço AISI D2, curvas de dilatometria (Ac1, Ac3, Ms), dureza Vickers, MEV-FEG de alta magnificação (50.000x e 100.000x), difratogramas DRX e quadros da simulação em Python/IA da cinética de Avrami. |
| CONEM 2026 (`CONEM 2026 - Final Paper.pdf`) | `artigo8_conem2026_tribologia_*` | 7 | Microestruturas recozida, temperada e duplamente revenida, mosaico MEV-FEG de revenimentos rápidos (10 s e 1 min), gráficos de dureza, coeficiente específico de desgaste microabrasivo e correlações desgaste vs. dureza. |
| MECSOL 2026 (`MSL-2026-0001.pdf`) | `artigo9_mecsol2026_deeplearning_*` | 3 | Arquitetura da rede 3D Conditional U-Net treinada por Flow Matching (1448×1086 px) e comparações 3D PyTopo3D GPU vs. Surrogate para baixas ($V^*=0,10\text{–}0,18$) e altas ($V^*=0,20\text{–}0,30$) frações de volume. |
| MECSOL 2026 (`MSL-2026-0138.pdf`) | `artigo10_mecsol2026_vigai_lattice_*` | 5 | Workflows no ANSYS Workbench, condições de contorno com massa concentrada, célula unitária cúbica na alma da viga I, comparação topológica uniforme vs. otimizada com bielas diagonais e curvas de resposta em frequência (FRFs, 2132×1333 px). |
