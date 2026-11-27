from pathlib import Path
import sqlite3
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "seven.db"

app = FastAPI(title="Seven Gestão", version="1.0.0")
app.mount("/static", StaticFiles(directory=BASE_DIR / "static"), name="static")


def conectar():
    conexao = sqlite3.connect(DB_PATH)
    conexao.row_factory = sqlite3.Row
    return conexao


def iniciar_banco():
    with conectar() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS clientes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                telefone TEXT,
                email TEXT
            )
        """)
        conn.execute("""
            CREATE TABLE IF NOT EXISTS servicos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                cliente_id INTEGER NOT NULL,
                descricao TEXT NOT NULL,
                valor REAL NOT NULL DEFAULT 0,
                data_entrega TEXT,
                status TEXT NOT NULL DEFAULT 'Orçamento',
                FOREIGN KEY (cliente_id) REFERENCES clientes(id)
            )
        """)


@app.on_event("startup")
def ao_iniciar():
    iniciar_banco()


class Cliente(BaseModel):
    nome: str
    telefone: str = ""
    email: str = ""


class Servico(BaseModel):
    cliente_id: int
    descricao: str
    valor: float = 0
    data_entrega: str = ""
    status: str = "Orçamento"


@app.get("/")
def inicio():
    return FileResponse(BASE_DIR / "static" / "index.html")


@app.get("/api/resumo")
def resumo():
    with conectar() as conn:
        clientes = conn.execute("SELECT COUNT(*) FROM clientes").fetchone()[0]
        total = conn.execute("SELECT COUNT(*) FROM servicos").fetchone()[0]
        andamento = conn.execute(
            "SELECT COUNT(*) FROM servicos WHERE status = 'Em produção'"
        ).fetchone()[0]
        concluidos = conn.execute(
            "SELECT COUNT(*) FROM servicos WHERE status = 'Concluído'"
        ).fetchone()[0]
    return {
        "clientes": clientes,
        "servicos": total,
        "em_producao": andamento,
        "concluidos": concluidos
    }


@app.get("/api/clientes")
def listar_clientes():
    with conectar() as conn:
        dados = conn.execute("SELECT * FROM clientes ORDER BY nome").fetchall()
    return [dict(item) for item in dados]


@app.post("/api/clientes")
def criar_cliente(cliente: Cliente):
    if not cliente.nome.strip():
        raise HTTPException(status_code=400, detail="Informe o nome do cliente.")
    with conectar() as conn:
        cursor = conn.execute(
            "INSERT INTO clientes (nome, telefone, email) VALUES (?, ?, ?)",
            (cliente.nome.strip(), cliente.telefone, cliente.email)
        )
        novo_id = cursor.lastrowid
    return {"id": novo_id, "mensagem": "Cliente cadastrado com sucesso."}


@app.put("/api/clientes/{cliente_id}")
def atualizar_cliente(cliente_id: int, cliente: Cliente):
    with conectar() as conn:
        cursor = conn.execute(
            "UPDATE clientes SET nome=?, telefone=?, email=? WHERE id=?",
            (cliente.nome.strip(), cliente.telefone, cliente.email, cliente_id)
        )
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="Cliente não encontrado.")
    return {"mensagem": "Cliente atualizado com sucesso."}


@app.delete("/api/clientes/{cliente_id}")
def excluir_cliente(cliente_id: int):
    with conectar() as conn:
        possui_servicos = conn.execute(
            "SELECT COUNT(*) FROM servicos WHERE cliente_id=?", (cliente_id,)
        ).fetchone()[0]
        if possui_servicos:
            raise HTTPException(
                status_code=400,
                detail="Não é possível excluir: este cliente possui serviços cadastrados."
            )
        cursor = conn.execute("DELETE FROM clientes WHERE id=?", (cliente_id,))
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="Cliente não encontrado.")
    return {"mensagem": "Cliente excluído com sucesso."}


@app.get("/api/servicos")
def listar_servicos():
    with conectar() as conn:
        dados = conn.execute("""
            SELECT servicos.*, clientes.nome AS cliente_nome
            FROM servicos
            JOIN clientes ON clientes.id = servicos.cliente_id
            ORDER BY servicos.id DESC
        """).fetchall()
    return [dict(item) for item in dados]


@app.post("/api/servicos")
def criar_servico(servico: Servico):
    with conectar() as conn:
        cliente = conn.execute(
            "SELECT id FROM clientes WHERE id=?", (servico.cliente_id,)
        ).fetchone()
        if not cliente:
            raise HTTPException(status_code=400, detail="Selecione um cliente válido.")
        cursor = conn.execute("""
            INSERT INTO servicos
            (cliente_id, descricao, valor, data_entrega, status)
            VALUES (?, ?, ?, ?, ?)
        """, (
            servico.cliente_id, servico.descricao.strip(), servico.valor,
            servico.data_entrega, servico.status
        ))
        novo_id = cursor.lastrowid
    return {"id": novo_id, "mensagem": "Serviço cadastrado com sucesso."}


@app.put("/api/servicos/{servico_id}")
def atualizar_servico(servico_id: int, servico: Servico):
    with conectar() as conn:
        cursor = conn.execute("""
            UPDATE servicos
            SET cliente_id=?, descricao=?, valor=?, data_entrega=?, status=?
            WHERE id=?
        """, (
            servico.cliente_id, servico.descricao.strip(), servico.valor,
            servico.data_entrega, servico.status, servico_id
        ))
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="Serviço não encontrado.")
    return {"mensagem": "Serviço atualizado com sucesso."}


@app.delete("/api/servicos/{servico_id}")
def excluir_servico(servico_id: int):
    with conectar() as conn:
        cursor = conn.execute("DELETE FROM servicos WHERE id=?", (servico_id,))
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="Serviço não encontrado.")
    return {"mensagem": "Serviço excluído com sucesso."}
