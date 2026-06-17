from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from database import SessionLocal, ProdutoDB

app = FastAPI(title="EcoLeaf API", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- SCHEMAS (Validação do JSON) ---
class ProdutoBase(BaseModel):
    nome: str
    preco: float
    imagem: str | None = None
    descricao: str | None = "Planta ornamental"
    estoque: int = 10
    id_categoria: int = 1

class ProdutoResponse(ProdutoBase):
    id_produto: int

    class Config:
        from_attributes = True 

# --- ROTAS ---
@app.get("/api/produtos", response_model=list[ProdutoResponse])
def listar_produtos(db: Session = Depends(get_db)):
    produtos = db.query(ProdutoDB).all()
    return produtos

@app.get("/api/produtos/{produto_id}", response_model=ProdutoResponse)
def buscar_produto_por_id(produto_id: int, db: Session = Depends(get_db)):
    produto = db.query(ProdutoDB).filter(ProdutoDB.id_produto == produto_id).first()
    if not produto:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    return produto

@app.post("/api/produtos", response_model=ProdutoResponse)
def criar_produto(produto: ProdutoBase, db: Session = Depends(get_db)):
    # Converte o schema do Pydantic para o modelo do SQLAlchemy
    novo_produto = ProdutoDB(**produto.model_dump())
    db.add(novo_produto)
    db.commit()
    db.refresh(novo_produto)
    return novo_produto


@app.delete("/api/produtos/{produto_id}")
def deletar_produto(produto_id: int, db: Session = Depends(get_db)):
    produto = db.query(ProdutoDB).filter(ProdutoDB.id_produto == produto_id).first()
    if not produto:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    
    db.delete(produto)
    db.commit()
    return {"mensagem": "Produto removido com sucesso"}

@app.put("/api/produtos/{produto_id}", response_model=ProdutoResponse)
def atualizar_produto(produto_id: int, produto_atualizado: ProdutoBase, db: Session = Depends(get_db)):
    produto = db.query(ProdutoDB).filter(ProdutoDB.id_produto == produto_id).first()
    if not produto:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    
    produto.nome = produto_atualizado.nome
    produto.preco = produto_atualizado.preco
    produto.imagem = produto_atualizado.imagem
    produto.descricao = produto_atualizado.descricao
    produto.estoque = produto_atualizado.estoque
    produto.id_categoria = produto_atualizado.id_categoria

    db.commit()
    db.refresh(produto)
    return produto