import { ArrowRight } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-muted px-6 pt-20 dark:bg-ink">
            <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.18] dark:opacity-[0.12]"
                style={{
                    backgroundImage: "radial-gradient(circle at 2px 2px, hsl(var(--brand)) 2px, transparent 0)",
                    backgroundSize: "40px 40px",
                }}
            />

            <div className="relative mx-auto max-w-4xl text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="font-heading text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance"
                >
                    Software a medida para ordenar tu negocio
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty"
                >
                    Hacemos sistemas web, apps y tiendas online. Reemplazamos planillas, papeles y tareas manuales por una
                    herramienta pensada para cómo trabajás vos.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.45 }}
                    className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
                >
                    <a
                        href="#contacto"
                        className="inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/85"
                    >
                        Contanos tu idea
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                        href="#proyectos"
                        className="inline-flex items-center gap-2 rounded-lg border border-foreground/30 px-8 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/10"
                    >
                        Ver proyectos
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
