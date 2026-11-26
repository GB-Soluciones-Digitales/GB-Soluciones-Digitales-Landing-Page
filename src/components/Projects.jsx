import { ArrowUpRight, ChevronRight, ChevronLeft, X, ZoomIn, Pause, Play, Check } from "lucide-react";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const img = (src, alt) => ({ src, alt });

/* Casos destacados: se muestran completos, con galería y detalle */
const FEATURED = [
    {
        id: "inmobiliaria",
        title: "Bottazzi Inmobiliaria",
        tag: "Inmobiliaria · Sitio web + panel de administración",
        summary:
            "Sitio institucional con buscador de propiedades y un panel para que la inmobiliaria cargue y actualice su catálogo sola, sin depender de un programador.",
        points: [
            "Buscador por operación, tipo y ubicación",
            "Ficha de cada propiedad con galería de fotos",
            "Formulario de tasación y consultas",
            "Panel para cargar propiedades y gestionar clientes",
        ],
        images: [
            img("/inmobiliaria/1.webp", "Sitio de Bottazzi Inmobiliaria en una notebook, con el buscador de propiedades"),
            img("/inmobiliaria/2.webp", "Versión celular del sitio de Bottazzi Inmobiliaria"),
            img("/inmobiliaria/Hero.webp", "Portada del sitio de Bottazzi Inmobiliaria"),
            img("/inmobiliaria/Ventas.webp", "Listado de propiedades en venta"),
            img("/inmobiliaria/PropiedadDetalle.webp", "Ficha de una propiedad con sus datos y fotos"),
            img("/inmobiliaria/PropiedadDetalle2.webp", "Detalle de una propiedad: características y ubicación"),
            img("/inmobiliaria/Tasacion.webp", "Formulario para pedir una tasación"),
            img("/inmobiliaria/Contacto.webp", "Página de contacto de la inmobiliaria"),
        ],
        href: "https://inmobiliariabottazzi.com.ar",
        hrefLabel: "Ver el sitio",
    },
    {
        id: "mm",
        title: "MM Entrenamiento",
        tag: "Gimnasio · Aplicación para alumnos, profes y administración",
        summary:
            "App para gestionar un gimnasio: los alumnos reservan sus turnos, los profes toman asistencia y la administración controla cupos, horarios y membresías.",
        points: [
            "Reserva de turnos con control de cupos",
            "Tres perfiles: alumno, profe y administración",
            "Horarios y membresías administrables",
            "Asistencia registrada por los profes",
        ],
        images: [
            img("/mmentrenamiento/Mockup-MMEntrenamiento.webp", "App de MM Entrenamiento en celular y notebook"),
            img("/mmentrenamiento/Alumno_Dashboard.webp", "Inicio del alumno en MM Entrenamiento"),
            img("/mmentrenamiento/Alumno_Turnos.webp", "Pantalla de turnos reservados por el alumno"),
            img("/mmentrenamiento/Alumno_Horarios.webp", "Grilla de horarios disponibles para reservar"),
            img("/mmentrenamiento/Alumno_Horarios_2.webp", "Detalle de reserva de un horario"),
            img("/mmentrenamiento/Alumno_Perfil.webp", "Perfil del alumno y su membresía"),
            img("/mmentrenamiento/Alumno_Perfil_2.webp", "Datos personales del alumno"),
            img("/mmentrenamiento/Profe_Dashboard.webp", "Panel del profe"),
            img("/mmentrenamiento/Profe_Horarios.webp", "Horarios de clases del profe"),
            img("/mmentrenamiento/Profe_Horarios_2.webp", "Detalle de una clase del profe"),
            img("/mmentrenamiento/Profe_Asistencia.webp", "Toma de asistencia por clase"),
            img("/mmentrenamiento/Admin_Dashboard.webp", "Panel de administración con resumen del gimnasio"),
            img("/mmentrenamiento/Admin_Horarios.webp", "Administración de horarios y cupos"),
            img("/mmentrenamiento/Admin_Usuarios.webp", "Administración de usuarios"),
            img("/mmentrenamiento/Admin_Ajustes.webp", "Ajustes del gimnasio"),
        ],
        href: "https://mm-entrenamiento.vercel.app",
        hrefLabel: "Ver la app",
    },
    {
        id: "dripgestion",
        title: "DripGestión",
        tag: "Reparto y distribución · Software como servicio (multiempresa)",
        summary:
            "Sistema para organizar el reparto: arma las rutas y permite que los choferes registren ventas y cobranzas desde la calle, incluso sin señal de internet.",
        points: [
            "Organización de rutas de reparto",
            "Ventas y cobranzas desde el celular del chofer",
            "Funciona sin conexión y sincroniza después",
            "Multiempresa: cada negocio ve solo sus datos",
        ],
        images: [img("/dripgestion/Dripgestion_Login.webp", "Pantalla de ingreso de DripGestión")],
        href: "https://arlestin.vercel.app",
        hrefLabel: "Ver el sistema",
    },
];

