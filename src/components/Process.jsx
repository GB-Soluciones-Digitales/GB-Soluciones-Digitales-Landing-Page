import { Search, Code2, Handshake, Lightbulb } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";

const steps = [
    {
        number: "01",
        icon: Search,
        title: "Entendemos tu negocio",
        description: "Primero hablamos: cómo trabajás hoy, qué te hace perder tiempo y qué querés lograr.",
    },
    {
        number: "02",
        icon: Lightbulb,
        title: "Te pasamos una propuesta",
        description: "Qué vamos a construir, cómo y en cuánto tiempo, por escrito y antes de empezar.",
    },
    {
        number: "03",
        icon: Code2,
        title: "Desarrollamos por etapas",
        description: "Te mostramos avances parciales para que puedas opinar y corregir sobre la marcha.",
    },
    {
        number: "04",
        icon: Handshake,
        title: "Seguimos con vos",
        description: "Después de la entrega te acompañamos con ajustes y mejoras a medida que el negocio cambia.",
    },
];

export function Process() {
    return (
        <section id="proceso" className="bg-muted px-6 py-24">
            <div className="mx-auto max-w-6xl">
                <div className="mb-14 max-w-2xl">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">Proceso</p>
                    <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                        Cómo trabajamos
                    </h2>
                    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                        Cuatro etapas, con entregas parciales para que veas avanzar tu proyecto.
                    </p>
                </div>

                <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step, index) => (
                        <motion.li
                            key={step.number}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.08 }}
                            className="rounded-xl border border-border bg-card p-6"
                        >
                            <div className="mb-5 flex items-center gap-3">
                                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                    <step.icon className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <span className="font-heading text-sm font-semibold text-primary">Paso {step.number}</span>
                            </div>
                            <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">{step.title}</h3>
                            <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
