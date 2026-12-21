// Generación automática de descripciones comerciales para productos del catálogo.
// Si existe GEMINI_API_KEY o OPENAI_API_KEY en el servidor, solicita una
// descripción natural y concisa en español (que luego se cachea en Supabase
// para generarla una sola vez por producto). Si no hay clave configurada o
// falla la red, cae a un generador estructurado local sin inventar datos.

const CATEGORIAS_INSUMO = [
  {
    patron: /\b(toner|tóner|cartucho)\b/i,
    tipo: "cartucho de tóner",
    uso: "impresión láser nítida y de alto rendimiento para oficina o uso diario",
  },
  {
    patron: /\b(tinta|botella|ink|ecotank)\b/i,
    tipo: "tinta para impresora",
    uso: "recarga limpia con colores definidos y secado uniforme",
  },
  {
    patron: /\b(cilindro|drum|unidad de imagen|tambor)\b/i,
    tipo: "unidad de imagen / cilindro",
    uso: "mantener la calidad de transferencia y prolongar la vida útil del equipo",
  },
  {
    patron: /\b(fusor|fuser|rodillo|pickup|pick up|goma|engranaje|cuchilla|blade)\b/i,
    tipo: "repuesto técnico de impresión",
    uso: "mantenimiento preventivo y correctivo de impresoras y multifuncionales",
  },
  {
    patron: /\b(chip)\b/i,
    tipo: "chip de reconocimiento",
    uso: "restablecer la lectura correcta del consumible en el equipo",
  },
  {
    patron: /\b(impresora|multifuncional|fotocopiadora)\b/i,
    tipo: "equipo de impresión",
    uso: "trabajo continuo en hogar, comercio u oficina con respaldo local",
  },
  {
    patron: /\b(combo|kit)\b/i,
    tipo: "combo promocional",
    uso: "ahorrar llevando todo lo necesario en un solo paquete listo para usar",
  },
  {
    patron: /\b(boligrafo|bolígrafo|lapiz|lápiz|marcador|resaltador|cuaderno|libreta|carpeta|clip|grapa|grapadora|tijera|pega|cinta|papeleria|papelería|regla|borrador|sacapuntas|corrector|nota|post.?it)\b/i,
    tipo: "artículo de papelería y oficina",
    uso: "uso diario en oficina, estudio o comercio",
  },
  {
    patron: /\b(taza|mug|termo|gorra|llavero|franel|camisa|rompecabezas|cojin|cojín|sublimacion|sublimación)\b/i,
    tipo: "artículo para sublimación y personalización",
    uso: "proyectos creativos, regalos corporativos y personalización",
  },
  {
    patron: /\b(papel|resma|fotografico|fotográfico|etiqueta|vinil|laminado)\b/i,
    tipo: "material de impresión y papelería",
    uso: "acabados limpios y consistentes en tus trabajos",
  },
];

function detectarTipoInsumo(texto) {
  for (const cat of CATEGORIAS_INSUMO) {
    if (cat.patron.test(texto)) return cat;
  }
  return {
    tipo: "insumo de impresión",
    uso: "uso confiable en oficina, negocio u hogar con asesoría directa de Imprimete",
  };
}

function detectarColor(texto) {
  if (/\b(bk|black|negro|negra)\b/i.test(texto)) return "Negro (BK)";
  if (/\b(cy|cyan|cian)\b/i.test(texto)) return "Cian (C)";
  if (/\b(mg|magenta)\b/i.test(texto)) return "Magenta (M)";
  if (/\b(yl|yw|yellow|amarillo)\b/i.test(texto)) return "Amarillo (Y)";
  if (/\b(tri.?color|tricolor|cmyk|4 colores)\b/i.test(texto)) return "Multicolor";
  return null;
}

function limpiarModelo(modelo) {
  const m = (modelo || "").trim();
  if (!m) return "";
  if (/^(rend\s*:\s*)?(n\/a|na|s\/n|ninguno|no aplica|-+)$/i.test(m)) return "";
  return m;
}

/**
 * Genera una descripción comercial breve (1-2 oraciones) y honesta solo con
 * los datos reales del producto (nunca inventa especificaciones).
 */
