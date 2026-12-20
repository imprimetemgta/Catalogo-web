import { NextResponse } from "next/server";
import { getAnonClient, getServiceClient } from "@/lib/supabase";
import {
  generarDescripcionConIA,
  parsearDescripcionCache,
  serializarDescripcionCache,
} from "@/lib/descripcionProducto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function buscarProductoLocal(codigo) {
  const fs = await import("node:fs/promises");
  const path = await import("node:path");
  const ruta = path.join(process.cwd(), "inventario.json");
  const crudo = JSON.parse(await fs.readFile(ruta, "utf-8"));
  const encontrado = crudo.find(
    (p) =>
      String(p.PUBLICAWEB).toLowerCase() === "true" &&
      String(p.CODIGO).trim().toUpperCase() === codigo.toUpperCase()
  );
  if (!encontrado) return null;
  return {
    codigo: encontrado.CODIGO,
    nombre: encontrado.DESCRIPCION,
    marca: encontrado.MARCA,
    modelo: encontrado.MODELO,
    departamento: encontrado.NOMBRE_DEPARTAMENTO || null,
    descripcionIa: null,
  };
}

async function buscarProductoSupabase(codigo) {
  const sb = getAnonClient();
  // Intentamos leer incluyendo descripcion_ia; si la migración 09 aún no se
  // corrió en Supabase, caemos a la consulta clásica sin romper el endpoint.
  let { data, error } = await sb
    .from("productos")
    .select(
      "codigo, descripcion, marca, modelo, nombre_departamento, descripcion_ia"
    )
    .eq("publicaweb", true)
    .eq("codigo", codigo)
    .maybeSingle();

  if (error && /descripcion_ia/i.test(error.message || "")) {
    const fallback = await sb
      .from("productos")
      .select("codigo, descripcion, marca, modelo, nombre_departamento")
      .eq("publicaweb", true)
      .eq("codigo", codigo)
      .maybeSingle();
    data = fallback.data;
    error = fallback.error;
  }

  if (error || !data) return null;
  return {
    codigo: data.codigo,
    nombre: data.descripcion,
    marca: data.marca,
    modelo: data.modelo,
    departamento: data.nombre_departamento,
    descripcionIa: data.descripcion_ia ?? null,
  };
}

async function guardarCacheSupabase(codigo, desc) {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return;
  }
  try {
    const sb = getServiceClient();
    await sb
      .from("productos")
      .update({
        descripcion_ia: serializarDescripcionCache(desc),
        descripcion_ia_generada_en: new Date().toISOString(),
      })
      .eq("codigo", codigo);
  } catch {
    // Si la columna aún no existe, ignoramos silenciosamente.
  }
}

export async function GET(_request, context) {
  const params = await context.params;
  const codigo = decodeURIComponent(params?.codigo || "").trim();
  if (!codigo) {
    return NextResponse.json({ error: "Código requerido" }, { status: 400 });
  }

  const producto = process.env.SUPABASE_URL
    ? await buscarProductoSupabase(codigo)
    : await buscarProductoLocal(codigo);

  if (!producto) {
    return NextResponse.json(
      { error: "Producto no encontrado" },
      { status: 404 }
    );
  }

  const cacheada = parsearDescripcionCache(producto.descripcionIa);
  if (cacheada) {
    return NextResponse.json({ codigo: producto.codigo, ...cacheada });
  }

  const generada = await generarDescripcionConIA(producto);

  // Solo cacheamos en Supabase las descripciones generadas por IA real,
  // para que si hoy no hay API key, cuando la agreguen se generen con IA.
  if (generada.origen === "ia") {
    await guardarCacheSupabase(producto.codigo, generada);
  }

  return NextResponse.json({ codigo: producto.codigo, ...generada });
}
