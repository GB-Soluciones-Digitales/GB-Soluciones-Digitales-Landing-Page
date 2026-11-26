import React from "react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted px-6 py-12 dark:bg-ink">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-3">
          <img src="/icono_sin_fondo.png" alt="" width={32} height={32} className="rounded-md" />
          <div>
            <p className="font-heading text-sm font-semibold text-foreground">GB Soluciones Digitales</p>
            <p className="text-xs text-muted-foreground">Donde la lógica funciona</p>
          </div>
        </div>

        <div className="text-center text-xs text-muted-foreground sm:text-right">
          <p>Paraná, Entre Ríos · Trabajo remoto</p>
          <p className="mt-1">© {currentYear} GB Soluciones Digitales. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
