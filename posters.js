// Pósters clicables: rectángulo [x0, y0, x1, y1] en píxeles del render frontal original del escaneo (2400x2000).
// La imagen de la página (pared_completa.jpg, 3800x2580) tiene ese render desplazado (700, 320).
// "id" = apartado. Revisar con la clienta (imagen de referencia con números).
window.LIENZO = {padl: 700, padt: 320, w: 3800, h: 2580};
window.POSTERS = [
  {id: 1, r: [1070, 398, 1335, 768]},   // chica con caballo
  {id: 1, r: [612, 1415, 780, 1545]},   // chica rubia tumbada
  {id: 1, r: [862, 995, 1125, 1280]},   // dibujo de hadas
  {id: 1, r: [958, 752, 1185, 1005]},   // MC Ride
  {id: 1, r: [680, 945, 768, 1135]},    // chica con vestido negro
  {id: 1, r: [1920, 835, 2050, 970]},   // Viper
  {id: 1, r: [1710, 1340, 2000, 1495]}, // grupo (BUY)
  {id: 6, r: [800, 395, 1070, 750]},    // Heavy Metal (rojo)
  {id: 3, r: [215, 1440, 612, 1650]},   // grupo con serpiente
  {id: 3, r: [612, 385, 795, 570]},     // dibujo calavera
  {id: 3, r: [470, 1130, 750, 1310]},   // fábrica de Volkswagen en Dresde
  {id: 5, r: [1292, 1260, 1362, 1335]}, // cara amarilla
  {id: 5, r: [268, 1180, 470, 1450]},   // Girls over 40
  {id: 5, r: [1700, 380, 1890, 640]},   // Skin Flicks
  {id: 2, r: [1520, 1340, 1705, 1520]}, // Per Yngve Ohlin
  {id: 2, r: [1320, 1300, 1520, 1520]}, // ficha policial (mugshot) — confirmar
  {id: 10, r: [1725, 1225, 2000, 1345]},// paisaje desértico
  {id: 10, r: [518, 567, 800, 698]},    // hombre y niño
  {id: 8, r: [1985, 1420, 2175, 1595]}, // Jazz Funk Greats (Throbbing Gristle)
  {id: 8, r: [1455, 828, 1730, 1185]},  // Heavy Metal (azul)
  {id: 8, r: [1115, 1035, 1375, 1285]}, // camiseta negra con logo
  {id: 8, r: [1335, 395, 1700, 612]},   // logo blanco sobre negro
  {id: 11, r: [400, 695, 600, 970]},    // Love & Pop
  {id: 11, r: [465, 1305, 680, 1450]},  // chica en el campo
  {id: 7, r: [1920, 970, 2050, 1225]},  // chicas de blanco
  {id: 7, r: [1375, 1045, 1565, 1300]}, // chicas con pelo rosa
  {id: 4, r: [495, 938, 685, 1138]},    // Natti Nattramn
  {id: 4, r: [355, 1028, 475, 1185]},   // foto en llamas
  {id: 9, r: [2050, 840, 2310, 1235]},  // chica en la cama
  {id: 9, r: [1895, 440, 2155, 835]},   // habitación punk
];
