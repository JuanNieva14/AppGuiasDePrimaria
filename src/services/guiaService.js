import { cliente } from "./cliente";

export async function listarMaterias() {
  const { data } = await cliente.get("/materias");
  return data;
}

export async function listarGrados() {
  const { data } = await cliente.get("/grados");
  return data;
}

export async function crearGuia(datos) {
  const { data } = await cliente.post("/guias", datos);
  return data;
}

export async function listarGuias() {
  const { data } = await cliente.get("/guias");
  return data;
}

export async function eliminarGuia(guiaId) {
  const { data } = await cliente.delete("/guias/" + guiaId);
  return data;
}

export async function obtenerGuia(guiaId) {
  const { data } = await cliente.get("/guias/" + guiaId);
  return data;
}

export async function modificarGuia(guiaId, datos) {
  const { data } = await cliente.put("/guias/" + guiaId, datos);
  return data;
}
