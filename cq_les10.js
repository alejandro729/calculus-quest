window.LECCIONES = window.LECCIONES || [];

window.LECCIONES[9] = {
  titulo: "Plano tridimensional",
  paginas: [
    {
      t: "La formula del plano",
      x: "Un plano queda definido por un punto P0 y un vector NORMAL N (perpendicular al plano). Formula punto-normal: N punto (P - P0) = 0. Desarrollando queda la forma clasica: a*x + b*y + c*z = d con n=(a,b,c).",
      e: "P0=(1,0,0) y n=(2,3,1): 2*(x-1) + 3*(y-0) + 1*(z-0) = 0, o sea 2x+3y+z = 2."
    },
    {
      t: "Encontrar n y la ecuacion con 3 puntos",
      x: "Paso a paso con 3 puntos A, B, C: 1) forma dos vectores del plano, u = B-A y v = C-A, 2) calcula n = u x v (producto cruz), 3) toma P0 = A y escribe a*x+b*y+c*z = a*x0+b*y0+c*z0.",
      e: "A=(1,0,0), B=(0,1,0), C=(0,0,1): u=B-A=(-1,1,0), v=C-A=(-1,0,1). u x v = (1,1,1). Ecuacion: x+y+z = 1*1+1*0+1*0 = 1."
    },
    {
      t: "Planos especiales y paralelos",
      x: "z = c es un plano PARALELO al plano XY (el valor de z es constante). y = b es paralelo a XZ y x = a paralelo a YZ. Dos planos con el MISMO normal n son paralelos; se distinguen por la constante d.",
      e: "z = 5 pasa por (0,0,5) y es horizontal. 2x+3y+z=2 y 2x+3y+z=9 son paralelos: mismo n=(2,3,1)."
    },
    {
      t: "Distancia de un punto a un plano",
      x: "Formula: distancia = |n punto Q - d| / |n| con n=(a,b,c) y el plano a*x+b*y+c*z = d. Paso a paso: 1) sustituye Q en el plano, 2) resta d y saca valor absoluto, 3) divide entre la magnitud de n.",
      e: "Distancia de Q=(0,0,0) a x+y+z=1: |0+0+0-1| / raiz(3) = 1/raiz(3). Ese es el caso del plano por (1,0,0),(0,1,0),(0,0,1)."
    }
  ],
  prac: [
    { q: "El plano por (1,0,0), (0,1,0) y (0,0,1) es...", ops: ["x+y+z=1", "x+y+z=0", "x-y+z=1", "xy+yz=1"], ok: 0 },
    { q: "El vector normal de x+2y+3z=6 es...", ops: ["(1,2,3)", "(6,6,6)", "(0,0,1)", "(x,y,z)"], ok: 0 },
    { q: "Distancia de (0,0,0) al plano x+y+z=1:", ops: ["1/raiz(3)", "1", "raiz(3)", "0"], ok: 0 },
    { q: "El plano paralelo a XY que pasa por (0,0,5) es...", ops: ["z=5", "x=5", "y=5", "x+y=5"], ok: 0 }
  ]
};