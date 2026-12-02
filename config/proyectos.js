/* =====================================================================
   ESTRUCTURA Y MEDIA  (los TEXTOS están en config/textos.js)
   Carpeta de media de cada proyecto:  media/<slug>/<archivo>
   media: [archivo, formato, calidad, importancia, zona?]
     formato:  h = horizontal 16:9 · v = vertical 9:16 · s = cuadrado
               w = panorámica (el doble de ancho) · a = A4 vertical
               n = tamaño natural (alto según la imagen, se apilan)
               ANCHOxALTO = proporción exacta de la imagen en píxeles, ocupa todo el ancho (ej. '983x110');
               agrega @6 para media columna (ej. '639x544@6')
     PDF: un archivo .pdf se muestra incrustado dentro del mismo recuadro (ej. ['plano.pdf','a','media',2])
     calidad:  informativa (baja / media / media-alta / alta)
     importancia: 1 = primero; los mayores van después
     zona (solo layout A/B, opcional): 'top' = antes del texto · 'side' = junto al texto · 'bottom' = al final
   Extensiones: .jpg o .jpeg (si una no existe, se prueba la otra), .png, .webp, .mp4 .webm .mov
   Los videos solo se reproducen al presionar play.
   orden:  posición en la página Proyectos (1 = primero)
   layout: 'A' = texto a la izquierda + media a la derecha · 'B' = media grande arriba + texto abajo
   clientes: galerías por cliente (los textos de cada cliente están en textos.js)
   ===================================================================== */
const HERO = 'assets/hero.jpg';   // Inicio: imagen de la derecha (no pertenece a ningún proyecto). La mitad izquierda queda en el color de fondo.
const SKILL_SVG = 'assets/skill_tree.svg';
const SKILL_VISTA = 'cubrir';  // 'completa' = ver todo el árbol al abrir · 'cubrir' = llenar el ancho
const CERT_FESTO = 'assets/certificado-festo.pdf';

/* Flecha PNG (se prueban en orden; si ninguna existe, se usa la flecha de texto) */
const ARROW_FILES = ['assets/arrow.png','assets/arrrow.png'];
/* Giro en grados, según hacia dónde apunte tu PNG (si apunta a la derecha: 0 / -45 / 180) */
const ARROW_ROT = {inicio:0, tarjeta:0, volver:180};

const PROYECTOS = [
{slug:'doblador-de-polos', orden:1, layout:'A', cover:'cover.jpg',
 media:[['https://www.youtube.com/embed/B1Pxn7YkaxA','h','media',1],
        ['https://www.youtube.com/embed/3D-PPTCZfxQ','v','baja',2],
        ['prueba-engranajes-servos,mp4','v','baja',3],
        ['animacion-engranajes.mp4','v','baja',4]]},

{slug:'escenarios-virtuales', orden:5, layout:'A', cover:'3m/vista-general.jpg',
 media:[['blueprint-1.jpg','n','media',1],
        ['blueprint-2.jpg','n','media',2],
        ['blueprint-3.jpg','n','media',3]],
 clientes:[
  {id:'iforex', media:[['iforex/podcast-con-personas.jpg','h','media',1],
         ['iforex/podcast-fondo.jpg','h','media',2]]},
  {id:'3m', media:[['3m/vista-general.jpg','h','media-alta',1],
         ['3m/vista-superior.jpg','h','media-alta',2],
         ['3m/productos.jpg','h','media-alta',3],
         ['3m/muro-columna-1.jpg','h','media',4],
         ['3m/muro-columna-2.jpg','h','media',5],
         ['3m/repisa.jpg','h','media',6]]},
  {id:'scotiabank', media:[['scotiabank/un-expositor.jpg','h','media-alta',1],
         ['scotiabank/dos-expositores.jpg','h','media',2]]},
  {id:'prosegur', media:[['prosegur/vista-general.jpg','h','media-alta',1],
         ['prosegur/vista-2.jpg','h','media',2]]},
  {id:'ondas', media:[['ondas/expositores.jpg','h','media-alta',1],
         ['https://www.youtube.com/embed/TAO8wArjLg0','v','media',2]]}
 ]},

{slug:'arana-robotica', orden:2, layout:'A', cover:'cover.jpg',
 media:[['prueba-movimiento.mp4','h','media',1],
        ['piezas-impresas.jpg','h','media-alta',2],
        ['inventor-arana.mp4','h','baja',3],
        ['inventor-pata.mp4','v','baja',4]]},

{slug:'diagramas-dop', orden:6, layout:'A', cover:'dop-generado.jpg',
 media:[['excel-input.jpg','983x110','baja',1],
        ['dop-generado.jpg','639x544@6','baja',2]]},

{slug:'vivienda-piura', orden:4, layout:'A', cover:'casa-terminada.jpg',
 media:[['casa-terminada.jpg','h','media',1],
        ['plano.pdf','a','media',2],
        ['construccion-terreno.jpg','h','media',4],
        ['analisis-estructural.jpg','h','media',3],
        ['casa-semiterminada.jpg','h','media',5],
        ['columnas.jpg','h','media',6],
        ['cimientos.jpg','h','media',7]]},

{slug:'entorno-clinica', orden:3, layout:'A', cover:'sala-operaciones.jpg',
 media:[['sala-operaciones.jpg','h','alta',1,'top'],
        ['hall-escritorio.jpg','h','media',3,'side'],
        ['hall-pasillo.jpg','h','media',4,'side'],
        ['hall-pasillo-180.jpg','w','media',5,'side'],
        ['hall.jpg','h','alta',2,'bottom']]}
];
