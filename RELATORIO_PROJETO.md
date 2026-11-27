# SEVEN GESTÃO: SISTEMA WEB DE GERENCIAMENTO DE SERVIÇOS PARA PEQUENAS MARCENARIAS

**Projeto Integrador – Programação Web**  
**Curso:** Análise e Desenvolvimento de Sistemas  
**Instituição:** Universidade Santo Amaro – UNISA  
**Aluno(a):** [PREENCHER]  
**Polo:** [PREENCHER]  
**Ano:** 2026

> Documento-base para revisão e adequação às normas e orientações completas da instituição. Preencha os campos indicados e confirme as exigências de formatação com a professora.

## Resumo

Este projeto apresenta o desenvolvimento de um sistema web denominado Seven Gestão, destinado ao gerenciamento básico de clientes e ordens de serviço de pequenas marcenarias. A proposta surgiu da necessidade de organizar informações relacionadas aos clientes, aos serviços contratados e ao andamento dos trabalhos. O sistema foi desenvolvido utilizando Python com o framework FastAPI no backend, SQLite para armazenamento de dados e HTML, CSS e JavaScript na interface frontend. Entre as funcionalidades implementadas estão o cadastro, a edição, a consulta e a exclusão de clientes e serviços, além do acompanhamento do status das ordens de serviço e da apresentação de indicadores em um painel inicial. O projeto demonstra a integração entre interface web, lógica de aplicação e banco de dados relacional em uma solução de escopo reduzido.

**Palavras-chave:** Programação Web. Python. FastAPI. Banco de dados. Marcenaria.

## Abstract

This project presents the development of a web system called Seven Gestão, designed to support basic customer and work order management for small woodworking businesses. The proposal addresses the need to organize customer information, contracted services and work progress. The system was developed using Python and the FastAPI framework for the backend, SQLite for data storage, and HTML, CSS and JavaScript for the frontend interface. Its main features include creating, editing, viewing and deleting customer and service records, tracking work order status and displaying summary indicators on a dashboard. The project demonstrates the integration of a web interface, application logic and a relational database in a small-scale solution.

**Keywords:** Web Programming. Python. FastAPI. Database. Woodworking.

## 1. Introdução

Pequenas empresas precisam organizar informações de clientes, serviços solicitados, prazos e valores. Em uma marcenaria, esses dados podem estar distribuídos em anotações, planilhas ou conversas, o que dificulta a consulta e o acompanhamento dos trabalhos.

Nesse contexto, a programação web permite desenvolver sistemas acessíveis por meio de um navegador, integrando uma interface para o usuário, uma aplicação responsável pelas regras de funcionamento e um banco de dados para armazenar informações.

O presente projeto propõe o desenvolvimento do Seven Gestão, um sistema web simples para apoiar o controle de clientes e ordens de serviço de uma pequena marcenaria.

### 1.1 Problema de pesquisa

Como uma aplicação web de desenvolvimento simples pode auxiliar pequenas marcenarias na organização dos dados de clientes e no acompanhamento de ordens de serviço?

### 1.2 Justificativa

A escolha do tema está relacionada à realidade de pequenas marcenarias, nas quais o controle de clientes e trabalhos pode ser realizado de maneira manual. A centralização dessas informações em um sistema permite consultar registros com mais facilidade e acompanhar a situação dos serviços.

O projeto também é relevante para a formação acadêmica, pois possibilita aplicar conceitos de programação web, desenvolvimento de APIs, operações CRUD e banco de dados relacional.

## 2. Objetivos

### 2.1 Objetivo geral

Desenvolver uma aplicação web para auxiliar pequenas marcenarias no cadastro de clientes e no gerenciamento de ordens de serviço.

### 2.2 Objetivos específicos

- Estudar conceitos básicos de programação web e arquitetura cliente-servidor.
- Utilizar Python e FastAPI para implementar a lógica da aplicação.
- Criar uma interface com HTML, CSS e JavaScript.
- Utilizar SQLite para armazenar os dados.
- Implementar operações de cadastro, consulta, atualização e exclusão.
- Permitir o acompanhamento do status das ordens de serviço.
- Realizar testes básicos das funcionalidades implementadas.

## 3. Metodologia

O trabalho foi desenvolvido como um projeto aplicado, com pesquisa bibliográfica e desenvolvimento de um protótipo de software. Inicialmente, foi identificado um problema de organização de informações em pequenas marcenarias. Em seguida, foram definidos os requisitos principais e selecionadas tecnologias adequadas a uma aplicação de pequeno porte.

O desenvolvimento foi dividido em três partes: frontend, backend e banco de dados. O frontend foi construído com HTML, CSS e JavaScript. O backend foi implementado em Python utilizando FastAPI, responsável por disponibilizar rotas para as operações do sistema. O banco SQLite foi utilizado para persistir os registros de clientes e serviços.

Foram realizados testes manuais de cadastro, consulta, edição e exclusão, além da verificação da atualização dos indicadores apresentados no painel.

## 4. Desenvolvimento

### 4.1 Programação Web

A programação web envolve a criação de aplicações acessadas por navegadores. Em uma aplicação web, o frontend corresponde à parte visual e interativa utilizada pelo usuário, enquanto o backend executa regras de negócio e processa solicitações. O armazenamento persistente pode ser realizado por um banco de dados.

