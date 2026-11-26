import { Monitor, Smartphone, ShoppingCart, LayoutDashboard, Globe, Plug } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";

const services = [
    {
        icon: Monitor,
        title: "Sistemas web a medida",
        description: "Herramientas para llevar la operación de tu negocio: desde un control de reparto hasta un sistema de facturación.",
    },
    {
        icon: Smartphone,
        title: "Apps instalables en el celular",
        description: "Aplicaciones web (PWA) que se instalan sin pasar por una tienda y funcionan incluso con mala señal. Ideales para equipos en movimiento.",
    },
    {
        icon: ShoppingCart,
        title: "Tiendas online y catálogos",
        description: "Mostrá y vendé tus productos con un catálogo que administrás vos mismo, y pedidos que te llegan listos.",
    },
    {
        icon: LayoutDashboard,
        title: "Paneles de gestión y turnos",
        description: "Un solo lugar para administrar clientes, propiedades, reservas o membresías, en lugar de planillas sueltas.",
    },
    {
        icon: Globe,
        title: "Sitios web para tu marca",
        description: "Webs institucionales rápidas, que se ven bien en el celular y que podés actualizar sin llamar a un programador.",
    },
    {
        icon: Plug,
        title: "Integraciones",
        description: "Conectamos tu sistema con facturación electrónica, mapas, WhatsApp y otras herramientas que ya usás.",
    },
];

export function Services() {
    return (
        <section id="servicios" className="bg-muted px-6 py-24">
            <div className="mx-auto max-w-6xl">
                <div className="mb-14 max-w-2xl">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">Servicios</p>
                    <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                        Qué podemos construir para tu negocio
                    </h2>
                    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                        Siempre arrancamos por el problema: turnos desordenados, ventas por WhatsApp, reparto en papel.
                        Después elegimos la herramienta.
                    </p>
                </div>

                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <motion.li
                            key={service.title}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.06 }}
                            className="group rounded-xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-brand hover:shadow-lg"
                        >
                            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                <service.icon className="h-6 w-6" aria-hidden="true" />
                            </div>
                            <h3 className="mb-2 font-heading text-lg font-semibold text-card-foreground">{service.title}</h3>
                            <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
