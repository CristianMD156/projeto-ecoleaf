# 🌿 EcoLeaf - Sistema de Gestão e Venda de Botânica Online

Aplicação web desenvolvida para o Projeto Integrador V-B (Turma MA), com o objetivo de facilitar a visualização e gestão de catálogos de plantas ornamentais, oferecendo simulação de compra e administração de estoque.

## 👥 Equipe

- Cristian Morés Dalcin
- Kédyna Lagni
- Paula Cristina da Rocha Paim
- William Miguel Santos Pereira
- Gustavo Henrique Rajab

## 🛠️ Tecnologias Utilizadas

- **Front-end:** HTML5, CSS3 (Bootstrap 5), JavaScript Vanilla (Fetch API)
- **Back-end:** Python 3.11 com framework FastAPI
- **Banco de Dados:** PostgreSQL (via SQLAlchemy)
- **Infraestrutura:** Docker e Docker Compose

## 🚀 Como executar o projeto localmente

1. Certifique-se de ter o **Docker** e o **Docker Compose** instalados na sua máquina.
2. Clone este repositório e abra o terminal na pasta raiz do projeto.
3. Suba a infraestrutura do back-end executando:
   ```bash
   docker-compose up --build
   ```

O servidor do backend estará rodando e conectado ao banco de dados. Você pode acessar a documentação interativa da API (Swagger) em: http://localhost:8000/docs

Para acessar o sistema, abra a pasta frontend e abra o arquivo index.html em seu navegador web (recomendamos o uso da extensão Live Server no VS Code).
