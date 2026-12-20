-- Caché de descripciones comerciales generadas automáticamente por IA.
-- Se genera una sola vez cuando un cliente abre la ficha del producto y queda
-- guardada aquí para evitar llamadas repetidas a la API de IA.

alter table public.productos
  add column if not exists descripcion_ia text,
  add column if not exists descripcion_ia_generada_en timestamptz;
