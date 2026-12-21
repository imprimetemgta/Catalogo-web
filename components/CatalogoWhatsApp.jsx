"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import {
  SlidersHorizontal,
  X,
  PackageX,
  LayoutGrid,
  List,
  ArrowUpDown,
  RotateCcw,
} from "lucide-react";
import { LoopMark } from "./RefillLoop";
import HeaderTienda from "./catalogo/HeaderTienda";
import { MarqueeStrip } from "./catalogo/MagicUI";
import GuiaCompra from "./catalogo/GuiaCompra";
import CarruselBanners from "./catalogo/CarruselBanners";
import SeccionNuevos from "./catalogo/SeccionNuevos";
import TarjetaProducto from "./catalogo/TarjetaProducto";
import ModalProducto from "./catalogo/ModalProducto";
import CarritoDrawer from "./catalogo/CarritoDrawer";
import FooterTienda from "./catalogo/FooterTienda";
import BotonWhatsAppFlotante from "./catalogo/BotonWhatsAppFlotante";
import PanelFiltrosTienda from "./catalogo/PanelFiltrosTienda";
import AvisoCookies from "./catalogo/AvisoCookies";
import { useProductosYTasa } from "@/lib/useProductosYTasa";
import { buscarProductos, ordenarConStockPrimero } from "@/lib/busqueda";
import { formatBs } from "@/lib/moneda";
import { porMasNuevos } from "@/lib/orden";
import {
  NIVEL_CASHEA_DEFECTO,
  STORAGE_KEY_CASHEA,
} from "@/lib/cashea";
import { TIENDA, urlWhatsApp } from "@/lib/tienda";

const BENEFICIOS_MARQUEE = [
  "Delivery disponible hasta tu oficina u hogar",
  "Paga con Cashea: inicial según tu nivel + 3 cuotas sin interés",
  "Amplia variedad en tóner, tintas y repuestos",
  "Asesoría inmediata por WhatsApp",
  "Precios en USD y Bs. a tasa oficial BCV",
];

