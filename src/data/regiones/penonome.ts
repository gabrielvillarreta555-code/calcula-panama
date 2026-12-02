/**
 * CP-REG-001 · Observatorio Económico de Penonomé: configuración editorial e interpretación.
 * Las cifras oficiales están en `cocle.ts`; las estimaciones se calculan en `src/lib/regiones.ts`.
 * Toda cifra que aparece en estos textos se recalcula en tests/regiones.test.ts.
 */
import type { Region } from './index';

export const PENONOME: Region = {
  key: 'penonome', name: 'Penonomé', province: 'Coclé', published: true, asof: '2 de diciembre de 2026',
  district: 'penonome', energyConcentrated: true,
  seo: 'Economía de Penonomé: producción, empleo y 2035',
  desc: 'Cuánto produce Penonomé, su peso en Coclé, empleo, ingresos, canasta, energía eólica y escenarios a 2030 y 2035, con datos oficiales y método abierto.',
  lede: 'Penonomé reúne casi cuatro de cada diez habitantes de Coclé, más de cuatro de cada diez de sus trabajadores y las tres centrales eólicas del país. Estimamos que produce cerca de 1,100 millones de balboas al año. Pero la mitad de sus hogares vive con 600 balboas al mes o menos: aquí explicamos por qué las dos cifras no se contradicen.',
  photos: {
    hero: { key: 'penonome-catedral', alt: 'Plaza central de Penonomé con su glorieta y la catedral de San Juan Bautista al fondo' },
    commerce: { key: 'penonome-comercio', alt: 'Calle comercial peatonal del centro de Penonomé con tiendas y un puesto ambulante' },
    growth: { key: 'penonome-crecimiento', alt: 'Edificio comercial moderno junto a construcciones bajas en el centro de Penonomé' },
    heritage: { key: 'penonome-museo', alt: 'Fachada del Museo de Penonomé, en una casa de arquitectura tradicional' }
  },
  scenarios: [
    { key: 'conservador', label: 'Conservador', gdpRate: 0.0159, popRate: 0.0107, why: 'Crecimiento real medio de Coclé entre 2018 y 2024 (incluye la caída de 2020) y crecimiento de la población de Coclé entre los censos de 2010 y 2023.' },
    { key: 'base', label: 'Base', gdpRate: 0.0410, popRate: 0.0152, why: 'Crecimiento real medio de Coclé entre 2022 y 2024, ya sin el rebote de la pandemia, y ritmo de crecimiento de la población de Penonomé entre 2010 y 2023.' },
    { key: 'dinamico', label: 'Dinámico', gdpRate: 0.0645, popRate: 0.0170, why: 'Si se sostuviera el crecimiento real de Coclé de 2024 (6.45 %) y la población creciera como entre 2000 y 2010. Es un techo, no una previsión.' }
  ],
  texts: {
    importance: { title: 'El centro de gravedad de Coclé', html: `<p>Penonomé es la capital de Coclé y su distrito más grande: ocupa el 34.5 % del territorio provincial y en el Censo de 2023 tenía 104,326 habitantes, el <strong>38.9 %</strong> de la provincia. Desde 2010 su población creció 21.7 %, más que Coclé (14.8 %) y que el país (19.3 %): la provincia crece, sobre todo, en Penonomé.</p>
<p>Su peso económico es aún mayor que su peso demográfico. Allí trabaja el <strong>43.2 %</strong> de los ocupados de Coclé y el 55.1 % de los que se dedican al campo. Uno de cada cuatro habitantes del distrito vive en la cabecera, donde se concentran el comercio, las oficinas públicas y los servicios; el resto se reparte en quince corregimientos con fuerte componente rural.</p>` },
    production: { title: '¿Cuánto produce Penonomé al año?', html: `<p>No existe una cifra oficial: el INEC publica el producto interno bruto (PIB) por provincia, no por distrito. Por eso construimos una <strong>estimación</strong>. Repartimos lo que produce cada actividad de Coclé según la parte de Penonomé en el empleo de esa actividad, y tratamos aparte la electricidad, porque las centrales eólicas producen mucho valor con poco empleo.</p>
<p>El resultado: unos <strong>1,117 millones de balboas en 2024</strong>, el 43.2 % de la producción de Coclé. Comprobamos esa cifra con otros dos métodos independientes, la población y los ingresos de los hogares. Todos caen entre <strong>997 y 1,160 millones</strong>: ese es nuestro intervalo de incertidumbre. Por habitante, son unos 10,000 balboas al año, algo más que el promedio de Coclé y la mitad del promedio nacional, que eleva la economía de la capital y de Colón.</p>` },
    structure: { title: 'Qué produce: construcción, Estado, campo y viento', html: `<p>En Coclé, las actividades que más valor generan son la construcción, la industria, la producción del Estado (salud, educación, administración) y el sector agropecuario. En Penonomé el campo pesa más que en el resto de la provincia: el 28.9 % de sus ocupados trabaja en actividades agropecuarias, frente al 22.7 % de Coclé. Y es la capital administrativa, sede de oficinas públicas y del principal hospital provincial.</p>
<p>La lectura de esta estructura es doble: el empleo depende mucho de actividades de baja productividad (agricultura familiar, comercio informal), mientras que el valor más alto por trabajador lo aportan sectores con poco empleo local, como la generación eléctrica.</p>` },
    energy: { title: 'El viento: mucho valor, poco empleo', html: `<p>Las tres centrales eólicas del país están en el distrito, en los corregimientos de El Coco y Toabré: 336 megavatios, el 6.56 % de la capacidad instalada de Panamá. En 2025 generaron 715.5 gigavatios hora, el <strong>5.27 %</strong> de toda la electricidad producida en el país.</p>
<p>Ese peso explica por qué Penonomé produce más por habitante que el resto de Coclé. Pero una central eólica, una vez construida, emplea a pocas personas, y sus ganancias van a sus accionistas, que en general no viven en el distrito. Para el bolsillo local, el viento se nota sobre todo durante la construcción (empleo temporal, alquileres, comercio), en los arriendos de tierras y en los impuestos municipales y nacionales que pagan las empresas. Su rendimiento medio en 2025 fue del 24 % de su capacidad: el viento sopla con fuerza en la estación seca y menos el resto del año.</p>` },
    pocket: { title: 'Lo que llega al bolsillo', html: `<p>Aquí está la paradoja. Según el censo, la mitad de los hogares del distrito vivía con <strong>600 balboas al mes o menos</strong>, y la mitad de los ocupados ganaba 300 o menos. En la cabecera, las medianas suben a 1,200 y 700 balboas. Con 28,547 hogares, la masa de ingresos calculada con la mediana ronda los 206 millones al año, apenas una quinta parte de lo que estimamos que produce el distrito.</p>
<p>La diferencia no es un error. La mediana es menor que la media; los ingresos declarados en un censo suelen quedarse cortos; y, sobre todo, una parte grande del valor producido no se convierte en ingreso de los hogares del distrito: son ganancias de centrales y empresas con dueños fuera, desgaste de equipos e impuestos. Por eso un PIB alto no garantiza bienestar local.</p>
<p>En Coclé, el desempleo de septiembre de 2025 (7.1 %) era menor que el nacional (10.4 %), pero la informalidad era mayor: 56.9 % frente a 47.1 %. La mediana del salario de los asalariados de Coclé, 658 balboas, equivale al 87 % de la nacional. Y la canasta básica de alimentos del interior urbano subió 5.0 % en un año, hasta 351.15 balboas en agosto de 2026, más rápido que la de la capital (2.6 %).</p>` },
    urban: { title: 'Crecimiento urbano y vivienda', html: `<p>El crecimiento se concentra en la cabecera, que tiene 484 habitantes por kilómetro cuadrado, y en tres corregimientos que superan los 100 habitantes por kilómetro cuadrado: Cañaveral, Pajonal y General Victoriano Lorenzo, frente a 61 del conjunto del distrito. El censo contó 28,547 viviendas ocupadas, con 3.7 personas por vivienda.</p>
<p>No hay una fuente oficial y abierta de precios de terrenos ni de viviendas por distrito, así que no publicamos un valor del patrimonio inmobiliario: sería inventarlo. Lo que sí muestran los datos es dónde faltan servicios: 1,695 viviendas sin agua potable, 2,642 con piso de tierra, 2,195 sin luz eléctrica, 4,493 que cocinan con leña y 11,957 sin acceso a internet. Penonomé concentra el 58 % de las viviendas de Coclé sin agua potable y el 58 % de las que tienen piso de tierra.</p>` },
    infrastructure: { title: 'Infraestructura que cambia la economía local', html: `<p>La obra pública más grande en curso es el nuevo Hospital Aquilino Tejeira. Según la prensa, se adjudicó por 166.5 millones de balboas y, tras cuatro adendas, su costo llegó a 214 millones; en julio de 2026, durante una visita del contralor, se informó un avance del 76 % y la entrega se estimaba para julio de 2027. Son cifras periodísticas: no encontramos el documento oficial con el costo vigente.</p>
<p>Un hospital regional de ese tamaño atrae personal médico, pacientes de toda la provincia y servicios a su alrededor (farmacias, laboratorios, alojamiento, transporte y comida). A escala local, los proyectos de las juntas comunales y del municipio financiados con el impuesto de inmuebles y el programa PIOPSM se publican, con su monto, en el portal de la Autoridad Nacional de Descentralización.</p>` },
    opportunities: { title: 'Dónde están las oportunidades', html: `<p>Esta es nuestra interpretación de los datos, no una recomendación de inversión:</p>
<ul>
<li><strong>Servicios básicos.</strong> Agua potable, saneamiento, electrificación rural y conectividad: el déficit está medido por vivienda y concentrado en el distrito.</li>
<li><strong>Salud y servicios alrededor del hospital.</strong> Cuando abra, aumentará la demanda de vivienda para personal, comercio y transporte en la cabecera.</li>
<li><strong>Agroindustria.</strong> Casi tres de cada diez ocupados trabajan en el campo; transformar y comercializar lo que producen retiene más valor en el distrito.</li>
<li><strong>Comercio y servicios en la cabecera.</strong> Allí los ingresos del hogar duplican la mediana del distrito.</li>
<li><strong>Formalización.</strong> Con más de la mitad del empleo provincial en la informalidad, la contabilidad, el crédito y los seguros para pequeños negocios tienen mercado.</li>
</ul>` },
    outlook: { title: 'Penonomé en 2030 y 2035', html: `<p>Proyectamos la producción estimada de 2024 con tres escenarios construidos con datos oficiales de Coclé y del propio distrito. Las cifras están en balboas de 2024, sin inflación. En el escenario base, Penonomé produciría unos <strong>1,420 millones en 2030</strong> y <strong>1,740 millones en 2035</strong>, con unos 132,000 habitantes. Combinando el escenario conservador con el extremo bajo del intervalo y el dinámico con el alto, el rango para 2035 va de unos 1,190 a 2,300 millones.</p>
<p>La diferencia entre escenarios depende menos del viento, que ya está instalado, que de tres factores: la apertura del hospital, la inversión en agua y vías, y que el comercio de la cabecera siga atrayendo a la provincia.</p>` },
    limits: { title: 'Qué no sabemos todavía', html: `<ul>
<li>No hay PIB oficial por distrito: la producción de Penonomé es una estimación con intervalo.</li>
<li>No hay precios oficiales y abiertos de terrenos, viviendas ni alquileres por distrito: no publicamos valores inmobiliarios.</li>
<li>No pudimos verificar el presupuesto municipal de 2026: la Gaceta Oficial no permitió la descarga automática y el sitio del municipio no respondió.</li>
<li>El costo y el avance del hospital provienen de la prensa.</li>
<li>Los ingresos del censo son declarados y se miden con la mediana; el desempleo, la informalidad y los salarios recientes solo existen a escala provincial.</li>
<li>La proyección del INEC para 2024 (111,457 habitantes) es mayor que el censo de 2023 (104,326): el INEC ajusta la población con supuestos propios. Usamos la proyección para los cálculos por habitante y el censo para comparar distritos.</li>
</ul>` }
  },
  related: [['costo-de-vida', 'Por qué vivir cuesta más'], ['sectores-productivos', 'Qué sectores generan riqueza y empleo'], ['crecimiento-y-salarios', 'Por qué crecer no sube los salarios'], ['nueva-factura-electrica-2027', 'La nueva factura eléctrica']]
};
