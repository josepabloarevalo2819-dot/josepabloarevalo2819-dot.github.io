// Datos compartidos por el home y las páginas de proyecto (textos aprobados en la Fase 1)
window.PORTAFOLIO = {
  ideas: [
    // Nombres en el idioma del cliente: lo que pide («un logo», «lo de redes»), no el término del oficio
    { id: 'idea-marca', n: '01', short: 'Logos', name: 'Logos y marcas', c: 'var(--c-qubik)',
      lede: 'Un logo con sus colores y reglas de uso, listo para la fachada, el empaque y las redes.',
      projects: ['qubik', 'minecode', 'cocolution'] },
    { id: 'idea-eventos', n: '02', short: 'Eventos', name: 'Campañas para eventos', c: 'var(--c-nationals)',
      lede: 'Torneos, ferias y lanzamientos con imagen propia, del primer anuncio a la boleta de entrada.',
      projects: ['nationals', 'jinetes'] },
    { id: 'idea-contenido', n: '03', short: 'Redes', name: 'Redes y publicidad', c: 'var(--c-lusso)',
      lede: 'Posts, catálogos y vallas pensados para vender.',
      projects: ['lusso', 'luna', 'rave'] },
  ],
  // next: el proyecto que sigue, elegido para que su color contraste con el actual (tono opuesto o claro/oscuro).
  // El orden recorre los ocho y vuelve al inicio.
  projects: {
    qubik: { name: 'Qubik Timer', tipo: 'Cliente', rol: 'Identidad visual', c: '--c-qubik', bg: '--bg-qubik', img: 'qubik-01', next: 'jinetes', titular: 'Un cubo y dos manos: la marca de un cronómetro.' },
    minecode: { name: 'Mine Code', tipo: 'Proyecto de autor', rol: 'Lettering e identidad', c: '--c-minecode', bg: '--bg-minecode', img: 'minecode-06', next: 'nationals', titular: 'Una marca de audio dibujada a mano.' },
    cocolution: { name: 'Cocolution', tipo: 'Proyecto de autor', rol: 'Identidad visual', c: '--c-coco', bg: '--bg-coco', light: true, img: 'cocolution-05', next: 'rave', titular: 'El coco como letra.' },
    nationals: { name: 'Colombian Nationals 2025', tipo: 'Cliente', rol: 'Identidad visual completa', c: '--c-nationals', bg: '--bg-nationals', img: 'torneo-01', next: 'lusso', titular: 'La identidad del campeonato nacional de speedcubing.' },
    jinetes: { name: 'Jinetes', tipo: 'Proyecto de autor', rol: 'Campaña de lanzamiento', c: '--c-jinetes', bg: '--bg-jinetes', img: 'jinetes-flyer', next: 'minecode', titular: 'El lanzamiento de una marca de motocicletas.' },
    lusso: { name: 'Zulher / Lusso', tipo: 'Cliente', rol: 'Diseño gráfico', c: '--c-lusso', bg: '--bg-lusso', img: 'lusso-01', next: 'cocolution', titular: 'Toda la línea de productos, en el celular del cliente.' },
    luna: { name: 'Luna Gelato', tipo: 'Proyecto de autor', rol: 'Contenido para redes y web', c: '--c-luna', bg: '--bg-luna', light: true, img: 'luna-carrusel-2', next: 'qubik', titular: 'Tres sabores nuevos, un carrusel.' },
    rave: { name: 'Rave Energy', tipo: 'Proyecto de autor', rol: 'Publicidad exterior', c: '--c-rave', bg: '--bg-rave', img: 'rave-mupi', next: 'luna', titular: 'Una explosión de color que se lee a distancia.' },
  },
  // Cierre de cada página de proyecto, según su categoría
  closers: { 'idea-marca': '¿Tu marca necesita una identidad así?', 'idea-eventos': '¿Tu evento necesita una identidad así?', 'idea-contenido': '¿Necesitas piezas que vendan así?' },
  // Casos: secciones de cada página de proyecto (proyecto.js) y del PDF (pdf/portafolio.html).
  // <mark>: la frase clave del caso; en la web se selecciona con el color del proyecto al leerla.
  cases: {
    qubik: {
      lead: 'Identidad visual para un cronómetro web de speedcubing.',
      meta: [['Rol', 'Identidad visual y manual'], ['Entregables', 'Logotipo, isotipo, retícula, paleta y versiones'], ['Cliente', 'Desarrollador de Qubik Timer']],
      hero: ['qubik-01', 'Portada del manual de identidad de Qubik Timer'], heroWide: true,
      sections: [
        { type: 'text', label: 'Concepto', text: 'Un cubo, por sí solo, identifica a cualquier marca de speedcubing. Qubik es un cronómetro, así que el símbolo debía asociarse al tiempo. El isotipo integra <mark>dos manos sobre el cubo y un botón de inicio en su centro</mark>, el gesto con el que comienza cada intento.' },
        { type: 'wide', items: [['qubik-02', 'Un cubo que se enciende: el isotipo y sus partes']] },
        { type: 'grid', title: 'Construcción y sistema', text: 'Cada arista se apoya en una retícula isométrica de 30°, lo que permite reconstruir el logotipo con precisión a cualquier escala. La paleta se limita a tres colores y cuatro combinaciones aprobadas.', cols: 2, land: true,
          items: [['qubik-03', 'Retícula del isotipo'], ['qubik-04', 'Construcción del logotipo'], ['qubik-06', 'Versiones horizontal y vertical'], ['qubik-07', 'Versión extendida y monograma'], ['qubik-09', 'Paleta y combinaciones de color'], ['qubik-10', 'Versiones cromáticas']] },
      ],
    },
    minecode: {
      lead: 'Identidad para una marca de audífonos inalámbricos, con logotipo en lettering.',
      meta: [['Disciplina', 'Logotipo y lettering'], ['Piezas', 'Manual de marca, cartel y posts'], ['Tipo', 'Proyecto de autor']],
      hero: ['minecode-06', 'Logotipo de Mine Code'], heroWide: true,
      sections: [
        { type: 'text', label: 'Concepto', text: 'Mine Code vende sonido, y el logotipo debía transmitirlo antes de leerse. <mark>La «O» se convierte en un auricular</mark> y el resto de las letras se extiende como una onda. Ese mismo trazo se usa después para escribir los mensajes de la marca.' },
        { type: 'grid', title: 'Del boceto a la marca', text: 'El lettering parte de bocetos a lápiz. En la vectorización se ajustaron las curvas hasta lograr un logotipo que funciona en positivo, en negativo y en tamaño de ícono.', cols: 2, land: true,
          items: [['minecode-05', 'Bocetos del lettering'], ['minecode-09', 'Formas de uso: positivo, negativo y principal']] },
        { type: 'grid', title: 'Cartel y redes', text: 'Las frases de campaña usan el trazo del logotipo, de modo que la marca se reconoce incluso en las piezas donde el logo no aparece.', cols: 4, stagger: true,
          items: [['minecode-cartel', 'Cartel'], ['minecode-pieza-1', 'El código es tuyo'], ['minecode-pieza-2', 'Your music, your way'], ['minecode-pieza-3', 'Escucha diferente']] },
      ],
    },
    cocolution: {
      lead: 'Imagotipo para una marca de aceite de coco natural.',
      meta: [['Disciplina', 'Imagotipo y aplicaciones'], ['Piezas', 'Retícula, variaciones y empaque'], ['Tipo', 'Proyecto de autor']],
      hero: ['cocolution-01', 'Imagotipo de Cocolution'], heroWide: true,
      sections: [
        { type: 'text', label: 'Concepto', text: 'La marca vende un solo producto, fácil de reconocer, así que el símbolo podía surgir del propio nombre. <mark>El coco partido reemplaza las «O»</mark> y el nombre funciona como logotipo completo. Una paleta de tonos cálidos refuerza el origen natural del aceite.' },
        { type: 'grid', title: 'Construcción', text: 'La retícula define las proporciones del imagotipo, y de ella se derivan las variaciones para cada tipo de fondo.', cols: 2, land: true,
          items: [['cocolution-03', 'Retícula del imagotipo'], ['cocolution-04', 'Variaciones']] },
        { type: 'wide', title: 'Aplicaciones', text: 'En la etiqueta, el coco partido se identifica antes de leer el nombre.', items: [['cocolution-05', 'Aplicaciones de la marca']] },
      ],
    },
    nationals: {
      lead: 'Identidad visual del Campeonato Nacional de Speedcubing 2025, desarrollada a partir del concepto «Reto Cafetero».',
      meta: [['Rol', 'Dirección de la identidad visual'], ['Piezas', 'Redes, impresos, pendones y kit'], ['Sede', 'Coliseo Menor · Pereira']],
      hero: ['torneo-01', 'Afiche principal de Colombian Nationals 2025'],
      stats: [['150', 'Competidores inscritos'], ['15–17', 'Noviembre de 2025'], ['3 días', 'De competencia']],
      sections: [
        { type: 'text', label: 'Concepto', text: 'El campeonato se celebró en Pereira y la identidad debía reflejar la región. <mark>La figura del Reto Cafetero se construyó con piezas de cubo Rubik</mark>, sobre una paleta tomada de los tonos del café. El sistema se adaptó a publicaciones, pendones y a la camiseta oficial de los competidores.' },
        { type: 'reel', title: 'Campaña en redes', text: 'Cinco anuncios sobre una misma plantilla, del cambio de horario al número de inscritos, para que la comunidad identificara el torneo en su feed.',
          items: [['torneo-02', 'Nuevo horario'], ['torneo-03', 'Cuenta regresiva'], ['torneo-04', 'Kit de bienvenida'], ['torneo-05', 'Patrocinador principal'], ['torneo-06', '150 competidores']] },
        { type: 'grid', title: 'Clasificatorias y copa de regiones', text: 'Las reglas de clasificación y las llaves concentran mucha información. Los titulares con textura y alto contraste dan prioridad a las fechas y las cifras.', cols: 3, stagger: true,
          items: [['torneo-07', 'Clasificados All Stars'], ['torneo-08', 'Reglas de clasificación'], ['torneo-09', 'Copa de regiones']] },
      ],
    },
    jinetes: {
      lead: 'Campaña de lanzamiento para una marca de motocicletas premium en Colombia.',
      meta: [['Disciplina', 'Campaña de lanzamiento'], ['Piezas', 'Flyer, historia e invitación'], ['Tipo', 'Proyecto de autor']],
      hero: ['jinetes-flyer', 'Flyer del lanzamiento de Jinetes'],
      sections: [
        { type: 'text', label: 'Concepto', text: 'Una marca premium que llega al país debe transmitir valor desde el primer anuncio. La paleta se redujo a negro carbono, acero y rojo, y toda la campaña se construye sobre <mark>una sola frase, «Domina cualquier terreno»</mark>. La invitación va numerada para reforzar la exclusividad del evento.' },
        { type: 'grid', title: 'Las piezas del lanzamiento', cols: 2, stagger: true,
          items: [['jinetes-historia', 'Historia para Instagram'], ['jinetes-boleta', 'Invitación numerada']] },
      ],
    },
    lusso: {
      lead: 'Catálogo digital y piezas para Instagram de una fábrica de colchones y muebles.',
      meta: [['Rol', 'Diseño gráfico'], ['Cliente', 'Zulher / Lusso, Manizales'], ['Formato', '1080 × 1920 px · 1080 × 1350 px']],
      hero: ['lusso-01', 'Post del colchón Doble Pillow Ortopédico D26 de Lusso'],
      stats: [['37', 'Páginas de catálogo'], ['7', 'Secciones de producto'], ['5', 'Piezas para Instagram']],
      sections: [
        { type: 'text', label: 'Concepto', text: 'El catálogo está pensado para consultarse desde el celular. Se organizó en formato vertical por líneas de producto, con <mark>una ficha que ubica medidas, colores y garantía siempre en el mismo lugar</mark>, lo que facilita comparar modelos. Las piezas para Instagram parten de esa misma ficha.' },
        { type: 'catalog', title: 'Catálogo digital',
          all: true, items: [['catalogo-01', 'Portada'], ['catalogo-02', 'Presentación de la marca'], ['catalogo-03', 'Contacto y dirección'], ['catalogo-04', 'Venta al detal y por mayor'], ['catalogo-05', 'Métodos de pago y envío'], ['catalogo-06', 'Separador: Colchones'], ['catalogo-07', 'Doble Pillow Resortado Pocket'], ['catalogo-08', 'Doble Pillow Ortopédico D26'], ['catalogo-09', 'Doble Pillow Resortado D26'], ['catalogo-10', 'Semi Ortopédico D20'], ['catalogo-11', 'Semi Ortopédico D23'], ['catalogo-12', 'Resortado'], ['catalogo-13', 'Anatómico Ortopédico D26'], ['catalogo-14', 'Separador: Espaldares'], ['catalogo-15', 'Modelos de espaldar'], ['catalogo-16', 'Separador: Base camas'], ['catalogo-17', 'Base cama canapé'], ['catalogo-18', 'Base cama nido'], ['catalogo-19', 'Separador: Combos'], ['catalogo-20', 'Combo Nube y Doble Pillow'], ['catalogo-21', 'Combo Nube, Doble Pillow y Nube'], ['catalogo-22', 'Combo con espaldar De Lujo'], ['catalogo-23', 'Combo Nube y Doble Pillow'], ['catalogo-24', 'Combo con espaldar capitoneado'], ['catalogo-25', 'Combo capitoneado'], ['catalogo-26', 'Combo Nube'], ['catalogo-27', 'Combo anatómico'], ['catalogo-28', 'Obsequio por combo'], ['catalogo-29', 'Separador: Muebles'], ['catalogo-30', 'Sofá alemán portavasos'], ['catalogo-31', 'Sofá alemán portavasos'], ['catalogo-32', 'Sofá alemán brazos extraíbles'], ['catalogo-33', 'Sofá alemán entero'], ['catalogo-34', 'Sofá alemán'], ['catalogo-35', 'Sofá entero'], ['catalogo-36', 'Puff baúl'], ['catalogo-37', 'Cierre del catálogo']] },
        { type: 'grid', title: 'Piezas para Instagram', text: 'Una plantilla común para toda la línea de colchones. Al cambiar solo la fotografía y los datos, el feed conserva una imagen ordenada.', cols: 5,
          items: [['lusso-01', 'Doble Pillow Ortopédico'], ['lusso-02', 'Anatómico'], ['lusso-03', 'Resortado'], ['lusso-04', 'Cassata'], ['lusso-05', 'Semi Ortopédico']] },
        { type: 'notes', items: [['Producto al centro', 'Cada colchón protagoniza su publicación sobre el azul de la marca.'], ['Tres datos clave', 'Altura, garantía y beneficio, con íconos propios legibles en el feed.'], ['Llamado directo', 'WhatsApp, crédito y envío gratis al cierre de cada pieza.']] },
      ],
    },
    luna: {
      lead: 'Lanzamiento de tres sabores para una heladería artesanal: lavanda, frutos rojos y pistacho.',
      meta: [['Disciplina', 'Contenido para redes y web'], ['Piezas', 'Carrusel de 3 posts y banner web'], ['Tipo', 'Proyecto de autor']],
      hero: ['luna-carrusel-1', 'Primer post del carrusel de Luna Gelato'],
      sections: [
        { type: 'text', label: 'Concepto', text: 'Cada sabor tiene un color propio, y los nombres se escribieron en una caligrafía manual que transmite <mark>un producto hecho en casa</mark>. El carrusel se lee en orden al deslizar y cierra con la invitación a visitar la tienda.' },
        { type: 'grid', title: 'El carrusel', cols: 3,
          items: [['luna-carrusel-1', 'Antojo'], ['luna-carrusel-2', 'Opciones'], ['luna-carrusel-3', 'Invitación a la tienda']] },
        { type: 'wide', title: 'Banner web', text: 'La campaña adaptada a formato horizontal para el sitio web de la heladería.', items: [['luna-banner', 'Banner web «Nuevos sabores»']] },
      ],
    },
    rave: {
      lead: 'Publicidad exterior para una bebida energizante.',
      meta: [['Disciplina', 'Publicidad exterior'], ['Piezas', 'Mupi y valla'], ['Tipo', 'Proyecto de autor']],
      hero: ['rave-mupi', 'Mupi de Rave Energy: «Una explosión de energía»'], heroWide: true,
      sections: [
        { type: 'text', label: 'Concepto', text: 'Una valla se observa durante pocos segundos. Por eso el mensaje se reduce al mínimo, <mark>el producto ocupa el centro</mark> y el color se distingue a distancia.' },
        { type: 'wide', title: 'Valla', text: '«Potencia tu día» en formato horizontal para vía, con el producto a gran escala.', items: [['rave-valla-01', 'Valla de Rave Energy: «Potencia tu día»']] },
      ],
    },
  },
};
