-- Conectar ao banco antes de executar o restante
-- \c ecoleaf


-- =========================
-- TABELA: categoria
-- =========================
CREATE TABLE categoria (
    id_categoria SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL
);


-- =========================
-- TABELA: produto
-- =========================
CREATE TABLE produto (
    id_produto SERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    descricao TEXT,
    preco NUMERIC(10,2) NOT NULL,
    estoque INTEGER NOT NULL,
    imagem VARCHAR(255),

    id_categoria INTEGER,

    CONSTRAINT fk_produto_categoria
        FOREIGN KEY (id_categoria)
        REFERENCES categoria(id_categoria)
);


-- =========================
-- TABELA: cliente
-- =========================
CREATE TABLE cliente (
    id_cliente SERIAL PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL
);


-- =========================
-- TABELA: administrador
-- =========================
CREATE TABLE administrador (
    id_admin SERIAL PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL
);


-- =========================
-- TABELA: carrinho
-- =========================
CREATE TABLE carrinho (
    id_carrinho SERIAL PRIMARY KEY,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    id_cliente INTEGER UNIQUE,

    CONSTRAINT fk_carrinho_cliente
        FOREIGN KEY (id_cliente)
        REFERENCES cliente(id_cliente)
);


-- =========================
-- TABELA: item_carrinho
-- =========================
CREATE TABLE item_carrinho (
    id_item SERIAL PRIMARY KEY,

    quantidade INTEGER NOT NULL,
    subtotal NUMERIC(10,2) NOT NULL,

    id_carrinho INTEGER,
    id_produto INTEGER,

    CONSTRAINT fk_item_carrinho
        FOREIGN KEY (id_carrinho)
        REFERENCES carrinho(id_carrinho),

    CONSTRAINT fk_item_produto
        FOREIGN KEY (id_produto)
        REFERENCES produto(id_produto)
);

-- =========================
-- INSERINDO DADOS MOCKADOS (POPULANDO O BANCO)
-- =========================

-- Inserindo categorias
INSERT INTO categoria (nome) VALUES 
('Interior'), 
('Exterior'), 
('Presentes');

-- Inserindo produtos
INSERT INTO produto (nome, descricao, preco, estoque, imagem, id_categoria) VALUES 

-- CATEGORIA 1: INTERIOR
('Costela de Adão', 'A queridinha do design de interiores. Suas folhas desenhadas trazem um toque tropical e moderno para qualquer ambiente. Ideal para locais com luz indireta.', 89.90, 10, 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600', 1),
('Jiboia Pendente', 'Planta extremamente resistente e versátil. Suas folhas em formato de coração caem como uma cascata, perfeita para prateleiras altas e macramês.', 45.00, 15, 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=600', 1),
('Ficus Lyrata', 'Uma verdadeira árvore de interior. Com suas folhas largas que lembram uma lira, ela traz imponência e elegância para salas de estar e escritórios.', 150.00, 5, 'https://images.tcdn.com.br/img/img_prod/1070779/planta_ficus_lyrata_4_hastes_150cm_arvore_permanente_decorativa_sala_e_escritorio_la_caza_store_4212_1_1411d58ddc5474ae47a280026436c6bb.jpg', 1),
('Zamioculca', 'A planta indestrutível! Sobrevive muito bem em ambientes com baixa luminosidade e requer pouquíssimas regas. Suas folhas brilhantes parecem enceradas.', 65.90, 20, 'https://penhabelplantas.com.br/wp-content/uploads/2024/09/IMG_6941-scaled.jpg', 1),
('Espada de São Jorge', 'Além de seu visual vertical super moderno, é conhecida por purificar o ar do ambiente, eliminando toxinas. Excelente para quartos.', 35.50, 30, 'https://marilianoticia.com.br/wp-content/uploads/2025/05/Por-que-colocar-a-espada-de-sao-jorge-na-entrada-de-casa-e-como-mante-la-bonita.webp', 1),

-- CATEGORIA 2: EXTERIOR
('Palmeira Fênix', 'Traz um ar de resort para o seu jardim ou varanda. Ama sol pleno, possui crescimento lento e um tronco escultural e rústico.', 220.00, 8, 'https://cdn.awsli.com.br/800x800/496/496853/produto/45188939/6fab32315a.jpg', 2),
('Primavera (Bougainvillea)', 'Arbusto trepadeira espetacular que produz uma explosão de cores vibrantes. Ideal para cobrir pérgolas, muros ou para vasos em varandas ensolaradas.', 110.00, 12, 'https://http2.mlstatic.com/D_NQ_NP_637896-MLB106600131606_022026-O.webp', 2),
('Samambaia Americana', 'Clássica e volumosa. Fica maravilhosa em varandas protegidas da luz solar direta, criando uma atmosfera de floresta úmida com suas folhas longas.', 75.00, 18, 'https://images.tcdn.com.br/img/img_prod/350075/muda_de_samambaia_americana_cuia_21_8677_1_c9ee18ac0dba75d67921b9d057367bd0.jpg', 2),
('Hortênsia Azul', 'Arbusto clássico e romântico, conhecido por seus grandes buquês florais redondos. Excelente para compor maciços no jardim de áreas mais frias.', 95.00, 10, 'https://cdn.awsli.com.br/496/496853/produto/322254989/captura-de-tela-2024-11-30-145935-hi5kozcirv.png', 2),

-- CATEGORIA 3: PRESENTES
('Orquídea Phalaenopsis', 'O presente perfeito e sofisticado. Suas flores em formato de borboleta duram meses e adicionam luxo imediato a qualquer mesa ou balcão.', 130.00, 25, 'https://acdn-us.mitiendanube.com/stores/003/215/045/products/orquidea-dupla-084679ab81bf8e676717104467906539-1024-1024.webp', 3),
('Kit Trio de Suculentas', 'Para quem tem pouco espaço ou esquece de regar. Um arranjo charmoso em vasos de terracota, ideal para mesas de trabalho e lembrancinhas.', 55.00, 40, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwrCF659F78a_Z1qszc4bfJN4eePnaHBeqaLPDpFotzbGwRH6dTCahIkjd&s=10', 3),
('Bonsai de Ficus', 'Uma verdadeira obra de arte viva. Representa paz, harmonia e paciência. Vem em um vaso oriental de cerâmica esmaltada.', 190.00, 4, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQZpUImq2pzvINBQqyfhWD2JZSwERgqNmtfKpqyjEoSuXeovCMJRuXVRkE&s=10', 3),
('Antúrio Vermelho', 'Simboliza hospitalidade e luxo. Suas flores vermelhas e brilhantes em formato de coração são muito duráveis e fáceis de cuidar em ambientes internos.', 70.00, 15, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShfHvdZJXwNteSRjOPGWL1LIs-6MtUI7JhWHTefbW-04LIDiIDb6PpGM4&s=10', 3);