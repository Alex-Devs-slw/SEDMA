const products = [
 {
    id:1,
    name:"V-MOL Shampoo Desincrustante",
    brand:"VONIXX",
    category:"Limpieza General",
     variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 120,
            image: "cat_imgs/v-mol-500ml.jpg"
        },
        {
            id: "1.5L",
            presentation: "1.5 L",
            price: 227,
            image: "cat_imgs/v-mol-1.5l.jpg"
        },
        {
            id: "5L",
            presentation: "5 L",
            price: 532,
            image: "cat_imgs/v-mol-5l.jpg"
        }
    ],
    desc:"V-MOL es un limpiador automotriz ligeramente alcalino y no agresivo que es ideal para lavar autos, especialmente para eliminar suciedad difícil como barro y aceite.",
    img:"cat_imgs/v-mol-500ml.jpg"
},
{
    id:2,
    name:"CITRON Shampoo Desengrasante",
    brand:"VONIXX",
    category:"Limpieza General",
    variants: [
        {
            id: "1.5L",
            presentation: "1.5 L",
            price: 266,
            image: "cat_imgs/citron.jpg"
        },
    ],
    desc:"CITRON es un shampoo de alto poder formulado con tensoactivos especiales y solventes naturales extraídos de la cáscara de naranja. Es la solución ideal para lavados pesados, garantizando una limpieza profunda de la pintura automotriz.",
    img:"cat_imgs/citron.jpg"
},
{
    id:3,
    name:"IMPACT Desengrasante Flotante",
    brand:"VONIXX",
    category:"Limpieza General",
    price:216,
    variants: [
        {
            id: "1.5L",
            presentation: "1.5 L",
            price: 216,
            image: "cat_imgs/impact.jpg"
        },
    ],
    desc:"Su fórmula exclusiva promueve una alta eficacia en la eliminación de las manchas producidas por el impacto de los insectos, la grasa y la suciedad. IMPACT es un limpiador universal, respetuoso con el medio ambiente y no corrosivo diseñado para la limpieza dificil de varias superficies.",
    img:"cat_imgs/impact.jpg"
},
{
    id:4,
    name:"V-FLOC Shampoo Concentrado",
    brand:"VONIXX",
    category:"Limpieza General",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 140,
            image: "cat_imgs/v-floc-500ml.jpg"
        },
        {
            id: "1.5L",
            presentation: "1.5 L",
            price: 308,
            image: "cat_imgs/v-floc-1.5l.jpg"
        },
        {
            id: "5l",
            presentation: "5 L",
            price: 697,
            image: "cat_imgs/v-floc-5l.jpg"
        }
    ],
    desc:"V-FLOC es un shampoo de pH neutro diseñado para un lavado suave y de alta eficiencia. Su fórmula avanzada con acondicionadores especiales ofrece un alto grado de lubricación, reduciendo significativamente la fricción y el riesgo de micro-rayas durante el proceso de limpieza.",
    img:"cat_imgs/v-floc-500ml.jpg"
},
{
    id:5,
    name:"HYDROX WASH",
    brand:"VONIXX",
    category:"Limpieza General",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 468,
            image: "cat_imgs/hydrox-wash.jpg"
        },
    ],
    desc:"Vonixx Hydrox Wash es un innovador shampoo automotriz que combina limpieza profunda y protección cerámica en un solo paso. Su fórmula avanzada con Si02 simplifica el mantenimiento del vehículo, proporcionando un acabado de alto nivel con una durabilidad de hasta 4 meses.",
    img:"cat_imgs/hydrox-wash.jpg"
},
{
    id:6,
    name:"V-ECO FAST",
    brand:"VONIXX",
    category:"Limpieza General",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 148,
            image: "cat_imgs/v-eco-fast.jpg"
        },
    ],
    desc:"V-ECO FAST es un producto para el lavado ecológico de vehículos, biodegradable y respetuoso con el medio ambiente. Contiene en Su composición tensioactivos, solventes ecológicos y cera de carnauba que actúan juntos para una limpieza más eficaz y con menos posibilidades de riesgos en la pintura. V-ECO FAST promueve el brillo y la protección ligera.",
    img:"cat_imgs/v-eco-fast.jpg"
},
{
    id:7,
    name:"V-ECO PRO",
    brand:"VONIXX",
    category:"Limpieza General",
    variants: [
        {
            id: "1.5L",
            presentation: "1.5 L",
            price: 412,
            image: "cat_imgs/v-eco-pro.jpg"
        },
    ],
    desc:"V-ECO PRO es una solución avanzada de limpieza en seco, ecológica y biodegradable. Su fórmula combina tensioactivos, solventes ecológicos y cera de carnauba, permitiendo una limpieza profunda y segura que minimiza el riesgo de rayaduras, mientras aporta un brillo renovado y protección duradera.",
    img:"cat_imgs/v-eco-pro.jpg"
},
{
    id:8,
    name:"ALUMAX",
    brand:"VINTEX",
    category:"Limpieza General",
    variants: [
        {
            id: "20L",
            presentation: "20L",
            price: 2143,
            image: "cat_imgs/alumax.jpg"
        },
    ],
    desc:"Alumax es un desincrustante de carácter ácido, desarrollado para la limpieza de llantas, chasis, motores, compartimientos de aluminio, carrocerías de acero inoxidable y madera.",
    img:"cat_imgs/alumax.jpg"
},
{
    id:9,
    name:"REMOVEX",
    brand:"VINTEX",
    category:"Limpieza General",
    variants: [
        {
            id: "20L",
            presentation: "20L",
            price: 1722,
            image: "cat_imgs/removex.jpg"
        },
    ],
    desc:"Alumax es un desincrustante de carácter ácido, desarrollado para la limpieza de llantas, chasis, motores, compartimientos de aluminio, carrocerías de acero inoxidable y madera.",
    img:"cat_imgs/removex.jpg"
},
{
    id:10,
    name:"IZER Removedor de Óxidos",
    brand:"VONIXX",
    category:"Limpieza General",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 202,
            image: "cat_imgs/izer-500ml.jpg"
        },
        {
            id: "1.5L",
            presentation: "1.5 L",
            price: 401,
            image: "cat_imgs/izer-1.5L.jpg"
        },
    ],
    desc:"IZER es un potente descontaminante de pH neutro diseñado para  eliminar la oxidación de materiales ferrosos en diversas partes del vehículo. Su fórmula actúa profundamente eliminando el hollín de freno en las ruedas y la contaminación ferrosa en la pintura y otras superficies externas.",
    img:"cat_imgs/izer-500ml.jpg"
},
{
    id:11,
    name:"REZET Revelador de Hologramas y Descontaminante de Pintura500ml",
    brand:"ZACS",
    category:"Limpieza General",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 198,
            image: "cat_imgs/rezet.jpg"
        },
    ],
    desc:"Rezet es un limpiador de alto rendimiento para uso posterior al pulido. Su función es eliminar aceites y residuos de compuestos para revelar el estado real de la superficie (hologramas e imperfecciones). ",
    img:"cat_imgs/rezet.jpg"
},
{
    id:12,
    name:"STRIKE Removedor de Alquitrán y Adhesivos",
    brand:"VONIXX",
    category:"Limpieza General",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 335,
            image: "cat_imgs/strike.jpg"
        },
        {
            id: "1.5L",
            presentation: "1.5 L",
            price: 743,
            image: "cat_imgs/strike-1.5l.jpg"
        },
    ],
    desc:"STRIKE es un producto de fórmula equilibrada diseñado específicamente para la eliminación de contaminantes difíciles. Su composición permite una limpieza segura y eficaz sin dañar las superficies. ",
    img:"cat_imgs/strike.jpg"
},
{
    id:13,
    name:"VEXUS Ruedas y Motores 500ml",
    brand:"VONIXX",
    category:"Limpieza General",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 140,
            image: "cat_imgs/vexus.jpg"
        },
    ],
    desc:"VEXUS es un limpiador de alto rendimiento, desarrollado especialmente para la limpieza de ruedas y motores. EI producto elimina la suciedad sin dañar las ruedas y las piezas del motor, ya sea plástico, pintura, goma o metal.",
    img:"cat_imgs/vexus.jpg"
},
{
    id:14,
    name:"FLEXUS Limpiador y Acondicionador",
    brand:"VONIXX",
    category:"Limpieza General",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 264,
            image: "cat_imgs/flexus.jpg"
        },
    ],
    desc:"Limpiador y acondicionador 2 en 1 para plásticos interiores que limpia, protege y renueva en una sola etapa. Con Si02 en su fórmula, ofrece un acabado seco al tacto, mantiene la apariencia original y garantiza protección hasta por 3 meses.",
    img:"cat_imgs/flexus.jpg"
},
{
    id:15,
    name:"SINTRA Pro",
    brand:"VONIXX",
    category:"Limpieza General",
    variants: [
        {
            id: "1.5L",
            presentation: "1.5L",
            price: 265,
            image: "cat_imgs/sintra-1.5l.jpg"
        },
        {
            id: "5L",
            presentation: "5L",
            price: 510,
            image: "cat_imgs/sintra-5l.jpg"
        },
    ],
    desc:"SINTRA PRO es un multi limpiador, bactericida y germicida de pH alcalino y ultra concentrado, indicado para la limpieza de paneles, laterales y esquinas de puertas, encimeras de Cuero, alfombras y tapicería. Promueve un alto poder de eliminación de manchas de grasa y diversas suciedades.",
    img:"cat_imgs/sintra-1.5l.jpg"
},
{
    id:16,
    name:"EXTRACTUS",
    brand:"VONIXX",
    category:"Extracción",
    variants: [
        {
            id: "1.5L",
            presentation: "1.5L",
            price: 190,
            image: "cat_imgs/extractus-1.5l.jpg"
        },
        {
            id: "5L",
            presentation: "5L",
            price: 400,
            image: "cat_imgs/extractus-5l.jpg"
        },
    ],
    desc:"Extractus es un limpiador ultra concentrado de alto rendimiento y bajo contenido de espuma, desarrollado para la limpieza profesional de tapicería y alfombras.",
    img:"cat_imgs/extractus-1.5l.jpg"
},
{
    id:17,
    name:"BACTRAN",
    brand:"VONIXX",
    category:"Extracción",
    variants: [
        {
            id: "1.5L",
            presentation: "1.5L",
            price: 200,
            image: "cat_imgs/bactran.jpg"
        },
        {
            id: "5L",
            presentation: "5L",
            price: 410,
            image: "cat_imgs/bactran-5l.jpg"
        },
    ],
    desc:"Bactran es un limpiador bactericida y fungicida 7 en 1 ultra concentrado para la limpieza profesional de tapicerías y tejidos. Su fórmula de pH ácido elimina eficazmente manchas difíciles siendo ideal para su uso con máquinas extractoras.",
    img:"cat_imgs/bactran.jpg"
},
{
    id:18,
    name:"SANITIZANTE",
    brand:"VONIXX",
    category:"Extracción",
    variants: [
        {
            id: "1.5L",
            presentation: "1.5L",
            price: 210, 
            image: "cat_imgs/sanitizante-1.5l.jpg"
        },
        {
            id: "5L",
            presentation: "5L",
            price: 427,
            image: "cat_imgs/sanitizante-5l.jpg"
        },
    ],
    desc:"EI Sanitizante Vonixx es un producto 4 en 1, desarrollado exclusivamente para la última fase de limpieza de tapicería y alfombras. Su fórmula elimina gérmenes, bacterias y deja un residuo activo con efecto bacteriostático, reduciendo las probabilidades de crecimiento germinal hasta por 3 meses.",
    img:"cat_imgs/sanitizante-1.5l.jpg"
},
{
    id:19,
    name:"DELET",
    brand:"VONIXX",
    category:"Neumáticos",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 190,
            image:"cat_imgs/delet.jpg"
        },
        {
            id: "5L",
            presentation: "5L",
            price: 538,
            image:"cat_imgs/delet-5l.jpg"
        },
    ],
    desc:"DELET es un limpiador de alto rendimiento formulado exclusivamente para eliminar la suciedad y la grasa de los neumáticos y las piezas de goma, devolviendo un color original limpio sin aspecto grisáceo. Ayudará a mejorar el rendimiento de los productos acondicionadores de neumáticos.",
    img:"cat_imgs/delet.jpg"
},
{
    id:20,
    name:"REVOX",
    brand:"VONIXX",
    category:"Neumáticos",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 236,
            image:"cat_imgs/revox.jpg"
        },
    ],
    desc:"REVOX es un sellador de neumáticos sintético, formulado para proteger y renovar su aspecto, además de un acabado satinado.  REVOX es extremadamente resistente al barro y a la lluvia, dejando el neumático limpio durante más tiempo.",
    img:"cat_imgs/revox.jpg"
},
{
    id:21,
    name:"REXER",
    brand:"VONIXX",
    category:"Neumáticos",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 316,
            image:"cat_imgs/rexer.jpg"
        },
    ],
    desc:"REXER es un restaurador de neumáticos pigmentado de alta durabilidad diseñado para ofrecer un acabado impecable y duradero. Su fórmula avanzada permite obtener resultados profesionales en un solo paso.",
    img:"cat_imgs/rexer.jpg"
},
{
    id:22,
    name:"SHINY",
    brand:"VONIXX",
    category:"Neumáticos",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 306,
            image:"cat_imgs/shiny.jpg"
        },
    ],
    desc:"SHINY es un producto diseñado para renovar y proteger los neumáticos, proporcionando un brillo intenso y duradero. Su fórmula de alta resistencia mantiene un aspecto impecable incluso en condiciones adversas. EI producto no sale al entrar en contacto con agua, y puede durar hasta 60 días manteniendo la apariencia de brillo húmedo.",
    img:"cat_imgs/shiny.jpg"
},
{
    id:23,
    name:"OPTY",
    brand:"VONIXX",
    category:"Vidrios",
    variants: [
        {
            id: "24Oml",
            presentation: "240 ml",
            price: 600,
            image:"cat_imgs/opty.jpg"
        },
    ],
    desc:"OPTY es un compuesto de alto rendimiento exclusivamente para el tratamiento de superficies vítrea. Su fórmula especializada permite restaurar la claridad y transparencia del cristal con máxima eficiencia.",
    img:"cat_imgs/opty.jpg"
},
{
    id:24,
    name:"GLAZY",
    brand:"VONIXX",
    category:"Vidrios",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 183,
            image:"cat_imgs/glazy-500ml.jpg"
        },
        {
            id: "5L",
            presentation: "5L",
            price: 688,
            image:"cat_imgs/glazy-5l.jpg"
        },
    ],
    desc:"Desarrollado para vidrio en general que limpia, protege, acondiciona y actúa como reductor d riesgos. Reduce las posibilidades de rayones causados por los limpiaparabrisas.",
    img:"cat_imgs/glazy-500ml.jpg"
},
{
    id:25,
    name:"PRIZM",
    brand:"VONIXX",
    category:"Vidrios",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 176,
            image:"cat_imgs/prizm.jpg"
        },
    ],
    desc:"PRIZM restaura la transparencia en vidrios de automóviles y remueve marcas de agua incrustada, impurezas y contaminantes que no salen con la limpieza convencional. EI producto actúa químicamente contra manchas y suciedad, removiéndolas fácilmente del parabrisas, vidrios laterales y traseros",
    img:"cat_imgs/prizm.jpg"
},
{
    id:26,
    name:"FOCUS",
    brand:"VONIXX",
    category:"Vidrios",
    variants: [
        {
            id: "240ml",
            presentation: "240 ml",
            price: 241,
            image:"cat_imgs/focus.jpg"
        },
    ],
    desc:"FOCUS es un potente eliminador de marcas de agua para vidrios y espejos. EI producto elimina eficazmente las marcas de agua de vidrios de automóviles, mamparas de ducha, espejos y cualquier tipo de vidrio, sin riesgo de dejar manchas.",
    img:"cat_imgs/focus.jpg"
},
{
    id:27,
    name:"VERSE",
    brand:"VONIXX",
    category:"Plásticos",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 373,
            image:"cat_imgs/verse.jpg"
        },
    ],
    desc:"VERSE es un renovador y acondicionador base agua diseñado para proteger una amplia variedad de superficies contra los daños causados por los rayos IJV. Su fórmula versátil es ideal tanto para el cuidado estético como para el mantenimiento mecánico.",
    img:"cat_imgs/verse.jpg"
},
{
    id:28,
    name:"TRYON",
    brand:"VONIXX",
    category:"Plásticos",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 260,
            image:"cat_imgs/tryon.jpg"
        },
    ],
    desc:"Tryon es un acondicionador de plásticos 3 en 1, desarrollado para restaurar plásticos y gomas internos y externos. EI producto es a base de agua y contiene Si02 en su fórmula, 10 que proporciona una gran durabilidad. Protege los plásticos internos hasta durante 12 meses, los plásticos exteriores hasta 3 meses y los gomas hasta 6 meses. EI producto ofrece renovación y repelencia al agua, manteniendo la superficie protegida.",
    img:"cat_imgs/tryon.jpg"
},
{
    id:29,
    name:"RESTAURAX AEROSOL",
    brand:"VONIXX",
    category:"Plásticos",
    variants: [
        {
            id: "400ml",
            presentation: "400 ml",
            price: 241,
            image:"cat_imgs/restaurax-spray.jpg"
        },
    ],
    desc:"RESTAURAX renueva y restaura superficies de plástico como parachoques, paneles y laterales de las puertas. Su fórmula contiene polímeros especiales que también protegen las partes contra las acciones del tiempo, evitando la degradación temprana del material.",
    img:"cat_imgs/restaurax-spray.jpg"
},
{
    id:30,
    name:"RESTAURAX",
    brand:"VONIXX",
    category:"Plásticos",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 349,
            image:"cat_imgs/restaurax.jpg"
        },
    ],
    desc:"RESTAURAX renueva y restaura superficies de plástico como parachoques, paneles y laterales de las puertas. Su fórmula contiene polímeros especiales que también protegen las partes contra las acciones del tiempo, evitando la degradación temprana del material.",
    img:"cat_imgs/restaurax.jpg"
},
{
    id:31,
    name:"INTENSE",
    brand:"VONIXX",
    category:"Plásticos",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 191,
            image:"cat_imgs/intense.jpg"
        },
    ],
    desc:"INTENSE es un renovador de plástico con protección UV, cuya fórmula equilibrada promueve el acabado natural y el tacto seco, con una durabilidad de 6 meses. EI producto debe utilizarse específicamente en el interior del coche, en superficies como el vinilo y los plásticos en general.",
    img:"cat_imgs/intense.jpg"
},
{
    id:32,
    name:"HIGICOURO",
    brand:"VONIXX",
    category:"Piel",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 153,
            image:"cat_imgs/higicouro.jpg"
        },
    ],
    desc:"HIGICOURO es un producto desarrollado para la limpieza segura de superficies de piel. Su fórmula permite eliminar impurezas con extrema facilidad, garantizando el cuidado del material sin causar daños. Limpia con seguridad asientos y otras superficies, renueva impurezas con extrema facilidad, sin agredir el material y renovando su aspecto.",
    img:"cat_imgs/higicouro.jpg"
},
{
    id:33,
    name:"HIDRACOURO",
    brand:"VONIXX",
    category:"Piel",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 239,
            image:"cat_imgs/hidracouro.jpg"
        },
    ],
    desc:"HIDRACOURO es una solución specializada para hidratar y proteger asientos de piel. Su fórmula avanzada ayuda a conservar la flexibilidad y el acabado natural de la piel, prolongando su vida útil. Su fórmula en base de lanolina evita el resecamiento del material, manteniéndolo con aspecto a nuevo",
    img:"cat_imgs/hidracouro.jpg"
},
{
    id:34,
    name:"V-CUT",
    brand:"VONIXX",
    category:"Pulimentos",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 690,
            image:"cat_imgs/v-cut.jpg"
        },
    ],
    desc:"V-CUT es un compuesto de pulido con una potencia de corte excepcional en barnices más duros, desarrollado con tecnología VHP (Voxer Hybrid Polish). EI producto elimina fácil y rápidamente marcas de lija 1200, proporcionando corte refinado y un acabado de alto nivel.",
    img:"cat_imgs/v-cut.jpg"
},
{
    id:35,
    name:"V-POLISH",
    brand:"VONIXX",
    category:"Pulimentos",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 643,
            image:"cat_imgs/v-polish.jpg"
        },
    ],
    desc:"V-POLISH es I segundo paso en un proceso de tres etapas, diseñado para refinar y preparar superficies después de una inicial, eliminando micro-rayones y defectos residuales en todo tipo de barnices. equilibra eficiencia y suavidad, asegurando una transición perfecta hacia el pulido final.",
    img:"cat_imgs/v-polish.jpg"
},
{
    id:36,
    name:"V-FINISH",
    brand:"VONIXX",
    category:"Pulimentos",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 643,
            image:"cat_imgs/v-finish.jpg"
        },
    ],
    desc:"V-FINISH es un pulimento de abrillantado diseñado para el paso final del detallado automotriz, logrando un acabado tipo espejo, su fórmula con tecnología VHP. V-FINISH promueve la alta potencia de brillo y proporciona un acabado impecable.",
    img:"cat_imgs/v-finish.jpg"
},
{
    id:37,
    name:"BLEND",
    brand:"VONIXX",
    category:"Pulimentos",
    variants: [
        {
            id: "500ml",
            presentation: "500 ml",
            price: 672,
            image:"cat_imgs/blend.jpg"
        },
    ],
    desc:"BLEND ALL IN ONE es un compuesto de pulido de una etapa que promueve la protección de la pintura. Protege la pintura hasta por 4 meses y combina el brillo de la carnauba con la resistencia cerámica del Si02, además de un importante efecto de hidro repelencia. ",
    img:"cat_imgs/blend.jpg"
},
{
    id:38,
    name:"V10 Pulimento de Corte",
    brand:"VONIXX",
    category:"Pulimentos",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 227,
            image:"cat_imgs/v10.jpg"
        },
    ],
    desc:"V10 es un pulimento de corte que elimina las marcas causadas por lijas de grano 1200 o más delgado y elimina los micro arañazos en pinturas automotrices. Su fórmula exclusiva es ideal para barnices blandos o extra suaves, permitiendo un corte rápido y promoviendo un excelente acabado.",
    img:"cat_imgs/v10.jpg"
},
{
    id:39,
    name:"V20 Pulimento de Corte Medio",
    brand:"VONIXX",
    category:"Pulimentos",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 264,
            image:"cat_imgs/v20.jpg"
        },
    ],
    desc:"V20 es un pulimento de refinación que elimina las marcas causadas en el paso de corte. Su fórmula especial es ideal para barnizes blandos y extra suaves. V20 promueve un excelente acabado de pulido, quitando marcas de lija 2000 hasta 2500.",
    img:"cat_imgs/v20.jpg"
},
{
    id:40,
    name:"V30 Pulimento de Super Lustro",
    brand:"VONIXX",
    category:"Pulimentos",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 282,
            image:"cat_imgs/v30.jpg"
        },
    ],
    desc:"V-30 es un compuesto de pulido de alto rendimiento diseñado específicamente para la etapa de acabado. Ideal para eliminar micro-rayas finas y marcas de procesos anteriores, dejando la pintura lista para la protección.",
    img:"cat_imgs/v30.jpg"
},
{
    id:41,
    name:"V40 Pulimento 4 en 1",
    brand:"VONIXX",
    category:"Pulimentos",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 331,
            image:"cat_imgs/v40.jpg"
        },
    ],
    desc:"V40 es un pulimento 4 en 1, desarrollado para Su uso en barnices blandos y extra suaves. Permite realizar las cuatro etapas del pulido (corte, refinado, lustro y acabado) dejando la superficie protegida y con un brillo cálido tras la aplicación sirviendo así como mantenimiento.",
    img:"cat_imgs/v40.jpg"
},
{
    id:42,
    name:"MAKKER Maquillaje Automotriz",
    brand:"VONIXX",
    category:"Brillo",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 282,
            image:"cat_imgs/makker.jpg"
        },
    ],
    desc:"MAKKER es una solución exclusiva diseñada para la corrección visual y renovación de la superficie del vehículo. Actúa como un maquillaje avanzado que rellena imperfecciones, devuelve la vida a pinturas que han perdido su intensidad original y garantiza protección de 30 a 90 días.",
    img:"cat_imgs/makker2.0.jpg"
},
{
    id:43,
    name:"BLEND Paste Wax",
    brand:"VONIXX",
    category:"Brillo",
    variants: [
        {
            id: "100ml",
            presentation: "100ml",
            price: 550,
            image:"cat_imgs/blend-paste.jpg"
        },
    ],
    desc:"BLEND Paste Wax es una cera híbrida premium que combina la resistencia del Si02 con la pureza de la Carnaúba tipo 1. Esta sinergia ofrece una protección excepcional de hasta 7 meses, uniendo 10 mejor de dos mundos en el cuidado automotriz.",
    img:"cat_imgs/blend-paste.jpg"
},
{
    id:44,
    name:"NATIVE Paste Wax",
    brand:"VONIXX",
    category:"Brillo",
    variants: [
        {
            id: "100ml",
            presentation: "100ml",
            price: 650,
            image:"cat_imgs/native-paste.jpg"
        },
    ],
    desc:"NATIVE Brazilian Carnaúba Paste Wax es una cera de alta pureza formulada íntegramente en Brasil, extraída directamente del ojo de la palma, para garantizar un estándar de calidad superior y una autenticidad inigualable.",
    img:"cat_imgs/native-paste.jpg"
},
{
    id:45,
    name:"NATIVE Spray Wax",
    brand:"VONIXX",
    category:"Brillo",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 293,
            image:"cat_imgs/native-spray.jpg"
        },
    ],
    desc:"NATIVE Spray Wax es una cera líquida de alta pureza formulada Con la exclusiva Carnaúba Tipo 1 del estado de Ceará. Es el complemento perfecto para quienes buscan la máxima calidad en un formato de aplicación rápida y sencilla.",
    img:"cat_imgs/native-spray.jpg"
},
{
    id:46,
    name:"NATIVE Cleaner Wax",
    brand:"VONIXX",
    category:"Brillo",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 348,
            image:"cat_imgs/native-cleaner.jpg"
        },
    ],
    desc:"NATIVE Cleaner Wax es una cera limpiadora de alta tecnología que combina la pureza de la Carnaúba Tipo 1 con nano-abrasivos. Su fórmula está diseñada para limpiar y preparar la superficie, dejando una base perfecta antes de la aplicación de ceras finales.",
    img:"cat_imgs/native-cleaner.jpg"
},
{
    id:47,
    name:"CARNAÚBA Hybrid Wax",
    brand:"VONIXX",
    category:"Brillo",
    variants: [
        {
            id: "240ml",
            presentation: "240ml",
            price: 404,
            image:"cat_imgs/hybrid-wax.jpg"
        },
    ],
    desc:"CARNAÚBA HYBRID WAX está elaborada con la cera de carnaúba tipo 3 combinada con polímeros de última generación que protegen la pintura y devuelven el brillo de exhibición.",
    img:"cat_imgs/hybrid-wax.jpg"
},
{
    id:48,
    name:"CARNAÚBA Tok Final",
    brand:"VONIXX",
    category:"Brillo",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 171,
            image:"cat_imgs/tok-final.jpg"
        },
    ],
    desc:"TOK FINAL es una cera líquida desarrollada con una combinación equilibrada de carnaúba tipo 3 y polímeros de última generación. Es la solución perfecta para quienes buscan resultados inmediatos y protección versátil en un solo paso.",
    img:"cat_imgs/tok-final.jpg"
},
{
    id:49,
    name:"CARNAÚBA PLUS",
    brand:"VONIXX",
    category:"Brillo",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 209,
            image:"cat_imgs/plus-500ml.jpg"
        },
        {
            id: "1.5L",
            presentation: "1.5L",
            price: 453,
            image:"cat_imgs/plus-1.5l.jpg"
        },
    ],
    desc:"Carnaúba PLUS es una cera limpiadora y protectora, especialmente desarrollada con cera de carnaúba tipo 3 de Ceará. Su fórmula única limpia, protege y promueve el brillo de alta profundidad.",
    img:"cat_imgs/plus-500ml.jpg"
},
{
    id:50,
    name:"BLEND Spray Wax",
    brand:"VONIXX",
    category:"Brillo",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 282,
            image:"cat_imgs/blend-spray.jpg"
        },
    ],
    desc:"Un producto de alta calidad, desarrollado para simplificar el proceso de encerado de su vehículo. Su función es proteger, dar brillo y repeler el agua. Blend Ceramic & Carnauba Spray Wax es una cera hibrida, compuesta de Si02 y carnauba tipo 1, protege la superficie del vehículo hasta por 4 meses.",
    img:"cat_imgs/blend-spray.jpg"
},
{
    id:51,
    name:"SPELL Sellador Sin Contacto",
    brand:"VONIXX",
    category:"Brillo",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 227,
            image:"cat_imgs/spell.jpg"
        },
    ],
    desc:"SPELL es un sellador sin contacto a base de Si02 que actúa inmediatamente cuando se aplica. Promueve una hidro repelencia intensa y acabado espejo, creando una película transparente con protección UVA y UVB en pintura, plásticos, vidrios y ruedas.",
    img:"cat_imgs/spell.jpg"
},
{
    id:52,
    name:"BLEND Metal Polish",
    brand:"VONIXX",
    category:"Brillo",
    variants: [
        {
            id: "150gr",
            presentation: "150gr",
            price: 366,
            image:"cat_imgs/blend-metal.jpg"
        },
    ],
    desc:"Este innovador compuesto de pulido que combina abrasivos especiales, carnaúba pura y Si02 para ofrecer un brillo extremo y protección cerámica en superficies como aluminio, acero inoxidable, cromo y cobre. Su versátil fórmula, apta para aplicación manual ó con máquina, restaura eficazmente la claridad del metal mientras deja una protección hasta por 4 meses.",
    img:"cat_imgs/blend-metal.jpg"
},
{
    id:53,
    name:"SINERGY Paint",
    brand:"VONIXX",
    category:"NanoTech",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 600,
            image:"cat_imgs/sinergy-paint.jpg"
        },
    ],
    desc:"Es un protector cerámico de alto rendimiento y fácil aplicación que protege la superficie hasta por 12 meses. Gracias a su exclusiva nanotecnología CARBOSILOXY, el carbono y el silicio actúan en sinergia para crear una película súper hidrofóbica y resistente que reduce la fricción, minimiza los rayones y garantiza un brillo excepcional.",
    img:"cat_imgs/sinergy-paint.jpg"
},
{
    id:54,
    name:"SINERGY Wheel",
    brand:"VONIXX",
    category:"NanoTech",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 587,
            image:"cat_imgs/sinergy-wheel.jpg"
        },
    ],
    desc:"Es un protector cerámico de alta gama que garantiza brillo y resistencia hasta por 6 meses gracias a la nanotecnología CARBOSILOXY. Su fórmula de cadenas largas de carbono ofrece una resistencia superior a las altas temperaturas generadas por los frenos, creando una película súper hidrofóbica que preserva la limpieza y estética de las ruedas.",
    img:"cat_imgs/sinergy-wheel.jpg"
},
{
    id:55,
    name:"SIO2 Pro Sellador Cerámico en Spray",
    brand:"VONIXX",
    category:"Cerámicos",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 295,
            image:"cat_imgs/sio2-pro.jpg"
        },
    ],
    desc:"Si02-PRO es un sellador en spray avanzado, formulado con dióxido de silicio para brindar protección hasta por 4 meses, proporciona alto brillo y una fuerte hidro repelencia en minutos. Es ideal para el mantenimiento de vitrificados. Además, se puede utilizar para el mantenimiento de cerámicos VONIX en plásticos, faros y pinturas, prolongando su vida útil.",
    img:"cat_imgs/sio2-pro.jpg"
},