/* Otros proyectos: tarjetas compactas */
const OTHERS = [
    {
        id: "ecommerce",
        title: "Camel Shop",
        tag: "Tienda online",
        summary: "Catálogo autogestionable, carrito y pedidos que llegan directo por WhatsApp.",
        images: [
            img("/ecommerce/ecommerce-resposive.webp", "Tienda Camel Shop en distintos dispositivos"),
            img("/ecommerce/ecommerce-inicio.webp", "Inicio de la tienda"),
            img("/ecommerce/ecommerce-inicio-2.webp", "Productos destacados en la tienda"),
            img("/ecommerce/ecommerce-catalogo.webp", "Catálogo de prendas"),
            img("/ecommerce/ecommerce-prenda-detalle.webp", "Detalle de una prenda"),
            img("/ecommerce/ecommerce-carrito.webp", "Carrito de compras"),
            img("/ecommerce/ecommerce-checkout.webp", "Finalización del pedido"),
            img("/ecommerce/ecommerce-contacto.webp", "Página de contacto"),
            img("/ecommerce/ecommerce-contacto-2.webp", "Formulario de contacto"),
            img("/ecommerce/ecommerce-admin-login.webp", "Ingreso al panel de administración"),
            img("/ecommerce/ecommerce-admin-panel.webp", "Panel de administración del catálogo"),
            img("/ecommerce/ecommerce-admin-pedidos.webp", "Listado de pedidos recibidos"),
            img("/ecommerce/ecommerce-admin-hero.webp", "Edición de la portada desde el panel"),
        ],
        href: "https://camelmodashop.vercel.app",
    },
    {
        id: "logistica",
        title: "Plataforma Logística",
        tag: "Transporte de cargas",
        summary: "Seguimiento de vehículos por GPS, gestión de viajes y facturación electrónica.",
        images: [
            img("/logistica/1.webp", "Plataforma logística en una notebook, pantalla de ingreso"),
            img("/logistica/2.webp", "Plataforma logística en el celular"),
            img("/logistica/Dashboard.webp", "Panel general con vehículos, conductores y viajes activos"),
            img("/logistica/GestionV.webp", "Gestión de vehículos"),
            img("/logistica/ViajesModal.webp", "Alta de un viaje"),
            img("/logistica/Reportes.webp", "Reportes de la operación"),
            img("/logistica/Seguimiento.webp", "Seguimiento de vehículos en el mapa"),
            img("/logistica/Facturacion.webp", "Facturación electrónica"),
            img("/logistica/Finanzas.webp", "Panel de finanzas"),
        ],
        href: "https://blogistica.vercel.app",
    },
    {
        id: "danipak",
        title: "Gestión para encomiendas",
        tag: "Logística · Sistema interno",
        summary: "Comprobantes, remitos, facturación y cuentas corrientes en un solo lugar. Es de uso interno del cliente.",
        images: [img("/danipak/Mock-danipak.webp", "Sistema de gestión de encomiendas en notebook y celular")],
        href: null,
    },
];

