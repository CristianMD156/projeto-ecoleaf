from sqlalchemy import create_engine, Column, Integer, String, Numeric, Text, ForeignKey
from sqlalchemy.orm import declarative_base, sessionmaker

SQLALCHEMY_DATABASE_URL = "postgresql://postgres:password123@db:5432/ecoleaf"

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# --- ADICIONE ESTA CLASSE AQUI ---
class CategoriaDB(Base):
    __tablename__ = "categoria"
    
    id_categoria = Column(Integer, primary_key=True, index=True)
    nome = Column(String(100), nullable=False)

# A classe ProdutoDB continua igual
class ProdutoDB(Base):
    __tablename__ = "produto"
    
    id_produto = Column(Integer, primary_key=True, index=True)
    nome = Column(String(150), nullable=False)
    descricao = Column(Text)
    preco = Column(Numeric(10, 2), nullable=False)
    estoque = Column(Integer, nullable=False)
    imagem = Column(String(255))
    id_categoria = Column(Integer, ForeignKey("categoria.id_categoria"))