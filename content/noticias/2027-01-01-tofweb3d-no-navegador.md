---
title: "TOFWeb3D leva a otimização topológica 3D para o navegador"
date: 2027-01-01
autor: "Equipe LabSC"
resumo: "O aplicativo aberto do LabSC otimiza uma peça 3D dentro de uma página da internet, sem instalação. O preprint está no arXiv."
tags: [publicacao, projeto]
imagem: /img/tofweb3d.webp
imagem_alt: "Ponte otimizada no TOFWeb3D: o tabuleiro apoiado em dois arcos inclinados."
---
O LabSC abriu ao público o **TOFWeb3D**, um aplicativo de **otimização topológica 3D** que funciona dentro do navegador. Otimização topológica é a técnica que decide onde colocar material dentro de uma peça para que ela fique mais leve sem perder muita rigidez.

A pessoa abre um arquivo STL, marca onde a peça fica presa e onde a força empurra, e baixa a peça otimizada. Não é preciso instalar nada: o cálculo roda na placa de vídeo do próprio computador, e a peça não sai dele.

Em 27 arquivos de teste, a compliance final (o quanto a peça cede sob a carga) ficou a até 0,007 % do cálculo em precisão dupla, com tempo mediano de 21 s num notebook com vídeo integrado. O aplicativo trata só da rigidez: escoamento, fadiga, flambagem e fabricação precisam de verificação à parte.

O código tem licença MIT e está no [GitHub](https://github.com/Leotoffoli/TOFWeb3D) e no [Zenodo](https://doi.org/10.5281/zenodo.25684376). O artigo que o descreve é um preprint no [arXiv](https://arxiv.org/abs/2612.47596) (2612.47596).

Autores: Leonilson Toffoli Pedrini, Rodolfo Giacomim Mendes de Andrade e Rafael Marin Ferro.

[Abrir o aplicativo](https://leotoffoli.github.io/TOFWeb3D/) · [Saiba mais](/tofweb3d/)
