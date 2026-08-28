window.LECCIONES[4] = {
  titulo: "Estrategia para el examen",
  paginas: [
    { t: "Orden de estudio (10 dias)", x: "D1-2 vectores y planos. D3-4 parciales + gradiente. D5 optimizacion y Lagrange. D6-7 dobles y polares. D8 triples. D9 campos, div, curl, linea conservativa. D10 Green, Stokes y repaso.", e: "Regla de oro: 30% leer, 70% resolver ejercicios" },
    { t: "Los 5 errores que te bajan puntos", x: "1) Olvidar la \\(r\\) en polares. 2) No dibujar la region. 3) No normalizar \\(u\\) en derivada direccional. 4) Confundir \\(\\operatorname{div}\\) (escalar) con \\(\\operatorname{curl}\\) (vector). 5) En Lagrange olvidar la ecuacion \\(g=0\\) del sistema.", e: "Antes de entregar revisa esta lista!" },
    { t: "Checklist de formulas minimas", x: "\\(u\\cdot v\\); \\(u\\times v\\); plano \\(n\\cdot(P-P_0)=0\\); \\(\\nabla f\\); cadena \\(\\frac{dz}{dt}\\); \\(D=f_{xx}f_{yy}-f_{xy}^2\\); \\(dA=r\\,dr\\,d\\theta\\); \\(dV=\\rho^2\\sin\\phi\\); conservativo \\(f(B)-f(A)\\); Green \\(Q_x-P_y\\).", e: "Si puedes escribir estas 10 de memoria, vas bien" }
  ],
  prac: [
    { q: "El error mas comun en polares es...", ops: ["Olvidar la \\(r\\)", "Usar \\(\\sin\\theta\\)", "Integrar mal", "No hay errores"], ok: 0 },
    { q: "Para la derivada direccional hay que...", ops: ["Normalizar \\(u\\)", "Dividir por la racha", "Sumar todo", "Omitir el gradiente"], ok: 0 },
    { q: "\\(\\operatorname{div} F\\) es a fuentes lo que \\(\\operatorname{curl} F\\) es a...", ops: ["Giros", "Velocidad", "Masa", "Angulos"], ok: 0 },
    { q: "La formula minima de planos es...", ops: ["\\(n\\cdot(P-P_0)=0\\)", "\\(u=v\\)", "\\(f=0\\)", "\\(E=mc^2\\)"], ok: 0 }
  ]
};