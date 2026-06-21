import mysql.connector
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Gestion de guias de primaria")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Materia(BaseModel):
    id: int
    nombre: str


class Grado(BaseModel):
    id: int
    nombre: str


class Guia(BaseModel):
    id: Optional[int] = None
    titulo: str
    codigo: Optional[str] = None
    materia_id: Optional[int] = None
    materia_nombre: Optional[str] = None
    grado_id: Optional[int] = None
    grado_nombre: Optional[str] = None
    descripcion: Optional[str] = None
    precio: float = 0
    disponible: bool = True
    archivo_url: Optional[str] = None


def get_conn():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="123456",
        database="colegio",
    )


@app.get("/materias", response_model=List[Materia])
async def listar_materias():
    conn = get_conn()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT id, nombre FROM materias ORDER BY id")
    rows = cursor.fetchall()
    cursor.close()
    conn.close()
    return [Materia(**r) for r in rows]


@app.get("/grados", response_model=List[Grado])
async def listar_grados():
    conn = get_conn()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT id, nombre FROM grados ORDER BY id")
    rows = cursor.fetchall()
    cursor.close()
    conn.close()
    return [Grado(**r) for r in rows]


@app.get("/guias", response_model=List[Guia])
async def listar_guias():
    conn = get_conn()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("""
        SELECT g.id, g.titulo, g.codigo,
               g.materia_id, m.nombre AS materia_nombre,
               g.grado_id, gr.nombre AS grado_nombre,
               g.descripcion, g.precio, g.disponible, g.archivo_url
        FROM guias g
        LEFT JOIN materias m ON g.materia_id = m.id
        LEFT JOIN grados gr ON g.grado_id = gr.id
        ORDER BY g.id
    """)
    rows = cursor.fetchall()
    cursor.close()
    conn.close()
    return [Guia(**r) for r in rows]


@app.get("/guias/{guia_id}", response_model=Guia)
async def obtener_guia(guia_id: int):
    conn = get_conn()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("""
        SELECT g.id, g.titulo, g.codigo,
               g.materia_id, m.nombre AS materia_nombre,
               g.grado_id, gr.nombre AS grado_nombre,
               g.descripcion, g.precio, g.disponible, g.archivo_url
        FROM guias g
        LEFT JOIN materias m ON g.materia_id = m.id
        LEFT JOIN grados gr ON g.grado_id = gr.id
        WHERE g.id = %s
    """, (guia_id,))
    row = cursor.fetchone()
    cursor.close()
    conn.close()
    if not row:
        raise HTTPException(status_code=404, detail="Guia no encontrada")
    return Guia(**row)


@app.post("/guias")
async def crear_guia(g: Guia):
    conn = get_conn()
    try:
        cursor = conn.cursor()
        cursor.execute(
            """INSERT INTO guias (titulo, codigo, materia_id, grado_id, descripcion, precio, disponible, archivo_url)
               VALUES (%s, %s, %s, %s, %s, %s, %s, %s)""",
            (g.titulo, g.codigo, g.materia_id, g.grado_id, g.descripcion, g.precio, int(g.disponible), g.archivo_url),
        )
        conn.commit()
        cursor.close()
        conn.close()
        return {"mensaje": "Guia creada con exito"}
    except mysql.connector.Error as e:
        conn.rollback()
        conn.close()
        raise HTTPException(status_code=400, detail=f"Error al crear guia: {str(e)}")


@app.put("/guias/{guia_id}")
async def actualizar_guia(guia_id: int, g: Guia):
    conn = get_conn()
    try:
        cursor = conn.cursor()
        cursor.execute(
            """UPDATE guias
               SET titulo = %s, codigo = %s, materia_id = %s, grado_id = %s,
                   descripcion = %s, precio = %s, disponible = %s, archivo_url = %s
               WHERE id = %s""",
            (g.titulo, g.codigo, g.materia_id, g.grado_id, g.descripcion, g.precio, int(g.disponible), g.archivo_url, guia_id),
        )
        conn.commit()
        cursor.close()
        conn.close()
        return {"mensaje": "Guia actualizada con exito"}
    except mysql.connector.Error as e:
        conn.rollback()
        conn.close()
        raise HTTPException(status_code=400, detail=f"Error al actualizar guia: {str(e)}")


@app.delete("/guias/{guia_id}")
async def eliminar_guia(guia_id: int):
    conn = get_conn()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM guias WHERE id = %s", (guia_id,))
    conn.commit()
    deleted = cursor.rowcount
    cursor.close()
    conn.close()
    if deleted == 0:
        raise HTTPException(status_code=404, detail="Guia no encontrada")
    return {"mensaje": "Guia eliminada con exito"}