function Gallery({ project, onOpen, autoplay = true, thumbs = false }) {
    const { images } = project;
    const many = images.length > 1;
    const reduceMotion =
        typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const [index, setIndex] = useState(0);
    const [playing, setPlaying] = useState(autoplay && !reduceMotion && many);
    const [hovered, setHovered] = useState(false);
    const stripRef = useRef(null);

    const go = useCallback((dir) => setIndex((p) => (p + dir + images.length) % images.length), [images.length]);

    useEffect(() => {
        if (!playing || hovered || !many) return;
        const timer = setInterval(() => go(1), 4500);
        return () => clearInterval(timer);
    }, [playing, hovered, many, go]);

    // Mantiene la miniatura activa a la vista sin mover la página
    useEffect(() => {
        const strip = stripRef.current;
        const el = strip?.children[index];
        if (!strip || !el) return;
        strip.scrollTo({ left: el.offsetLeft - strip.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
    }, [index]);

    const arrow =
        "absolute top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md backdrop-blur-sm transition-all hover:bg-primary hover:text-primary-foreground md:opacity-0 md:group-hover/stage:opacity-100 focus-visible:opacity-100";

    return (
        <div>
            <div
                className="group/stage relative aspect-[16/10] w-full overflow-hidden bg-muted"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                {/* Fondo: la misma imagen desenfocada, para que las capturas verticales no queden con bordes vacíos */}
                <img
                    key={`bg-${images[index].src}`}
                    src={images[index].src}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl"
                />
                <AnimatePresence mode="wait">
                    <motion.img
                        key={images[index].src}
                        src={images[index].src}
                        alt={images[index].alt}
                        loading="lazy"
                        decoding="async"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 h-full w-full object-contain"
                    />
                </AnimatePresence>

                <button
                    type="button"
                    onClick={() => onOpen(project, index)}
                    className="absolute inset-0 z-10 cursor-zoom-in"
                    aria-label={`Ampliar imagen ${index + 1} de ${project.title}`}
                />

                <span className="pointer-events-none absolute left-3 top-3 z-20 flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground shadow backdrop-blur-sm md:opacity-0 md:transition-opacity md:group-hover/stage:opacity-100">
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    Ampliar
                </span>

                {many && (
                    <>
                        <button type="button" onClick={() => go(-1)} className={`${arrow} left-3`} aria-label="Imagen anterior">
                            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button type="button" onClick={() => go(1)} className={`${arrow} right-3`} aria-label="Imagen siguiente">
                            <ChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>

                        <span className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium tabular-nums text-foreground shadow backdrop-blur-sm">
                            {index + 1} / {images.length}
                        </span>

                        {autoplay && (
                            <button
                                type="button"
                                onClick={() => setPlaying((p) => !p)}
                                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground"
                                aria-label={playing ? "Pausar la presentación de imágenes" : "Reanudar la presentación de imágenes"}
                            >
                                {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
                            </button>
                        )}
                    </>
                )}
            </div>

            {thumbs && many && (
                <div
                    ref={stripRef}
                    className="flex gap-2 overflow-x-auto bg-card p-3 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                >
                    {images.map((im, i) => (
                        <button
                            key={im.src}
                            type="button"
                            onClick={() => setIndex(i)}
                            aria-label={`Ver imagen ${i + 1}`}
                            aria-current={i === index}
                            className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-md bg-muted transition-all ${
                                i === index ? "ring-2 ring-primary ring-offset-2 ring-offset-card" : "opacity-60 hover:opacity-100"
                            }`}
                        >
                            <img src={im.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

function FeaturedCase({ project, reverse, onOpen }) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:grid-cols-2"
        >
            <div className={`min-w-0 ${reverse ? "lg:order-2" : ""}`}>
                <Gallery project={project} onOpen={onOpen} thumbs />
            </div>
            <div className={`flex flex-col justify-center p-6 sm:p-10 ${reverse ? "lg:order-1" : ""}`}>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">{project.tag}</p>
                <h3 className="mt-2 font-heading text-2xl font-semibold text-foreground">{project.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{project.summary}</p>
                <ul className="mt-5 space-y-2">
                    {project.points.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm text-foreground">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                            {p}
                        </li>
                    ))}
                </ul>
                <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex w-fit items-center gap-1.5 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-deep"
                >
                    {project.hrefLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">(se abre en una pestaña nueva)</span>
                </a>
            </div>
        </motion.article>
    );
}

function CompactCard({ project, onOpen }) {
    return (
        <motion.article
            whileHover={{ y: -4 }}
            className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg"
        >
            <Gallery project={project} onOpen={onOpen} autoplay={false} />
            <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">{project.tag}</p>
                <h3 className="mt-1 font-heading text-lg font-semibold text-foreground">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
                {project.href && (
                    <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex w-fit items-center gap-1 text-sm font-semibold text-primary hover:underline"
                    >
                        Visitar página <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">(se abre en una pestaña nueva)</span>
                    </a>
                )}
            </div>
        </motion.article>
    );
}

export function Projects() {
    const [selected, setSelected] = useState(null); // { project, index }
    const closeBtnRef = useRef(null);
    const openerRef = useRef(null);

    const open = useCallback((project, index = 0) => {
        openerRef.current = document.activeElement;
        setSelected({ project, index });
    }, []);

    const close = useCallback(() => {
        setSelected(null);
        openerRef.current?.focus?.();
    }, []);

    const step = useCallback(
        (dir) =>
            setSelected((s) => {
                if (!s) return s;
                const n = s.project.images.length;
                return { ...s, index: (s.index + dir + n) % n };
            }),
        []
    );

    useEffect(() => {
        if (!selected) return;
        const onKey = (e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
            if (e.key === "Escape") close();
        };
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        closeBtnRef.current?.focus();
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [selected, step, close]);

    const current = selected ? selected.project.images[selected.index] : null;
    const multiple = selected && selected.project.images.length > 1;

    return (
        <section id="proyectos" className="bg-background px-6 py-24">
            <div className="mx-auto max-w-6xl">
                <div className="max-w-2xl">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">Proyectos</p>
                    <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                        Sistemas que ya usan negocios de verdad
                    </h2>
                    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                        Tres casos en detalle y otros proyectos que también pusimos en marcha.
                    </p>
                </div>

                <div className="mt-14 flex flex-col gap-10">
                    {FEATURED.map((p, i) => (
                        <FeaturedCase key={p.id} project={p} reverse={i % 2 === 1} onOpen={open} />
                    ))}
                </div>

                <h3 className="mt-20 font-heading text-xl font-semibold text-foreground">Otros proyectos</h3>
                <div className="mt-6 grid gap-6 md:grid-cols-3">
                    {OTHERS.map((p) => (
                        <CompactCard key={p.id} project={p} onOpen={open} />
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selected && (
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={`Galería de ${selected.project.title}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-ink/80 p-4 backdrop-blur-md sm:p-6"
                        onClick={close}
                    >
                        <button
                            ref={closeBtnRef}
                            onClick={close}
                            className="absolute right-4 top-4 z-50 rounded-full bg-background p-3 text-foreground transition-colors hover:bg-destructive hover:text-white"
                            aria-label="Cerrar galería"
                        >
                            <X className="h-6 w-6" aria-hidden="true" />
                        </button>

                        <div className="relative mt-12 mb-4 flex w-full max-w-5xl flex-1 items-center justify-center" onClick={(e) => e.stopPropagation()}>
                            {multiple && (
                                <button
                                    onClick={() => step(-1)}
                                    className="absolute left-0 z-10 rounded-full bg-background p-3 text-foreground shadow-lg transition-colors hover:bg-primary hover:text-primary-foreground sm:left-4"
                                    aria-label="Imagen anterior"
                                >
                                    <ChevronLeft className="h-7 w-7" aria-hidden="true" />
                                </button>
                            )}
                            <motion.img
                                key={current.src}
                                initial={{ opacity: 0, scale: 0.97 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.2 }}
                                src={current.src}
                                alt={current.alt}
                                className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
                            />
                            {multiple && (
                                <button
                                    onClick={() => step(1)}
                                    className="absolute right-0 z-10 rounded-full bg-background p-3 text-foreground shadow-lg transition-colors hover:bg-primary hover:text-primary-foreground sm:right-4"
                                    aria-label="Imagen siguiente"
                                >
                                    <ChevronRight className="h-7 w-7" aria-hidden="true" />
                                </button>
                            )}
                        </div>

                        <p className="mb-4 text-sm text-white/80" aria-live="polite">
                            {selected.project.title} · {selected.index + 1} de {selected.project.images.length}
                        </p>

                        {multiple && (
                            <div
                                className="flex w-full max-w-3xl justify-start gap-3 overflow-x-auto px-2 pb-4 md:justify-center [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {selected.project.images.map((im, i) => (
                                    <button
                                        key={im.src}
                                        onClick={() => setSelected((s) => ({ ...s, index: i }))}
                                        aria-label={`Ver imagen ${i + 1}`}
                                        aria-current={i === selected.index}
                                        className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-md transition-all ${
                                            i === selected.index ? "scale-105 opacity-100 ring-2 ring-accent" : "opacity-60 hover:opacity-100"
                                        }`}
                                    >
                                        <img src={im.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