export default function CatalogoWhatsApp() {
  const { productos, cargando, error, tasaBcv, tasaFecha, cargarTasa } =
    useProductosYTasa();

  const catalogoRef = useRef(null);

  const [carrito, setCarrito] = useState({});
  const [imgFallo, setImgFallo] = useState({});
  const [departamento, setDepartamento] = useState("Todos");
  const [marca, setMarca] = useState("Todas");
  // Por defecto mostramos los recién llegados primero
  const [orden, setOrden] = useState("nuevos"); // nuevos | nombre | precio_asc | precio_desc
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const [sinImagen, setSinImagen] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [vista, setVista] = useState("cuadricula"); // cuadricula | lista
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);
  const [productoActivo, setProductoActivo] = useState(null);
  const [enviando, setEnviando] = useState(false);

  // Cashea: nivel del cliente (1-6) persistido en localStorage
  const [nivelCashea, setNivelCashea] = useState(NIVEL_CASHEA_DEFECTO);
  const [menuCasheaAbierto, setMenuCasheaAbierto] = useState(false);
  const [guiaActiva, setGuiaActiva] = useState(null);

  useEffect(() => {
    try {
      const guardado = window.localStorage.getItem(STORAGE_KEY_CASHEA);
      const num = Number(guardado);
      if (num >= 1 && num <= 6) setNivelCashea(num);
    } catch {
      // Sin acceso a localStorage
    }
  }, []);

  const cambiarNivelCashea = (nuevoNivel) => {
    setNivelCashea(nuevoNivel);
    try {
      window.localStorage.setItem(STORAGE_KEY_CASHEA, String(nuevoNivel));
    } catch {
      // Ignorar
    }
  };

  const departamentos = useMemo(
    () => [
      "Todos",
      ...Array.from(
        new Set(productos.map((p) => p.departamento).filter(Boolean))
      ).sort(),
    ],
    [productos]
  );

  // Todos los departamentos ordenados por popularidad para deslizar en la barra
  const departamentosDestacados = useMemo(() => {
    const conteo = new Map();
    for (const p of productos) {
      if (!p.departamento) continue;
      conteo.set(p.departamento, (conteo.get(p.departamento) || 0) + 1);
    }
    return Array.from(conteo.entries())
      .sort((a, b) => {
        if (a[0] === "COMBOS") return -1;
        if (b[0] === "COMBOS") return 1;
        return b[1] - a[1];
      })
      .map(([nombre]) => nombre);
  }, [productos]);

  const marcas = useMemo(
    () => [
      "Todas",
      ...Array.from(
        new Set(productos.map((p) => p.marca).filter(Boolean))
      ).sort(),
    ],
    [productos]
  );

  const conteoDepartamentos = useMemo(() => {
    const mapa = {};
    for (const p of productos) {
      if (!p.departamento) continue;
      mapa[p.departamento] = (mapa[p.departamento] || 0) + 1;
    }
    return mapa;
  }, [productos]);

  const conteoMarcas = useMemo(() => {
    const mapa = {};
    for (const p of productos) {
      if (!p.marca) continue;
      mapa[p.marca] = (mapa[p.marca] || 0) + 1;
    }
    return mapa;
  }, [productos]);

  const productosNuevos = useMemo(() => {
    if (productos.length === 0) return [];
    const conStock = productos.filter((p) => (p.existencia ?? 0) > 0);
    const base = conStock.length > 0 ? conStock : productos;
    return [...base].sort(porMasNuevos).slice(0, 24);
  }, [productos]);

  const productosOfertas = useMemo(() => {
    if (productos.length === 0) return [];
    const destacados = productos.filter(
      (p) =>
        p.departamento === "COMBOS" ||
        /\b(combo|oferta|kit|promo)\b/i.test(p.nombre || "")
    );
    return destacados.slice(0, 16);
  }, [productos]);

  const codigosNuevos = useMemo(
    () => new Set(productosNuevos.slice(0, 24).map((p) => p.codigo)),
    [productosNuevos]
  );

  const masNuevos = orden === "nuevos";

  const productosFiltrados = useMemo(() => {
    const q = busqueda.trim();
    const filtradosPorFaceta = productos.filter((p) => {
      const coincideDepto =
        departamento === "Todos" || p.departamento === departamento;
      const coincideMarca = marca === "Todas" || p.marca === marca;
      const coincideImagen = !sinImagen || p.tieneImagen === false;
      const coincideStock =
        !soloDisponibles ||
        (p.existencia ?? 0) > 0 ||
        p.departamento === "COMBOS";
      return coincideDepto && coincideMarca && coincideImagen && coincideStock;
    });

    // En TODA búsqueda y vista, los productos sin stock siempre van de último.
    if (q) {
      const encontrados = buscarProductos(filtradosPorFaceta, q);
      if (orden === "precio_asc") {
        return ordenarConStockPrimero(
          encontrados,
          (a, b) => (a.precio || 0) - (b.precio || 0)
        );
      }
      if (orden === "precio_desc") {
        return ordenarConStockPrimero(
          encontrados,
          (a, b) => (b.precio || 0) - (a.precio || 0)
        );
      }
      if (orden === "nuevos") {
        return ordenarConStockPrimero(encontrados, porMasNuevos);
      }
      return encontrados;
    }

    if (orden === "nuevos") {
      return ordenarConStockPrimero(filtradosPorFaceta, porMasNuevos);
    }
    if (orden === "precio_asc") {
      return ordenarConStockPrimero(
        filtradosPorFaceta,
        (a, b) => (a.precio || 0) - (b.precio || 0)
      );
    }
    if (orden === "precio_desc") {
      return ordenarConStockPrimero(
        filtradosPorFaceta,
        (a, b) => (b.precio || 0) - (a.precio || 0)
      );
    }
    return ordenarConStockPrimero(filtradosPorFaceta);
  }, [
    productos,
    departamento,
    marca,
    sinImagen,
    soloDisponibles,
    busqueda,
    orden,
  ]);

  const filtrosActivos =
    (departamento !== "Todos" ? 1 : 0) +
    (marca !== "Todas" ? 1 : 0) +
    (soloDisponibles ? 1 : 0) +
    (sinImagen ? 1 : 0);

  const limpiarFiltros = () => {
    setDepartamento("Todos");
    setMarca("Todas");
    setOrden("nuevos");
    setSoloDisponibles(false);
    setSinImagen(false);
    setGuiaActiva(null);
  };

  const hayPreferenciasActivas =
    filtrosActivos > 0 ||
    Boolean(busqueda.trim()) ||
    Boolean(guiaActiva) ||
    orden !== "nuevos" ||
    nivelCashea !== NIVEL_CASHEA_DEFECTO;

  const restablecerPreferencias = () => {
    limpiarFiltros();
    setBusqueda("");
    setVista("cuadricula");
    setNivelCashea(NIVEL_CASHEA_DEFECTO);
    try {
      window.localStorage.removeItem(STORAGE_KEY_CASHEA);
    } catch {
      // Ignorar
    }
  };

  const irACatalogo = () => {
    catalogoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const irInicio = () => {
    limpiarFiltros();
    setBusqueda("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const aplicarGuia = ({ necesidad }) => {
    setMarca("Todas");
    setSinImagen(false);
    setSoloDisponibles(false);

    if (necesidad?.departamento) {
      setDepartamento(necesidad.departamento);
      setBusqueda("");
      setOrden("nombre");
    } else if (necesidad?.termino) {
      setDepartamento("Todos");
      setBusqueda(necesidad.termino);
      setOrden("nombre");
    } else if (necesidad?.soloNuevos) {
      setDepartamento("Todos");
      setBusqueda("");
      setOrden("nuevos");
    } else {
      setDepartamento("Todos");
      setBusqueda("");
      setOrden("nombre");
    }

    setGuiaActiva({ necesidad });
    setTimeout(irACatalogo, 80);
  };

  const manejarAccionBanner = (accion) => {
    if (!accion) return;
    if (accion.tipo === "catalogo") {
      irACatalogo();
    } else if (accion.tipo === "nuevos") {
      setDepartamento("Todos");
      setOrden("nuevos");
      irACatalogo();
    } else if (accion.tipo === "departamento") {
      setDepartamento(accion.valor);
      irACatalogo();
    } else if (accion.tipo === "cashea") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setMenuCasheaAbierto(true);
    } else if (accion.tipo === "whatsapp") {
      window.open(urlWhatsApp(accion.texto || "¡Hola!"), "_blank");
    }
  };

  const marcarImgFallo = (codigo) =>
    setImgFallo((s) => ({ ...s, [codigo]: true }));

  const prod = (codigo) => productos.find((p) => p.codigo === codigo);

  const agregar = (codigo, existencia) =>
    setCarrito((c) => {
      const actual = c[codigo] || 0;
      if (actual >= existencia) return c;
      return { ...c, [codigo]: actual + 1 };
    });

  const cambiar = (codigo, delta, existencia) =>
    setCarrito((c) => {
      const nueva = Math.max(
        0,
        Math.min(existencia, (c[codigo] || 0) + delta)
      );
      const copia = { ...c };
      if (nueva === 0) delete copia[codigo];
      else copia[codigo] = nueva;
      return copia;
    });

  const quitar = (codigo) =>
    setCarrito((c) => {
      const copia = { ...c };
      delete copia[codigo];
      return copia;
    });

  const itemsCarrito = useMemo(
    () =>
      Object.entries(carrito)
        .map(([codigo, cantidad]) => {
          const p = prod(codigo);
          return p ? { ...p, cantidad } : null;
        })
        .filter(Boolean),
    [carrito, productos]
  );

  const total = itemsCarrito.reduce((s, it) => s + it.precio * it.cantidad, 0);
  const totalUnidades = itemsCarrito.reduce((s, it) => s + it.cantidad, 0);

  const enviarWhatsApp = async ({
    incluirCashea = false,
    casheaInfo = null,
  } = {}) => {
    if (itemsCarrito.length === 0 || enviando) return;
    setEnviando(true);

    let tasaFinal = tasaBcv;
    const tiempoFuera = new Promise((resolve) =>
      setTimeout(() => resolve(null), 2500)
    );
    const fresca = await Promise.race([cargarTasa(), tiempoFuera]);
    if (fresca?.tasa) tasaFinal = fresca.tasa;

    const lineas = itemsCarrito.map(
      (it) =>
        `• ${it.cantidad}x ${it.nombre} (${it.codigo}) — $${(
          it.precio * it.cantidad
        ).toFixed(2)}`
    );
    const totalLinea = tasaFinal
      ? `*Total: $${total.toFixed(2)} (${formatBs(total * tasaFinal)})*`
      : `*Total: $${total.toFixed(2)}*`;

    const casheaLinea =
      incluirCashea && casheaInfo
        ? `\n💳 *Consulta Cashea (Nivel ${casheaInfo.nivel} · ${casheaInfo.porcentajeInicial}% inicial):* Inicial est. $${casheaInfo.inicialUsd.toFixed(
            2
          )} + ${casheaInfo.cuotas} cuotas de $${casheaInfo.cuotaUsd.toFixed(2)}`
        : "";

    const mensaje =
      `¡Hola! Quiero hacer este pedido en ${TIENDA.nombre}:\n\n${lineas.join(
        "\n"
      )}\n\n${totalLinea}${casheaLinea}\n\nQuedo atento(a) para coordinar pago y entrega/delivery. ¡Gracias!`;

    setEnviando(false);
    window.open(urlWhatsApp(mensaje), "_blank");
  };

  const mostrarPortada =
    !busqueda.trim() && departamento === "Todos" && marca === "Todas";

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-ink transition-colors dark:bg-[#0b0f19] dark:text-slate-100">
      <HeaderTienda
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        totalResultados={productosFiltrados.length}
        departamentosDestacados={departamentosDestacados}
        departamento={departamento}
        onSeleccionarDepartamento={(depto) => {
          setDepartamento(depto);
          if (depto === "Todos" && orden === "nuevos") setOrden("nombre");
          if (depto !== "Todos") irACatalogo();
        }}
        masNuevos={masNuevos}
        onToggleNuevos={() => {
          setOrden((o) => (o === "nuevos" ? "nombre" : "nuevos"));
          irACatalogo();
        }}
        filtrosActivos={filtrosActivos}
        onAbrirFiltros={() => setFiltrosAbiertos(true)}
        onAbrirCarrito={() => setCarritoAbierto(true)}
        totalUnidades={totalUnidades}
        totalUsd={total}
        tasaBcv={tasaBcv}
        tasaFecha={tasaFecha}
        nivelCashea={nivelCashea}
        setNivelCashea={cambiarNivelCashea}
        menuCasheaAbierto={menuCasheaAbierto}
        setMenuCasheaAbierto={setMenuCasheaAbierto}
        onIrInicio={irInicio}
      />

      {/* Marquee suave MagicUI: Delivery, Cashea y beneficios */}
      <MarqueeStrip items={BENEFICIOS_MARQUEE} />

      {/* Guía interactiva de compra (¿Qué necesitas hoy? + nivel de Cashea) */}
      <GuiaCompra
        nivelCashea={nivelCashea}
        setNivelCashea={cambiarNivelCashea}
        onAplicarGuia={aplicarGuia}
        guiaActiva={guiaActiva}
        onLimpiarGuia={() => {
          limpiarFiltros();
          setBusqueda("");
        }}
        onRestablecerPreferencias={restablecerPreferencias}
        hayPreferenciasActivas={hayPreferenciasActivas}
      />

      {/* Portada: ofertas/recién llegados al entrar + banners promocionales */}
      {mostrarPortada && (
        <>
          {!cargando && !error && (
            <SeccionNuevos
              productosNuevos={productosNuevos}
              productosOfertas={productosOfertas}
              nivelCashea={nivelCashea}
              imgFallo={imgFallo}
              onImgFallo={marcarImgFallo}
              onAbrirDetalle={setProductoActivo}
              onAgregar={agregar}
              onVerTodosNuevos={() => {
                setOrden("nuevos");
                irACatalogo();
              }}
              onVerOfertas={() => {
                const hayDeptoCombos = departamentos.includes("COMBOS");
                if (hayDeptoCombos) setDepartamento("COMBOS");
                else setBusqueda("combo");
                irACatalogo();
              }}
            />
          )}
          <CarruselBanners onAccion={manejarAccionBanner} />
        </>
      )}

      {/* Catálogo principal */}
      <div
        ref={catalogoRef}
        className="mx-auto flex max-w-7xl scroll-mt-44 items-start gap-6 px-4 pt-6"
      >
        <aside className="sticky top-48 hidden max-h-[calc(100vh-13rem)] w-64 shrink-0 overflow-y-auto rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#111827] xl:block">
          <PanelFiltrosTienda
            departamentos={departamentos}
            conteoDepartamentos={conteoDepartamentos}
            departamento={departamento}
            setDepartamento={setDepartamento}
            marcas={marcas}
            conteoMarcas={conteoMarcas}
            marca={marca}
            setMarca={setMarca}
            masNuevos={masNuevos}
            setMasNuevos={(v) => setOrden(v ? "nuevos" : "nombre")}
            soloDisponibles={soloDisponibles}
            setSoloDisponibles={setSoloDisponibles}
            sinImagen={sinImagen}
            setSinImagen={setSinImagen}
            filtrosActivos={filtrosActivos}
            limpiarFiltros={limpiarFiltros}
          />
        </aside>

        <main className="min-w-0 flex-1">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-[#111827]">
            <div>
              <h2 className="text-base font-bold text-ink dark:text-white sm:text-lg">
                {busqueda.trim()
                  ? `Resultados para "${busqueda.trim()}"`
                  : departamento !== "Todos"
                  ? departamento
                  : masNuevos
                  ? "Recién llegados"
                  : "Catálogo de productos"}
              </h2>
              <p className="text-xs text-ink-muted dark:text-slate-400">
                {cargando
                  ? "Cargando productos…"
                  : `${productosFiltrados.length} ${
                      productosFiltrados.length === 1 ? "producto" : "productos"
                    }`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {hayPreferenciasActivas && (
                <button
                  type="button"
                  onClick={restablecerPreferencias}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-brand-magenta/30 bg-brand-magenta/8 px-3 py-1.5 text-xs font-bold text-brand-magentaDeep transition hover:bg-brand-magenta hover:text-white dark:border-brand-magenta/40 dark:bg-brand-magenta/15 dark:text-pink-300 dark:hover:bg-brand-magenta dark:hover:text-white"
                >
                  <RotateCcw size={13} />
                  Restablecer preferencias
                </button>
              )}

              <div className="relative flex items-center">
                <ArrowUpDown
                  size={14}
                  className="pointer-events-none absolute left-2.5 text-ink-faint dark:text-slate-400"
                />
                <select
                  aria-label="Ordenar productos"
                  value={orden}
                  onChange={(e) => setOrden(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs font-semibold text-ink transition hover:border-brand-navy/40 focus:border-brand-navy dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-cyan"
                >
                  <option value="nuevos">Más nuevos primero</option>
                  <option value="nombre">Nombre (A–Z)</option>
                  <option value="precio_asc">Precio: menor a mayor</option>
                  <option value="precio_desc">Precio: mayor a menor</option>
                </select>
              </div>

              <div
                className="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-900"
                role="group"
                aria-label="Tipo de vista"
              >
                <button
                  type="button"
                  onClick={() => setVista("cuadricula")}
                  aria-label="Vista en cuadrícula"
                  className={`rounded-lg p-1.5 transition ${
                    vista === "cuadricula"
                      ? "bg-white text-brand-navy shadow-sm dark:bg-slate-800 dark:text-brand-cyan"
                      : "text-ink-faint hover:text-ink dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <LayoutGrid size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setVista("lista")}
                  aria-label="Vista en lista"
                  className={`rounded-lg p-1.5 transition ${
                    vista === "lista"
                      ? "bg-white text-brand-navy shadow-sm dark:bg-slate-800 dark:text-brand-cyan"
                      : "text-ink-faint hover:text-ink dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <List size={15} />
                </button>
              </div>
            </div>
          </div>

          {filtrosActivos > 0 && (
            <div className="mb-4 flex flex-wrap items-center gap-1.5">
              {departamento !== "Todos" && (
                <ChipActivo
                  etiqueta={`Depto: ${departamento}`}
                  onQuitar={() => setDepartamento("Todos")}
                />
              )}
              {marca !== "Todas" && (
                <ChipActivo
                  etiqueta={`Marca: ${marca}`}
                  onQuitar={() => setMarca("Todas")}
                />
              )}
              {masNuevos && (
                <ChipActivo
                  etiqueta="Más nuevos primero"
                  onQuitar={() => setOrden("nombre")}
                />
              )}
              {soloDisponibles && (
                <ChipActivo
                  etiqueta="Solo disponibles"
                  onQuitar={() => setSoloDisponibles(false)}
                />
              )}
              {sinImagen && (
                <ChipActivo
                  etiqueta="Sin imagen"
                  onQuitar={() => setSinImagen(false)}
                />
              )}
              <button
                type="button"
                onClick={limpiarFiltros}
                className="ml-1 text-xs font-semibold text-brand-magentaDeep hover:underline dark:text-pink-400"
              >
                Limpiar todo
              </button>
            </div>
          )}

          {cargando && (
            <div className="flex flex-col items-center gap-3 py-24">
              <LoopMark size={34} spinning />
              <p className="text-sm font-medium text-ink-muted dark:text-slate-400">
                Cargando productos de Imprimete…
              </p>
            </div>
          )}

          {error && !cargando && (
            <div className="rounded-2xl border border-brand-magenta/20 bg-white p-8 text-center dark:bg-[#111827]">
              <p className="text-sm font-semibold text-brand-magentaDeep dark:text-pink-400">
                {error}
              </p>
            </div>
          )}

          {!cargando && !error && productosFiltrados.length > 0 && (
            <div
              key={`${busqueda.trim().toLowerCase()}|${departamento}|${marca}|${orden}|${vista}`}
              className={
                vista === "lista"
                  ? "animate-fade-slide-up flex flex-col gap-3"
                  : "animate-fade-slide-up grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
              }
            >
              {productosFiltrados.map((p) => (
                <TarjetaProducto
                  key={p.codigo}
                  producto={p}
                  vista={vista}
                  enCarrito={carrito[p.codigo] || 0}
                  tasaBcv={tasaBcv}
                  nivelCashea={nivelCashea}
                  imgFallo={Boolean(imgFallo[p.codigo])}
                  onImgFallo={() => marcarImgFallo(p.codigo)}
                  onAbrirDetalle={setProductoActivo}
                  onAgregar={agregar}
                  onCambiar={cambiar}
                  esNuevo={codigosNuevos.has(p.codigo)}
                />
              ))}
            </div>
          )}

          {!cargando && !error && productosFiltrados.length === 0 && (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200/80 bg-white py-20 text-center dark:border-slate-800 dark:bg-[#111827]">
              <PackageX size={32} className="text-ink-faint dark:text-slate-500" />
              <p className="text-sm font-semibold text-ink dark:text-white">
                No encontramos productos con esos filtros
              </p>
              <p className="max-w-sm text-xs text-ink-muted dark:text-slate-400">
                Prueba con otro término de búsqueda o limpia los filtros activos.
              </p>
              {(filtrosActivos > 0 || busqueda) && (
                <button
                  type="button"
                  onClick={() => {
                    limpiarFiltros();
                    setBusqueda("");
                  }}
                  className="mt-1 rounded-xl bg-brand-navy px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-magenta"
                >
                  Ver todos los productos
                </button>
              )}
            </div>
          )}
        </main>
      </div>

      <FooterTienda
        departamentosDestacados={departamentosDestacados}
        onSeleccionarDepartamento={(depto) => {
          setDepartamento(depto);
          irACatalogo();
        }}
      />

      <BotonWhatsAppFlotante
        nivelCashea={nivelCashea}
        setNivelCashea={cambiarNivelCashea}
      />

      <AvisoCookies />

      <ModalProducto
        producto={productoActivo}
        enCarrito={productoActivo ? carrito[productoActivo.codigo] || 0 : 0}
        tasaBcv={tasaBcv}
        tasaFecha={tasaFecha}
        nivelCashea={nivelCashea}
        setNivelCashea={cambiarNivelCashea}
        imgFallo={
          productoActivo ? Boolean(imgFallo[productoActivo.codigo]) : false
        }
        onImgFallo={() =>
          productoActivo && marcarImgFallo(productoActivo.codigo)
        }
        onCerrar={() => setProductoActivo(null)}
        onAgregar={agregar}
        onCambiar={cambiar}
      />

      <CarritoDrawer
        abierto={carritoAbierto}
        onCerrar={() => setCarritoAbierto(false)}
        items={itemsCarrito}
        total={total}
        tasaBcv={tasaBcv}
        tasaFecha={tasaFecha}
        nivelCashea={nivelCashea}
        cambiar={cambiar}
        quitar={quitar}
        enviarWhatsApp={enviarWhatsApp}
        enviando={enviando}
      />

      {filtrosAbiertos && (
        <div
          className="fixed inset-0 z-50 xl:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="scrim-in absolute inset-0 bg-ink/55 backdrop-blur-[2px]"
            onClick={() => setFiltrosAbiertos(false)}
          />
          <div className="drawer-arc-in-left absolute left-0 top-0 flex h-full w-[88%] max-w-sm flex-col bg-white shadow-2xl dark:border-r dark:border-slate-800 dark:bg-[#0f1524]">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <span className="flex items-center gap-2 font-bold text-ink dark:text-white">
                <SlidersHorizontal size={17} />
                Filtros
              </span>
              <button
                type="button"
                onClick={() => setFiltrosAbiertos(false)}
                aria-label="Cerrar filtros"
              >
                <X size={20} className="text-ink-faint hover:text-ink dark:text-slate-400 dark:hover:text-white" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <PanelFiltrosTienda
                departamentos={departamentos}
                conteoDepartamentos={conteoDepartamentos}
                departamento={departamento}
                setDepartamento={setDepartamento}
                marcas={marcas}
                conteoMarcas={conteoMarcas}
                marca={marca}
                setMarca={setMarca}
                masNuevos={masNuevos}
                setMasNuevos={(v) => setOrden(v ? "nuevos" : "nombre")}
                soloDisponibles={soloDisponibles}
                setSoloDisponibles={setSoloDisponibles}
                sinImagen={sinImagen}
                setSinImagen={setSinImagen}
                filtrosActivos={filtrosActivos}
                limpiarFiltros={limpiarFiltros}
              />
            </div>
            <div className="border-t border-slate-200 p-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setFiltrosAbiertos(false)}
                className="w-full rounded-xl bg-brand-navy py-3 text-sm font-bold text-white transition hover:bg-brand-magenta"
              >
                Ver {productosFiltrados.length}{" "}
                {productosFiltrados.length === 1 ? "producto" : "productos"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ChipActivo({ etiqueta, onQuitar }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-brand-navy/10 px-3 py-1 text-xs font-semibold text-brand-navy dark:bg-brand-cyan/15 dark:text-brand-cyan">
      {etiqueta}
      <button
        type="button"
        onClick={onQuitar}
        aria-label={`Quitar filtro ${etiqueta}`}
        className="rounded-full p-0.5 hover:bg-brand-navy/15 dark:hover:bg-brand-cyan/25"
      >
        <X size={12} />
      </button>
    </span>
  );
}