### 4.2 Linguagem Python

Python é uma linguagem de programação de alto nível, conhecida por sua sintaxe legível e por permitir o desenvolvimento de diferentes tipos de aplicações. Neste projeto, foi utilizada para implementar o backend e organizar as operações de acesso aos dados.

### 4.3 Framework FastAPI

FastAPI é um framework Python utilizado para construir aplicações e APIs web. No Seven Gestão, ele recebe as solicitações feitas pela interface, valida os dados enviados e executa operações relacionadas aos clientes e às ordens de serviço.

### 4.4 Banco de dados SQLite

SQLite é um sistema de banco de dados relacional que armazena os dados em um arquivo local. Foi escolhido pela simplicidade de configuração e por atender às necessidades de um protótipo acadêmico. O banco possui duas tabelas principais: clientes e servicos. Cada serviço está associado a um cliente por meio do campo cliente_id.

### 4.5 Interface frontend

A interface foi desenvolvida com HTML, CSS e JavaScript. O HTML organiza os elementos da página, o CSS define a apresentação visual e o JavaScript realiza a comunicação com as rotas da API, atualizando as informações exibidas sem a necessidade de recarregar toda a página.

### 4.6 Funcionalidades do sistema

O sistema possui três áreas principais:

- **Visão geral:** apresenta a quantidade de clientes, o total de serviços, os serviços em produção e os concluídos.
- **Clientes:** permite cadastrar, consultar, editar e excluir clientes. O sistema impede a exclusão de clientes que possuem serviços vinculados.
- **Ordens de serviço:** permite registrar o cliente, a descrição do trabalho, o valor, a data de entrega e o status. Também permite editar e excluir registros.

Os status disponíveis são: Orçamento, Aguardando aprovação, Em produção, Concluído e Entregue.

### 4.7 Estrutura técnica

A aplicação utiliza uma arquitetura simples. O navegador apresenta as páginas e executa o JavaScript. As solicitações são enviadas para a API desenvolvida em FastAPI, que processa os dados e consulta ou atualiza o banco SQLite.

Fluxo básico:

1. O usuário preenche um formulário na interface.
2. O JavaScript envia os dados para uma rota da API.
3. O FastAPI recebe e valida os dados.
4. A aplicação realiza a operação no SQLite.
5. A resposta retorna para o navegador e a interface é atualizada.

## 5. Resultados e Discussões

O resultado do desenvolvimento é um protótipo web que reúne o cadastro de clientes e o gerenciamento de ordens de serviço em uma única interface. O painel inicial permite visualizar indicadores básicos, enquanto as telas de cadastro possibilitam inserir, consultar, editar e excluir registros.

A solução atende ao escopo definido para o projeto e demonstra a integração entre frontend, backend e banco de dados. Por ser um protótipo acadêmico, ainda apresenta limitações: não possui autenticação de usuários, controle de permissões, emissão de documentos fiscais, gestão financeira completa ou acesso remoto publicado em servidor.

Os testes devem ser registrados após a execução do sistema. Recomenda-se incluir capturas de tela do painel, do cadastro de clientes, do cadastro de serviços e dos registros salvos, além de descrever os resultados observados.

## 6. Conclusão

O desenvolvimento do Seven Gestão permitiu aplicar conhecimentos de programação web na construção de uma solução voltada a uma necessidade de pequenas marcenarias. O projeto integrou Python, FastAPI, SQLite, HTML, CSS e JavaScript, demonstrando como essas tecnologias podem trabalhar em conjunto em uma aplicação web.

As funcionalidades implementadas permitem organizar dados de clientes e acompanhar ordens de serviço, contribuindo para centralizar informações importantes da rotina de uma marcenaria. Como trabalhos futuros, podem ser incluídos autenticação, controle de pagamentos, relatórios, impressão de ordens de serviço e publicação do sistema em um servidor.

## Referências

FASTAPI. **FastAPI**. Documentação oficial. Disponível em: https://fastapi.tiangolo.com/. Acesso em: [PREENCHER DATA].

PYTHON SOFTWARE FOUNDATION. **Python 3 Documentation**. Disponível em: https://docs.python.org/3/. Acesso em: [PREENCHER DATA].

SQLITE. **SQLite Documentation**. Disponível em: https://www.sqlite.org/docs.html. Acesso em: [PREENCHER DATA].

MDN WEB DOCS. **HTML: HyperText Markup Language**. Disponível em: https://developer.mozilla.org/docs/Web/HTML. Acesso em: [PREENCHER DATA].

MDN WEB DOCS. **CSS: Cascading Style Sheets**. Disponível em: https://developer.mozilla.org/docs/Web/CSS. Acesso em: [PREENCHER DATA].

MDN WEB DOCS. **JavaScript**. Disponível em: https://developer.mozilla.org/docs/Web/JavaScript. Acesso em: [PREENCHER DATA].

## Apêndice A – Instruções para execução

As instruções para instalação e execução estão descritas no arquivo README.md que acompanha o código-fonte. O sistema é iniciado com o comando `uvicorn app.main:app --reload` e acessado pelo endereço `http://127.0.0.1:8000`.
