const API_URL = "http://localhost:8000/api/produtos";
let listaProdutos = [];
let carrinho = [];

function showSection(sectionId) {
  document.getElementById("vitrine-section").classList.add("d-none");
  document.getElementById("admin-section").classList.add("d-none");
  document.getElementById(sectionId).classList.remove("d-none");

  const links = document.querySelectorAll(".navbar-nav .nav-link");
  links.forEach((l) => l.classList.remove("active"));

  if (sectionId === "admin-section") {
    renderizarTabela();
  } else {
    document
      .querySelector('.navbar-nav .nav-link[onclick*="vitrine-section"]')
      .classList.add("active");
  }
}

// ==========================================
// VITRINE E MODAL
// ==========================================
async function buscarProdutos() {
  try {
    const response = await fetch(API_URL);
    listaProdutos = await response.json();
    filtrarProdutos("todos", document.getElementById("btn-cat-todos"));
  } catch (error) {
    console.error("Erro ao carregar produtos:", error);
  }
}

function filtrarProdutos(categoria, elementoBotao) {
  const botoes = document.querySelectorAll('[onclick*="filtrarProdutos"]');
  botoes.forEach((b) => b.classList.remove("active"));
  if (elementoBotao) elementoBotao.classList.add("active");

  const filtrados =
    categoria === "todos"
      ? listaProdutos
      : listaProdutos.filter((p) => p.id_categoria === categoria);
  renderizarVitrine(filtrados);
}

