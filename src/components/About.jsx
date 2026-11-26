import { MapPin, Wifi } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";

const team = [
    { name: "Brian Nicolás Battauz", role: "Desarrollador Backend y Frontend" },
    { name: "Lautaro Andrés Gómez Godoy", role: "Estudiante de la Tecnicatura Universitaria en Programación" },
];

function initials(name) {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0])
        .join("");
}

export function About() {
    return (
        <section id="nosotros" className="bg-background px-6 py-24">
            <div className="mx-auto max-w-6xl">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">Nosotros</p>
                        <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                            Somos dos desarrolladores de Paraná
                        </h2>
                        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                            GB Soluciones Digitales es un equipo chico, de Entre Ríos. Hablás directamente con quienes
                            diseñan y programan tu sistema, sin intermediarios.
                        </p>
                        <p className="mt-4 leading-relaxed text-muted-foreground">
                            No nos casamos con una tecnología: elegimos la que mejor resuelve cada caso y nos adaptamos
                            a lo que tu negocio necesita.
                        </p>

                        <ul className="mt-8 space-y-4">
                            <li className="flex items-start gap-3">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                                    <MapPin className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="font-semibold text-foreground">Paraná, Entre Ríos</p>
                                    <p className="text-sm text-muted-foreground">Donde vivimos y trabajamos.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                                    <Wifi className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="font-semibold text-foreground">Trabajo remoto</p>
                                    <p className="text-sm text-muted-foreground">
                                        Trabajamos con clientes de cualquier ciudad, por videollamada y mensajes.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                        className="flex flex-col justify-center gap-5"
                    >
                        <h3 className="sr-only">Equipo</h3>
                        {team.map((person) => (
                            <div key={person.name} className="flex items-center gap-5 rounded-2xl border border-border bg-muted p-6">
                                <div
                                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-lg font-semibold text-primary-foreground"
                                    aria-hidden="true"
                                >
                                    {initials(person.name)}
                                </div>
                                <div>
                                    <p className="font-heading text-lg font-semibold text-foreground">{person.name}</p>
                                    <p className="text-sm text-muted-foreground">{person.role}</p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
