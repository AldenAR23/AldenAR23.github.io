/* Catálogo de MERCADO ARGÜELLES. Lo escribe el panel al publicar. */
window.CATALOGO = {
  "version": 1,
  "actualizado": "2026-12-27",
  "negocio": {
    "telefonos": ["+53 59515990", "+53 58285871"],
    "aviso": "Nuevo local en Calle Castillo, frente a la Casa Rusa",
    "tasas": { "USD": 960, "EUR": 1000, "Zelle": 900 },
    "horario": { "semana": [8, 19], "domingo": [8, 17] },
    "locales": [
      { "nombre": "Avenida 52", "direccion": "Avenida 52 (Argüelles) n.º 3308, entre 33 y 35, Cienfuegos", "mapa": "https://maps.app.goo.gl/RYwbeAkhFFRGSYPV7" },
      { "nombre": "Calle Castillo", "direccion": "Calle Castillo (Avenida 62), frente a la Casa Rusa, Cienfuegos", "mapa": "https://www.google.com/maps/search/?api=1&query=22.1483471,-80.4471952" }
    ]
  },
  "categorias": [
    { "id": "bebidas", "nombre": "Bebidas", "nota": "Cerveza, agua y refresco por caja o blíster" },
    { "id": "despensa", "nombre": "Despensa", "nota": "Lo que no puede faltar en la cocina" },
    { "id": "dulces", "nombre": "Dulces y meriendas", "nota": "Para la escuela, la visita y el antojo" },
    { "id": "cuidado", "nombre": "Bebé y cuidado personal", "nota": "Precios por paquete, con mínimo de compra" },
    { "id": "construccion", "nombre": "Construcción y combustible", "nota": "Cemento por saco y diésel por litro" }
  ],
  "productos": [
    { "id": "cerveza-cristal-lata", "nombre": "Cerveza Cristal", "detalle": "Lata verde, la clásica", "cat": "bebidas", "img": ["assets/productos/cerveza-cristal-lata.webp", "assets/productos/cerveza-cristal-lata-2.webp"], "precio": 870, "modo": "unidad", "unidad": "lata", "bulto": "caja", "porBulto": 24, "min": 1, "oferta": true, "estado": "disponible", "adultos": true },
    { "id": "cerveza-cristal-extra", "nombre": "Cerveza Cristal Extra", "detalle": "Lata blanca", "cat": "bebidas", "img": ["assets/productos/cerveza-cristal-extra.webp", "assets/productos/cerveza-cristal-extra-2.webp"], "precio": 780, "modo": "unidad", "unidad": "lata", "bulto": "caja", "porBulto": 24, "min": 1, "estado": "disponible", "adultos": true },
    { "id": "agua-500ml", "nombre": "Agua Ciego Montero, botella pequeña", "detalle": "Agua mineral natural", "cat": "bebidas", "img": ["assets/productos/agua-500ml.webp"], "precio": 260, "modo": "unidad", "unidad": "botella", "bulto": "blíster", "porBulto": 12, "min": 1, "estado": "disponible" },
    { "id": "agua-1500ml", "nombre": "Agua Ciego Montero 1,5 L", "detalle": "Agua mineral natural", "cat": "bebidas", "img": ["assets/productos/agua-1500ml.webp"], "precio": 490, "modo": "unidad", "unidad": "botella", "bulto": "blíster", "porBulto": 6, "min": 1, "estado": "disponible" },
    { "id": "agua-5l", "nombre": "Porrón Ciego Montero 5 L", "detalle": "Agua mineral natural", "cat": "bebidas", "img": ["assets/productos/agua-5l.webp"], "precio": 1300, "modo": "unidad", "unidad": "porrón", "bulto": "blíster", "porBulto": 2, "min": 1, "estado": "disponible" },
    { "id": "koctelazzo", "nombre": "Koctelazzo tomate y almeja", "detalle": "Botella de 473 ml", "cat": "bebidas", "img": ["assets/productos/koctelazzo.webp"], "precio": 1700, "modo": "unidad", "unidad": "botella", "bulto": "caja", "porBulto": 24, "min": 1, "estado": "disponible" },
    { "id": "concentrado-cola", "nombre": "Concentrado de refresco, sabor cola", "detalle": "Ciego Montero, caja de 20 litros", "cat": "bebidas", "img": ["assets/productos/concentrado-cola.webp", "assets/productos/concentrado-cola-2.webp"], "precio": 27000, "modo": "bulto", "unidad": "caja", "bulto": "caja", "porBulto": 1, "min": 1, "estado": "disponible" },
    { "id": "granita-pinata", "nombre": "Granita Piñata Coracan 1 kg", "detalle": "Refresco instantáneo con azúcar. Rinde 9 litros. Naranja, fresa, limón o piña colada", "cat": "bebidas", "img": ["assets/productos/granita-pinata.webp"], "precio": 4200, "modo": "bulto", "unidad": "bolsa", "bulto": "bolsa", "porBulto": 1, "min": 1, "estado": "disponible" },
    { "id": "suprema-pinata", "nombre": "Suprema Piñata Coracan 1 kg", "detalle": "Granita para dispensadores con azúcar. Rinde 12 litros. Naranja, melocotón o melón", "cat": "bebidas", "img": ["assets/productos/suprema-pinata.webp"], "precio": 4280, "modo": "bulto", "unidad": "bolsa", "bulto": "bolsa", "porBulto": 1, "min": 1, "estado": "disponible" },

    { "id": "aceite-abrilsem", "nombre": "Aceite de soya Abrilsem 1 L", "detalle": "Botella de 1 litro", "cat": "despensa", "img": ["assets/productos/aceite-abrilsem.webp"], "precio": 2700, "usd": 2.7, "modo": "unidad", "unidad": "botella", "bulto": "caja", "porBulto": 15, "min": 1, "oferta": true, "estado": "disponible" },
    { "id": "huevos", "nombre": "Huevos por filé", "detalle": "Precio a partir de 10 filés", "cat": "despensa", "img": ["assets/productos/huevos.webp", "assets/productos/huevos-2.webp"], "precio": 5200, "modo": "bulto", "unidad": "filé", "bulto": "filé", "porBulto": 1, "min": 10, "estado": "disponible", "ref": true },
    { "id": "macarrones-so-cheezy", "nombre": "Macarrones con queso So Cheezy", "detalle": "Cajita de 206 g", "cat": "despensa", "img": ["assets/productos/macarrones-so-cheezy.webp", "assets/productos/macarrones-so-cheezy-2.webp"], "precio": 24000, "modo": "bulto", "unidad": "cajita", "bulto": "caja", "porBulto": 24, "min": 1, "estado": "disponible" },
    { "id": "lasana-mantias", "nombre": "Pasta para lasaña Mantia's", "detalle": "Láminas secas", "cat": "despensa", "img": ["assets/productos/lasana-mantias.webp", "assets/productos/lasana-mantias-2.webp"], "precio": 32590, "modo": "bulto", "unidad": "paquete", "bulto": "caja", "porBulto": 12, "min": 1, "estado": "disponible" },
    { "id": "ketchup-kurtz", "nombre": "Kétchup Kurtz", "detalle": "Botella de mesa", "cat": "despensa", "img": ["assets/productos/ketchup-kurtz.webp"], "precio": 33350, "modo": "bulto", "unidad": "botella", "bulto": "caja", "porBulto": 16, "min": 1, "estado": "disponible" },
    { "id": "mostaza-kurtz", "nombre": "Mostaza amarilla Kurtz", "detalle": "Botella dosificadora", "cat": "despensa", "img": ["assets/productos/mostaza-kurtz.webp"], "precio": 22120, "modo": "bulto", "unidad": "botella", "bulto": "caja", "porBulto": 12, "min": 1, "oferta": true, "estado": "disponible" },

    { "id": "galletas-napolitanas", "nombre": "Galletas Napolitanas de chocolate", "detalle": "Gaufrette de 200 g", "cat": "dulces", "img": ["assets/productos/galletas-napolitanas.webp", "assets/productos/galletas-napolitanas-2.webp"], "precio": 22840, "modo": "bulto", "unidad": "paquete", "bulto": "caja", "porBulto": 20, "min": 1, "estado": "disponible" },
    { "id": "galletas-megadoo", "nombre": "Galletas MegaDoo", "detalle": "Malvavisco con cobertura de chocolate. Estuche de 240 g con 8 paquetes", "cat": "dulces", "img": ["assets/productos/galletas-megadoo.webp"], "precio": 20960, "modo": "bulto", "unidad": "estuche", "bulto": "caja", "porBulto": 12, "min": 1, "estado": "disponible" },
    { "id": "pudin-delight", "nombre": "Pudín Pudding Delight", "detalle": "Vainilla o chocolate", "cat": "dulces", "img": ["assets/productos/pudin-delight.webp", "assets/productos/pudin-delight-2.webp"], "precio": 24800, "modo": "bulto", "unidad": "unidad", "bulto": "caja", "porBulto": 48, "min": 1, "estado": "disponible" },
    { "id": "pure-manzana-fairhill", "nombre": "Puré de manzana Fairhill Farms", "detalle": "Vasitos individuales, sabor original", "cat": "dulces", "img": ["assets/productos/pure-manzana-fairhill.webp", "assets/productos/pure-manzana-fairhill-2.webp"], "precio": 35000, "modo": "bulto", "unidad": "vasito", "bulto": "caja", "porBulto": 72, "min": 1, "estado": "disponible" },
    { "id": "gelatina-coracan", "nombre": "Gelatina Coracan 1 kg", "detalle": "Con azúcar. Rinde 6 litros. Fresa, piña, melocotón o cóctel", "cat": "dulces", "img": ["assets/productos/gelatina-coracan.webp", "assets/productos/gelatina-coracan-2.webp"], "precio": 4700, "modo": "bulto", "unidad": "bolsa", "bulto": "bolsa", "porBulto": 1, "min": 1, "estado": "disponible" },

    { "id": "panales-tb-kids", "nombre": "Pañales TB Kids Premium", "detalle": "Pregunta por las tallas disponibles", "cat": "cuidado", "img": ["assets/productos/panales-tb-kids.webp"], "precio": 2400, "modo": "bulto", "unidad": "paquete", "bulto": "paquete", "porBulto": 1, "min": 10, "estado": "disponible" },
    { "id": "panales-fleco-m", "nombre": "Pañales Fleco, talla M", "detalle": "Desechables para bebé, paquete de 60", "cat": "cuidado", "img": ["assets/productos/panales-fleco-m.webp"], "precio": 10080, "modo": "bulto", "unidad": "paquete", "bulto": "paquete", "porBulto": 1, "min": 5, "estado": "disponible" },
    { "id": "panales-fleco-xl", "nombre": "Pañales Fleco, talla XL", "detalle": "Desechables para bebé, paquete de 60", "cat": "cuidado", "img": ["assets/productos/panales-fleco-xl.webp"], "precio": 11200, "modo": "bulto", "unidad": "paquete", "bulto": "paquete", "porBulto": 1, "min": 5, "estado": "disponible" },
    { "id": "panales-adulto-tb-care", "nombre": "Pañales de adulto TB Care Premium", "detalle": "Unisex, talla M, paquete de 10", "cat": "cuidado", "img": ["assets/productos/panales-adulto-tb-care.webp"], "precio": 7400, "modo": "bulto", "unidad": "paquete", "bulto": "paquete", "porBulto": 1, "min": 6, "estado": "disponible" },
    { "id": "almohadillas-tb-care", "nombre": "Almohadillas sanitarias TB Care", "detalle": "Clásica, paquete de 10", "cat": "cuidado", "img": ["assets/productos/almohadillas-tb-care.webp"], "precio": 860, "modo": "bulto", "unidad": "paquete", "bulto": "paquete", "porBulto": 1, "min": 12, "estado": "disponible" },

    { "id": "cemento-perlagris", "nombre": "Cemento Perlagris Especial Eco", "detalle": "Uso general, saco de 40 kg", "cat": "construccion", "img": ["assets/productos/cemento-perlagris.webp", "assets/productos/cemento-perlagris-2.webp"], "precio": 13500, "modo": "bulto", "unidad": "saco", "bulto": "saco", "porBulto": 1, "min": 1, "estado": "disponible" },

    { "id": "diesel", "nombre": "Diésel", "detalle": "Disponible en almacén. Pagando por transferencia, unos 2 700 CUP", "cat": "construccion", "img": ["assets/productos/diesel.webp"], "precio": 2400, "usd": 2.45, "modo": "bulto", "unidad": "litro", "bulto": "litro", "porBulto": 1, "min": 1, "estado": "disponible", "ref": true }

  ]
};
