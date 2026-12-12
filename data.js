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
      lead: 'Qubik Timer es un cronómetro web para speedcubers. Necesitaba una marca que se distinguiera en una comunidad donde casi todos usan el cubo como símbolo.',
      meta: [['Cliente', 'Desarrollador de Qubik Timer'], ['Entregables', 'Logotipo, isotipo, paleta y manual de identidad'], ['Sistema', 'Retícula isométrica de 30° y tres colores']],
      hero: ['qubik-01', 'Portada del manual de identidad de Qubik Timer'], heroWide: true,
      sections: [
        { type: 'text', label: 'Concepto', head: 'El gesto con el que empieza <mark>cada intento</mark>.', text: 'Un cubo, por sí solo, identifica a cualquier marca de speedcubing, y Qubik necesitaba hablar del tiempo. El isotipo pone dos manos sobre el cubo y un botón de inicio en su centro. Cualquier competidor reconoce esa posición antes de leer el nombre.' },
        { type: 'wide', items: [['qubik-02', 'Un cubo que se enciende: el isotipo y sus partes']] },
        { type: 'grid', title: 'Construcción y sistema', text: 'Cada arista se apoya en una retícula isométrica de 30°, lo que permite reconstruir el logotipo con precisión a cualquier escala. La paleta se limita a tres colores y cuatro combinaciones aprobadas.', cols: 2, land: true,
          items: [['qubik-03', 'Retícula del isotipo'], ['qubik-04', 'Construcción del logotipo'], ['qubik-06', 'Versiones horizontal y vertical'], ['qubik-07', 'Versión extendida y monograma'], ['qubik-09', 'Paleta y combinaciones de color'], ['qubik-10', 'Versiones cromáticas']] },
      ],
    },
    minecode: {
      lead: 'Una marca de audífonos inalámbricos necesitaba un logotipo que comunicara sonido sin depender de un ícono aparte y que funcionara igual en un cartel que en el perfil de una red social.',
      meta: [['Entregables', 'Lettering, manual de marca, cartel y posts'], ['Proceso', 'Bocetos a lápiz y vectorización'], ['Versiones', 'Positivo, negativo y tamaño de ícono']],
      hero: ['minecode-06', 'Logotipo de Mine Code'], heroWide: true,
      sections: [
        { type: 'text', label: 'Concepto', head: 'La «O» es <mark>un auricular</mark>.', text: 'El nombre se lee y se escucha al mismo tiempo. El resto de las letras se extiende como una onda, y ese trazo se convierte en la caligrafía de la marca para escribir sus mensajes.' },
        { type: 'grid', title: 'Del boceto a la marca', text: 'El lettering parte de bocetos a lápiz. En la vectorización se ajustaron las curvas hasta lograr un logotipo que funciona en positivo, en negativo y en tamaño de ícono.', cols: 2, land: true,
          items: [['minecode-05', 'Bocetos del lettering'], ['minecode-09', 'Formas de uso: positivo, negativo y principal']] },
        { type: 'grid', title: 'Cartel y redes', text: 'Las frases de campaña usan el trazo del logotipo, de modo que la marca se reconoce incluso en las piezas donde el logo no aparece.', cols: 4, stagger: true,
          items: [['minecode-cartel', 'Cartel'], ['minecode-pieza-1', 'El código es tuyo'], ['minecode-pieza-2', 'Your music, your way'], ['minecode-pieza-3', 'Escucha diferente']] },
      ],
    },
    cocolution: {
      lead: 'Una marca de aceite de coco natural, con un solo producto, necesitaba un nombre que bastara para reconocerla en el estante.',
      meta: [['Entregables', 'Imagotipo, retícula, variaciones y etiqueta'], ['Variaciones', 'Una para cada tipo de fondo'], ['Paleta', 'Tonos cálidos tomados del coco']],
      hero: ['cocolution-01', 'Imagotipo de Cocolution'], heroWide: true,
      sections: [
        { type: 'text', label: 'Concepto', head: 'El coco partido ocupa <mark>el lugar de las «O»</mark>.', text: 'Con un solo producto, el símbolo podía salir del propio nombre, y así el nombre funciona como logotipo completo. La paleta cálida refuerza el origen natural del aceite.' },
        { type: 'grid', title: 'Construcción', text: 'La retícula define las proporciones del imagotipo, y de ella se derivan las variaciones para cada tipo de fondo.', cols: 2, land: true,
          items: [['cocolution-03', 'Retícula del imagotipo'], ['cocolution-04', 'Variaciones']] },
        { type: 'wide', title: 'Aplicaciones', text: 'En la etiqueta, el coco partido se identifica antes de leer el nombre.', items: [['cocolution-05', 'Aplicaciones de la marca']] },
      ],
    },
    nationals: {
      lead: 'La organización del campeonato nacional necesitaba una identidad propia de Pereira, capaz de sostener semanas de anuncios en redes y de llegar a pendones, kit y camiseta sin perder coherencia.',
      meta: [['Rol', 'Dirección de la identidad visual'], ['Entregables', 'Redes, impresos, pendones, kit y camiseta'], ['Sede', 'Coliseo Menor · Pereira']],
      hero: ['torneo-01', 'Afiche principal de Colombian Nationals 2025'],
      stats: [['150', 'Competidores inscritos'], ['15–17', 'Noviembre de 2025'], ['3 días', 'De competencia']],
      sections: [
        { type: 'text', label: 'Concepto', head: 'El Reto Cafetero, armado con <mark>piezas de cubo</mark>.', text: 'El torneo se jugó en el Eje Cafetero y la identidad debía sentirse de la región. La figura se construyó con piezas de cubo Rubik sobre una paleta tomada de los tonos del café, y ese mismo sistema se adaptó a publicaciones, pendones y la camiseta oficial.' },
        { type: 'reel', title: 'Campaña en redes', text: 'Cinco anuncios sobre una misma plantilla, del cambio de horario al número de inscritos, para que la comunidad identificara el torneo en su feed.',
          items: [['torneo-02', 'Nuevo horario'], ['torneo-03', 'Cuenta regresiva'], ['torneo-04', 'Kit de bienvenida'], ['torneo-05', 'Patrocinador principal'], ['torneo-06', '150 competidores']] },
        { type: 'grid', title: 'Clasificatorias y copa de regiones', text: 'Las reglas de clasificación y las llaves concentran mucha información. Los titulares con textura y alto contraste dan prioridad a las fechas y las cifras.', cols: 3, stagger: true,
          items: [['torneo-07', 'Clasificados All Stars'], ['torneo-08', 'Reglas de clasificación'], ['torneo-09', 'Copa de regiones']] },
      ],
    },
    jinetes: {
      lead: 'Una marca de motocicletas premium llega a Colombia y presenta sus modelos en un evento por invitación. La campaña debía transmitir exclusividad desde el primer anuncio hasta la entrada.',
      meta: [['Entregables', 'Flyer, historia para Instagram e invitación'], ['Evento', 'El Primer Recorrido · Manizales'], ['Paleta', 'Negro carbono, acero y rojo']],
      hero: ['jinetes-flyer', 'Flyer del lanzamiento de Jinetes'],
      sections: [
        { type: 'text', label: 'Concepto', head: 'Toda la campaña cabe en <mark>una sola frase</mark>.', text: '«Domina cualquier terreno» guía cada pieza, y la paleta se limita a tres colores para que la marca se vea sobria y de alta gama. La invitación va numerada para que cada asistente sienta que tiene un lugar reservado.' },
        { type: 'grid', title: 'Las piezas del lanzamiento', text: 'La historia anuncia el evento en Instagram y la invitación numerada lo confirma en la mano de cada asistente.', cols: 2, stagger: true,
          items: [['jinetes-historia', 'Historia para Instagram'], ['jinetes-boleta', 'Invitación numerada']] },
      ],
    },
    lusso: {
      lead: 'Zulher / Lusso fabrica colchones y muebles en Manizales. Necesitaba mostrar toda su línea a clientes que consultan y compran desde el celular.',
      meta: [['Rol', 'Diseño gráfico y diagramación'], ['Entregables', 'Catálogo digital y piezas para Instagram'], ['Formato', '1080 × 1920 px · 1080 × 1350 px']],
      hero: ['catalogo-01', 'Portada del catálogo digital de Zulher / Lusso'],
      stats: [['37', 'Páginas de catálogo'], ['7', 'Secciones de producto'], ['5', 'Piezas para Instagram']],
      sections: [
        { type: 'text', label: 'Concepto', head: 'Una ficha que siempre está <mark>en el mismo lugar</mark>.', text: 'El catálogo se organizó por líneas de producto, en formato vertical. Medidas, colores y garantía aparecen siempre en la misma posición, así el cliente compara modelos sin buscar. Las piezas para Instagram parten de esa misma ficha.' },
        { type: 'catalog', title: 'Catálogo digital',
          all: true, items: [['catalogo-01', 'Portada'], ['catalogo-02', 'Presentación de la marca'], ['catalogo-03', 'Contacto y dirección'], ['catalogo-04', 'Venta al detal y por mayor'], ['catalogo-05', 'Métodos de pago y envío'], ['catalogo-06', 'Separador: Colchones'], ['catalogo-07', 'Doble Pillow Resortado Pocket'], ['catalogo-08', 'Doble Pillow Ortopédico D26'], ['catalogo-09', 'Doble Pillow Resortado D26'], ['catalogo-10', 'Semi Ortopédico D20'], ['catalogo-11', 'Semi Ortopédico D23'], ['catalogo-12', 'Resortado'], ['catalogo-13', 'Anatómico Ortopédico D26'], ['catalogo-14', 'Separador: Espaldares'], ['catalogo-15', 'Modelos de espaldar'], ['catalogo-16', 'Separador: Base camas'], ['catalogo-17', 'Base cama canapé'], ['catalogo-18', 'Base cama nido'], ['catalogo-19', 'Separador: Combos'], ['catalogo-20', 'Combo Nube y Doble Pillow'], ['catalogo-21', 'Combo Nube, Doble Pillow y Nube'], ['catalogo-22', 'Combo con espaldar De Lujo'], ['catalogo-23', 'Combo Nube y Doble Pillow'], ['catalogo-24', 'Combo con espaldar capitoneado'], ['catalogo-25', 'Combo capitoneado'], ['catalogo-26', 'Combo Nube'], ['catalogo-27', 'Combo anatómico'], ['catalogo-28', 'Obsequio por combo'], ['catalogo-29', 'Separador: Muebles'], ['catalogo-30', 'Sofá alemán portavasos'], ['catalogo-31', 'Sofá alemán portavasos'], ['catalogo-32', 'Sofá alemán brazos extraíbles'], ['catalogo-33', 'Sofá alemán entero'], ['catalogo-34', 'Sofá alemán'], ['catalogo-35', 'Sofá entero'], ['catalogo-36', 'Puff baúl'], ['catalogo-37', 'Cierre del catálogo']] },
        { type: 'grid', title: 'Piezas para Instagram', text: 'Una plantilla común para toda la línea de colchones. Al cambiar solo la fotografía y los datos, el feed conserva una imagen ordenada.', cols: 5,
          items: [['lusso-01', 'Doble Pillow Ortopédico'], ['lusso-02', 'Anatómico'], ['lusso-03', 'Resortado'], ['lusso-04', 'Cassata'], ['lusso-05', 'Semi Ortopédico']] },
        { type: 'notes', items: [['Producto al centro', 'Cada colchón protagoniza su publicación sobre el azul de la marca.'], ['Tres datos clave', 'Altura, garantía y beneficio, con íconos propios legibles en el feed.'], ['Llamado directo', 'WhatsApp, crédito y envío gratis al cierre de cada pieza.']] },
      ],
    },
    luna: {
      lead: 'Una heladería artesanal lanza tres sabores nuevos y necesitaba anunciarlos con una sola campaña en Instagram y en su sitio web.',
      meta: [['Entregables', 'Carrusel de tres posts y banner web'], ['Sabores', 'Lavanda, frutos rojos y pistacho'], ['Recorrido', 'Antojo, opciones e invitación a la tienda']],
      hero: ['luna-carrusel-1', 'Primer post del carrusel de Luna Gelato'],
      sections: [
        { type: 'text', label: 'Concepto', head: 'Un color para cada sabor, <mark>escrito a mano</mark>.', text: 'Los nombres van en una caligrafía manual que comunica un producto hecho en casa. El carrusel se lee en orden al deslizar y cierra con la invitación a visitar la tienda.' },
        { type: 'grid', title: 'El carrusel', text: 'Tres posts que se leen como una sola historia. El primero despierta el antojo, el segundo presenta los sabores y el tercero lleva a la tienda.', cols: 3,
          items: [['luna-carrusel-1', 'Antojo'], ['luna-carrusel-2', 'Opciones'], ['luna-carrusel-3', 'Invitación a la tienda']] },
        { type: 'wide', title: 'Banner web', text: 'En formato horizontal los tres sabores comparten una sola vista, para quien llega al sitio sin haber visto el carrusel.', items: [['luna-banner', 'Banner web «Nuevos sabores»']] },
      ],
    },
    rave: {
      lead: 'Una bebida energizante necesitaba presencia en la calle, con piezas que se entendieran en los pocos segundos que alguien dedica a mirar una valla.',
      meta: [['Entregables', 'Mupi y valla'], ['Mensajes', '«Una explosión de energía» y «Potencia tu día»'], ['Lectura', 'A distancia y en movimiento']],
      hero: ['rave-mupi', 'Mupi de Rave Energy: «Una explosión de energía»'], heroWide: true,
      sections: [
        { type: 'text', label: 'Concepto', head: 'El producto al centro <mark>y casi nada más</mark>.', text: 'Una valla se observa durante pocos segundos, así que el mensaje se redujo a una frase y el color se eligió para distinguirse a distancia, incluso desde un vehículo en movimiento.' },
        { type: 'wide', title: 'Valla', text: 'En la vía el mensaje baja a tres palabras y la lata crece, para leerse desde el carro sin esfuerzo.', items: [['rave-valla-01', 'Valla de Rave Energy: «Potencia tu día»']] },
      ],
    },
  },
};
