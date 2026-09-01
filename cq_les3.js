window.LECCIONES[2] = {
  titulo: "Integrales múltiples desde cero",
  paginas: [
    { t: "Que significa la doble integral?", x: "Suma el valor de f sobre una region 2D. Si f = altura, obtienes VOLUMEN bajo la superficie: V=∬ f dA. Se integra de adentro hacia afuera, una variable a la vez.", e: "Caja [0,1]×[0,1] con altura z=6 → V=6·1·1=6" },
    { t: "El secreto: DIBUJAR la region", x: "El 90% de los errores son limites mal puestos. Dibuja la region, mira como entra y sale cada linea vertical/horizontal, y escribe los limites de adentro primero.", e: "Region bajo y=x hasta x=1: exterior dx de 0 a 1, interior dy de 0 a x" },
    { t: "Polares (para circulos)", x: "Para regiones circulares usa x=rcos θ, y=rsin θ. Y OJO: el area dA trae un factor r EXTRA: dA=r dr dθ. Olvidar la r es EL error clasico.", e: "Area del circulo radio R: ∫<sub>0</sub><sup>2π</sup>∫<sub>0</sub><sup>R</sup> r dr dθ=π R²" },
    { t: "Triples: cilindricas y esfericas", x: "Cilindricas = polares + z: dV=r dz dr dθ. Esfericas: dV=ρ²sin φ dρ dφ dθ con ρ distancia al origen y φ el angulo del polo.", e: "Volumen de la bola de radio R: V=4/3π R³" }
  ],
  prac: [
    { q: "En polares, dA=", ops: ["r dr dθ", "dr dθ", "r² dr dθ", "sin θ dr dθ"], ok: 0 },
    { q: "Volumen bajo z=6 sobre un rectangulo 2×3:", ops: ["36", "12", "6", "18"], ok: 0 },
    { q: "dV en esfericas lleva...", ops: ["ρ²sin φ", "r", "ρ", "ningun factor"], ok: 0 },
    { q: "El area de un circulo de radio 2 es...", ops: ["4π", "2π", "π", "8π"], ok: 0 }
  ]
};