export function generarDescripcionLocal(producto) {
  const nombre = (producto?.nombre || "").trim();
  const marca = (producto?.marca || "").trim();
  const modelo = limpiarModelo(producto?.modelo);
  const departamento = (producto?.departamento || "").trim();
  const codigo = (producto?.codigo || "").trim();

  const textoCompleto = `${nombre} ${modelo} ${departamento}`;
  const { tipo, uso } = detectarTipoInsumo(textoCompleto);
  const color = detectarColor(textoCompleto);

  const marcaTexto = marca ? ` marca ${marca}` : "";
  const modeloTexto =
    modelo && !nombre.toLowerCase().includes(modelo.toLowerCase())
      ? ` (${modelo})`
      : "";

  const tipoCapitalizado = tipo.charAt(0).toUpperCase() + tipo.slice(1);
  const resumen = `${tipoCapitalizado}${marcaTexto}${modeloTexto}, ideal para ${uso}. Retiro en tienda o delivery disponible.`;

  const destacados = [];
  if (marca) destacados.push(`Marca: ${marca}`);
  if (modelo) destacados.push(`Ref.: ${modelo}`);
  if (color) destacados.push(`Color: ${color}`);
  if (codigo) destacados.push(`Cód.: ${codigo}`);

  return {
    resumen,
    destacados: destacados.slice(0, 3),
    origen: "automatica",
  };
}

export function construirPromptDescripcion(producto) {
  const modelo = limpiarModelo(producto.modelo);
  const datos = [
    `Nombre: ${producto.nombre || ""}`,
    producto.marca ? `Marca: ${producto.marca}` : null,
    modelo ? `Modelo/Referencia: ${modelo}` : null,
    producto.departamento ? `Departamento: ${producto.departamento}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    "Eres el redactor de fichas de producto de Imprimete C.A. en Venezuela.\n" +
    "Con SOLO los datos entregados abajo, redacta en español claro y muy breve:\n" +
    '1. "resumen": 1 o 2 oraciones completas y breves (máximo 25 palabras en total) explicando qué es y para qué sirve.\n' +
    '2. "destacados": lista de 2 a 3 puntos muy breves (máximo 6 palabras cada uno).\n' +
    "Reglas estrictas: NO inventes especificaciones que no estén en los datos. NO incluyas precios.\n" +
    'Responde ÚNICAMENTE con JSON válido: {"resumen":"...","destacados":["..."]}\n\n' +
    `Datos del producto:\n${datos}`
  );
}

function extraerJson(texto) {
  if (!texto) return null;
  const limpio = texto
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");
  const inicio = limpio.indexOf("{");
  const fin = limpio.lastIndexOf("}");
  if (inicio === -1 || fin === -1 || fin <= inicio) return null;
  try {
    const parsed = JSON.parse(limpio.slice(inicio, fin + 1));
    if (typeof parsed.resumen !== "string" || !parsed.resumen.trim()) {
      return null;
    }
    const destacados = Array.isArray(parsed.destacados)
      ? parsed.destacados
          .filter((d) => typeof d === "string" && d.trim())
          .slice(0, 5)
      : [];
    return {
      resumen: parsed.resumen.trim(),
      destacados,
    };
  } catch {
    return null;
  }
}

async function llamarGemini(prompt, apiKey) {
  const modelo = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    modelo
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 600,
        responseMimeType: "application/json",
      },
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const texto = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  return extraerJson(texto);
}

async function llamarOpenAI(prompt, apiKey) {
  const modelo = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: modelo,
      temperature: 0.3,
      max_tokens: 350,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "Devuelve únicamente JSON válido con las claves resumen y destacados.",
        },
        { role: "user", content: prompt },
      ],
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return null;
  const data = await res.json();
  const texto = data?.choices?.[0]?.message?.content;
  return extraerJson(texto);
}

/**
 * Genera la descripción únicamente con IA real (Gemini o OpenAI si hay clave).
 * No devuelve descripciones genéricas por defecto si la IA no está disponible.
 */
export async function generarDescripcionConIA(producto) {
  const prompt = construirPromptDescripcion(producto);

  try {
    if (process.env.GEMINI_API_KEY) {
      const ia = await llamarGemini(prompt, process.env.GEMINI_API_KEY);
      if (ia) return { ...ia, origen: "ia" };
    }
    if (process.env.OPENAI_API_KEY) {
      const ia = await llamarOpenAI(prompt, process.env.OPENAI_API_KEY);
      if (ia) return { ...ia, origen: "ia" };
    }
  } catch {
    // Sin respaldo por defecto: devolvemos vacío si falla la IA.
  }

  return { resumen: null, destacados: [], origen: "ninguna" };
}

export function serializarDescripcionCache(desc) {
  return JSON.stringify({
    resumen: desc.resumen,
    destacados: desc.destacados || [],
  });
}

export function parsearDescripcionCache(crudo) {
  if (!crudo || typeof crudo !== "string") return null;
  try {
    const parsed = JSON.parse(crudo);
    if (typeof parsed?.resumen === "string" && parsed.resumen.trim()) {
      return {
        resumen: parsed.resumen.trim(),
        destacados: Array.isArray(parsed.destacados) ? parsed.destacados : [],
        origen: "cache",
      };
    }
  } catch {
    // Si alguien guardó texto plano en la columna, también lo soportamos.
    if (crudo.trim()) {
      return { resumen: crudo.trim(), destacados: [], origen: "cache" };
    }
  }
  return null;
}