{
    id:29,
    name:"",
    brand:"VONIXX",
    category:"Cerámicos",
    variants: [
        {
            id: "500ml",
            presentation: "500ml",
            price: 1,
            image:"cat_imgs/default.jpg"
        },
    ],
    desc:"",
    img:"cat_imgs/default.jpg"
},
];
let activeCategory="Todos",cart=JSON.parse(localStorage.getItem("sedmaCart")||"{}");
const $=s=>document.querySelector(s), money=n=>n.toLocaleString("es-MX",{style:"currency",currency:"MXN"});

function renderProducts(){
    if (!$("#productGrid") || !$("#productSearch")) return;
    const q = $("#productSearch").value.trim().toLowerCase();
    const filtered = products.filter(p => {
        return (
            (activeCategory === "Todos" || p.category === activeCategory) &&
            (`${p.name} ${p.brand} ${p.category} ${p.desc}`)
                .toLowerCase()
                .includes(q)
        );
    });
    $("#resultCount").textContent =
        `${filtered.length} productos`;
    $("#productGrid").innerHTML = filtered.map(p => {
        const variants = p.variants || [
            {
                id: "unica",
                presentation: "Presentación única",
                price: p.price
            }
        ];
        return `
        <article class="product-card">
            <div class="product-image">
                <img src="${p.img}" alt="${p.name}">
                <span class="product-category">
                    ${p.category.toUpperCase()}
                </span>
            </div>
            <div class="product-info">
                <span class="product-brand">
                    ${p.brand}
                </span>
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                <label class="variant-label">
                    PRESENTACIÓN
                </label>
                <select class="variant-select"
                    id="variant-${p.id}">
                    ${variants.map(v => `
                        <option value="${v.id}">
                            ${v.presentation} - ${money(v.price)}
                        </option>
                    `).join("")}
                </select>
                <div class="product-bottom">
                    <span class="product-price"
                        id="price-${p.id}">
                        ${money(variants[0].price)}
                    </span>
                    <button class="add-btn"
                        data-add="${p.id}">
                        + AGREGAR
                    </button>
                </div>
            </div>
        </article>
        `;
    }).join("");
}
$("#productGrid")?.addEventListener("change", e => {
    if (!e.target.classList.contains("variant-select")) return;
    const productId = Number(
        e.target.id.replace("variant-", "")
    );
    const product = products.find(p => p.id === productId);
    const variants = product.variants || [
        {
            id: "unica",
            presentation: "Presentación única",
            price: product.price
        }
    ];
    const selected = variants.find(
        v => v.id === e.target.value
    );
    $(`#price-${productId}`).textContent =
        money(selected.price);
    // Actualizar la imagen del producto si la variante tiene una imagen específica
    const productImage = e.target
        .closest(".product-card")
        .querySelector(".product-image img");

    productImage.src = selected.image || product.img;
});
function saveCart(){localStorage.setItem("sedmaCart",JSON.stringify(cart));renderCart()}
function cartProducts() {
    return Object.entries(cart).map(([key, qty]) => {
        const [productId, variantId] = key.split("-");
        const product = products.find(
            p => p.id === Number(productId)
        );
        if (!product) return null;
        const variants = product.variants || [{
            id: "unica",
            presentation: "Presentación única",
            price: product.price
        }];
        const variant = variants.find(
            v => v.id === variantId
        );
        if (!variant) return null;
        return {
            ...product,
            variantId,
            presentation: variant.presentation,
            price: variant.price,
            img: variant.image || product.img,
            qty,
            cartKey: key
        };
    }).filter(Boolean);
}
function renderCart() {
    const items = cartProducts();
    const count = items.reduce(
        (s, p) => s + p.qty, 0
    );
    const subtotal = items.reduce(
        (s, p) => s + p.price * p.qty, 0
    );
    $("#cartCount").textContent = count;
    $("#drawerCount").textContent = `(${count})`;
    $("#cartSubtotal").textContent = money(subtotal);
    $("#checkoutTotal").textContent = money(subtotal);
    $("#checkoutBtn").disabled = !count;
    $("#cartItems").innerHTML = items.length
        ? items.map(p => `
            <div class="cart-row">
                <img src="${p.img}" alt="${p.name}">
                <div>
                    <h4>${p.name}</h4>
                    <small>
                        ${p.presentation}
                    </small>
                    <small>
                        ${money(p.price)}
                    </small>
                    <div class="qty-controls">
                        <button
                            data-qty="${p.cartKey}"
                            data-delta="-1">
                            −
                        </button>
                        <span>${p.qty}</span>
                        <button
                            data-qty="${p.cartKey}"
                            data-delta="1">
                            +
                        </button>
                    </div>
                </div>
                <button
                    class="remove-item"
                    data-remove="${p.cartKey}"
                    aria-label="Eliminar">
                    ×
                </button>
            </div>
        `).join("")
        : `
            <div class="empty-cart">
                Tu carrito está vacío.<br>
                <span>Agrega productos para comenzar.</span>
            </div>
        `;
}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function openCart(){ $("#cartDrawer").classList.add("open");$("#drawerBackdrop").classList.add("show");document.body.style.overflow="hidden"}
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#drawerBackdrop").classList.remove("show");document.body.style.overflow=""}
$("#productGrid")?.addEventListener("click", e => {
    const button = e.target.closest("[data-add]");
    if (!button) return;
    const productId = Number(button.dataset.add);
    const product = products.find(
        p => p.id === productId
    );
    const select = $(`#variant-${productId}`);
    const variantId = select.value;
    const key = `${productId}-${variantId}`;
    cart[key] = (cart[key] || 0) + 1;
    saveCart();
    toast("Producto agregado al carrito");
});
$("#cartItems")?.addEventListener("click", e => {
    const quantityButton = e.target.closest("[data-qty]");
    const removeButton = e.target.closest("[data-remove]");
    if (quantityButton) {
        const key = quantityButton.dataset.qty;
        cart[key] = (cart[key] || 0) +
            Number(quantityButton.dataset.delta);
        if (cart[key] <= 0) {
            delete cart[key];
        }
        saveCart();
    }
    if (removeButton) {
        const key = removeButton.dataset.remove;
        delete cart[key];
        saveCart();
    }
});
$("#categoryTabs")?.addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll("#categoryTabs button").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
$("#productSearch")?.addEventListener("input",renderProducts);$("#searchBtn")?.addEventListener("click",renderProducts);
$("#openCart").addEventListener("click",openCart);$("#closeCart").addEventListener("click",closeCart);$("#drawerBackdrop").addEventListener("click",closeCart);
$("#checkoutBtn").addEventListener("click",()=>{$("#checkoutBackdrop").classList.add("show")});
$("#closeCheckout").addEventListener("click",()=>$("#checkoutBackdrop").classList.remove("show"));
$("#checkoutBackdrop").addEventListener("click",e=>{if(e.target.id==="checkoutBackdrop")e.currentTarget.classList.remove("show")});
$("#checkoutForm").addEventListener("submit",e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));const order=Math.random().toString(36).slice(2,8).toUpperCase();$("#checkoutBackdrop").classList.remove("show");closeCart();cart={};saveCart();e.target.reset();toast(`Pedido de prueba ${order} generado. ¡Gracias, ${data.name.split(" ")[0]}!`)});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));
renderProducts();renderCart();