function renderizarVitrine(produtos) {
  const container = document.getElementById("vitrine");
  const counter = document.getElementById("counter");
  container.innerHTML = "";
  counter.innerText = `${produtos.length} espécies encontradas`;

  produtos.forEach((p) => {
    container.innerHTML += `
            <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100 card-produto shadow-sm border-0 rounded-4 overflow-hidden">
                    <div class="img-container position-relative" style="cursor: pointer;" onclick="abrirDetalhesProduto(${p.id_produto})">
                        <img src="${p.imagem}" class="card-img-top" alt="${p.nome}">
                        <div class="position-absolute top-0 end-0 m-2">
                            <span class="badge bg-white text-dark shadow-sm p-2 rounded-circle">👁️</span>
                        </div>
                    </div>
                    <div class="card-body p-4 d-flex flex-column justify-content-between">
                        <h5 class="card-title fw-bold text-dark mb-1">${p.nome}</h5>
                        <div class="d-flex justify-content-between align-items-center mt-4">
                            <span class="fs-5 fw-bold text-success">R$ ${parseFloat(p.preco).toFixed(2)}</span>
                            <button class="btn btn-success btn-sm px-4 rounded-pill fw-bold shadow-sm" onclick="adicionarAoCarrinho(${p.id_produto})">🛒</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
  });
}

function abrirDetalhesProduto(id) {
  const produto = listaProdutos.find((p) => p.id_produto === id);
  if (!produto) return;

  document.getElementById("modal-img").src = produto.imagem;
  document.getElementById("modal-nome").innerText = produto.nome;
  document.getElementById("modal-descricao").innerText =
    produto.descricao ||
    "Espécie cultivada com excelência, ideal para purificar o ar e trazer requinte ao seu ambiente. Cuidados simples e alta durabilidade.";
  document.getElementById("modal-preco").innerText =
    `R$ ${parseFloat(produto.preco).toFixed(2)}`;

  document.getElementById("modal-btn-comprar").onclick = () => {
    adicionarAoCarrinho(produto.id_produto);
    const modalEl = document.getElementById("detalhesModal");
    const modalObj = bootstrap.Modal.getInstance(modalEl);
    if (modalObj) modalObj.hide();
  };

  const modal = new bootstrap.Modal(document.getElementById("detalhesModal"));
  modal.show();
}

// ==========================================
// CARRINHO DE COMPRAS
// ==========================================
function adicionarAoCarrinho(id) {
  const produto = listaProdutos.find((p) => p.id_produto === id);
  if (!produto) return;

  const item = carrinho.find((i) => i.id_produto === id);
  if (item) item.quantidade += 1;
  else carrinho.push({ ...produto, quantidade: 1 });

  atualizarInterfaceCarrinho();

  // Instancia o Offcanvas de forma segura para não dar erro
  const offcanvasEl = document.getElementById("carrinhoOffcanvas");
  let offcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
  if (!offcanvas) offcanvas = new bootstrap.Offcanvas(offcanvasEl);
  offcanvas.show();
}

function alterarQuantidade(id, delta) {
  const item = carrinho.find((i) => i.id_produto === id);
  if (!item) return;
  item.quantidade += delta;
  if (item.quantidade <= 0)
    carrinho = carrinho.filter((i) => i.id_produto !== id);
  atualizarInterfaceCarrinho();
}

function removerDoCarrinho(id) {
  carrinho = carrinho.filter((i) => i.id_produto !== id);
  atualizarInterfaceCarrinho();
}

function atualizarInterfaceCarrinho() {
  const totalItens = carrinho.reduce((sum, i) => sum + i.quantidade, 0);
  document.getElementById("cart-badge").innerText = totalItens;

  const container = document.getElementById("itens-carrinho");
  const totalContainer = document.getElementById("total-carrinho");

  if (carrinho.length === 0) {
    container.innerHTML =
      '<div class="text-center py-5 text-muted"><p class="fs-1 mb-2">🍃</p><p>Seu carrinho está vazio.</p></div>';
    totalContainer.innerText = "R$ 0.00";
    return;
  }

  container.innerHTML = "";
  let valorTotal = 0;

  carrinho.forEach((item) => {
    valorTotal += item.preco * item.quantidade;
    container.innerHTML += `
            <div class="item-carrinho-row mb-3 bg-light p-2 rounded shadow-sm">
                <img src="${item.imagem}" class="item-carrinho-img">
                <div class="flex-grow-1 me-2 overflow-hidden">
                    <h6 class="mb-0 fw-bold small text-truncate">${item.nome}</h6>
                    <small class="text-success fw-bold">R$ ${parseFloat(item.preco).toFixed(2)}</small>
                </div>
                <div class="qtd-control bg-white border">
                    <button class="btn btn-sm text-dark p-0 px-2 fw-bold" onclick="alterarQuantidade(${item.id_produto}, -1)">-</button>
                    <span class="mx-1 small fw-bold">${item.quantidade}</span>
                    <button class="btn btn-sm text-dark p-0 px-2 fw-bold" onclick="alterarQuantidade(${item.id_produto}, 1)">+</button>
                </div>
                <button class="btn btn-sm text-danger ms-2" onclick="removerDoCarrinho(${item.id_produto})">🗑️</button>
            </div>
        `;
  });

  totalContainer.innerText = `R$ ${valorTotal.toFixed(2)}`;
}

function finalizarReserva() {
  if (carrinho.length === 0) return alert("Adicione plantas ao carrinho!");
  alert(
    "🌿 Sucesso! Sua reserva simulada foi registrada. Obrigado por escolher a EcoLeaf.",
  );
  carrinho = [];
  atualizarInterfaceCarrinho();
  const offcanvas = bootstrap.Offcanvas.getInstance(
    document.getElementById("carrinhoOffcanvas"),
  );
  if (offcanvas) offcanvas.hide();
}

// ==========================================
// PAINEL ADMIN
// ==========================================
function renderizarTabela() {
  const tabela = document.getElementById("tabela-admin");
  tabela.innerHTML = "";
  listaProdutos.forEach((p) => {
    tabela.innerHTML += `
            <tr>
                <td><span class="badge bg-light text-dark border">#${p.id_produto}</span></td>
                <td class="fw-semibold">${p.nome}</td>
                <td class="text-success fw-bold">R$ ${parseFloat(p.preco).toFixed(2)}</td>
                <td>
                    <button class="btn btn-sm btn-primary me-1" onclick="prepararEdicao(${p.id_produto}, '${p.nome}', ${p.preco}, '${p.imagem}')">Editar</button>
                    <button class="btn btn-sm btn-danger" onclick="deletarProduto(${p.id_produto})">Excluir</button>
                </td>
            </tr>
        `;
  });
}

document
  .getElementById("produto-form")
  .addEventListener("submit", async function (e) {
    e.preventDefault();
    const idProduto = document.getElementById("produto-id").value;
    const isEdicao = idProduto !== "";

    const dados = {
      nome: document.getElementById("nome").value,
      preco: parseFloat(document.getElementById("preco").value),
      imagem:
        document.getElementById("imagem").value ||
        "https://images.unsplash.com/photo-1545241047-6083a3684587?w=500",
      descricao:
        "Espécie botânica selecionada para enriquecer a decoração do seu espaço.",
      estoque: 10,
      id_categoria: 1,
    };

    const url = isEdicao ? `${API_URL}/${idProduto}` : API_URL;
    const metodo = isEdicao ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
      });
      if (response.ok) {
        cancelarEdicao();
        await buscarProdutos();
        renderizarTabela();
      }
    } catch (error) {
      console.error("Erro ao salvar:", error);
    }
  });

async function deletarProduto(id) {
  if (confirm("Excluir esta espécie do catálogo?")) {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (res.ok) {
        carrinho = carrinho.filter((i) => i.id_produto !== id);
        atualizarInterfaceCarrinho();
        await buscarProdutos();
        renderizarTabela();
      }
    } catch (error) {
      console.error(error);
    }
  }
}

function prepararEdicao(id, nome, preco, imagem) {
  document.getElementById("form-title").innerText = "Editar Planta";
  document.getElementById("produto-id").value = id;
  document.getElementById("nome").value = nome;
  document.getElementById("preco").value = preco;
  document.getElementById("imagem").value = imagem;
  document.getElementById("btn-cancelar").classList.remove("d-none");
}

function cancelarEdicao() {
  document.getElementById("produto-form").reset();
  document.getElementById("produto-id").value = "";
  document.getElementById("form-title").innerText = "Cadastrar Planta";
  document.getElementById("btn-cancelar").classList.add("d-none");
}

buscarProdutos();
