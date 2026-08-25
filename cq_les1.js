window.LECCIONES = window.LECCIONES || [];

window.LECCIONES[0] = {
  titulo: "Vectores desde cero",
  paginas: [
    { t: "Que es un vector?", x: "Es una flecha en el espacio: tiene direccion y tamano. En 3D se escribe v=(x,y,z). Su largo es |v| = raiz de x^2+y^2+z^2.", e: "Ejemplo: v=(3,4) -> |v|=raiz(9+16)=5" },
    { t: "Producto punto (da un NUMERO)", x: "Multiplicas componente a componente y sumas todo. Sirve para angulos: si el resultado es 0, los vectores son perpendiculares.", e: "(1,2,3) punto (-1,4,2) = -1+8+6 = 13" },
    { t: "Producto cruz (da un VECTOR)", x: "Solo en 3D. El resultado sale perpendicular a los dos vectores. Se calcula con determinante usando filas i,j,k. Su tamano |uxv| es el AREA del paralelogramo.", e: "i cruz j = k ; j cruz k = i ; k cruz i = j" },
    { t: "Planos y rectas", x: "Plano: Ax+By+Cz=D donde (A,B,C) es el vector NORMAL (perpendicular al plano). Recta: r(t)=r0+t*d avanzando en direccion d.", e: "Plano por el origen con normal (1,2,3): x+2y+3z=0" }
  ]
};
