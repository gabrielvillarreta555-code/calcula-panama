// Pruebas de los datos públicos 0.4: conversión de OpenStreetMap sin datos personales, corregimiento por
// coordenadas, validación, licencia y lectura de sitios web (JSON-LD y robots.txt). Datos ficticios.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { convertirOverpass, limitesDesdeOverpass, sectorDe, armarAnillos, validarPublico, horarioEnPalabras, reglaDe, consultaOverpass, precioVisible, fichaVieja } from '../src/lib/publico.mjs';
import { extraerJsonLd, permitidoPorRobots } from '../src/lib/sitios.mjs';

const leer = (f: string) => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url), 'utf8'));
const mapeo = leer('comercio/mapeo-osm.json');
const catalogo = leer('comercio/catalogo.json');
const categorias = leer('categorias.json');
const { sectores } = leer('sectores.json');
const negociosPrueba = leer('negocios-prueba.json');

// Respuesta de Overpass ficticia: dos corregimientos cuadrados y algunos comercios.
const cuadro = (lat0: number, lng0: number, lat1: number, lng1: number) => [
  { lat: lat0, lon: lng0 }, { lat: lat0, lon: lng1 }, { lat: lat1, lon: lng1 }, { lat: lat1, lon: lng0 }, { lat: lat0, lon: lng0 }];
const overpass = {
  elements: [
    { type: 'node', id: 11, lat: 8.515, lon: -80.355, tags: { name: 'Agro Ficticio Uno', shop: 'agrarian', phone: '+507 6000-0000', email: 'dueno@example.com', 'contact:whatsapp': '+50760000000', operator: 'Fulano de Tal', opening_hours: 'Mo-Sa 07:00-17:00; Su off', website: 'https://example.com/agro', 'addr:street': 'Calle Falsa', 'addr:housenumber': '12' } },
    { type: 'way', id: 22, center: { lat: 8.47, lon: -80.33 }, tags: { name: 'Mercadito Ficticio', amenity: 'marketplace', website: 'http://inseguro.example.com' } },
    { type: 'node', id: 33, lat: 8.5, lon: -80.35, tags: { shop: 'agrarian' } },
    { type: 'node', id: 44, lat: 8.5, lon: -80.35, tags: { name: 'Banco Ficticio', amenity: 'bank' } },
    { type: 'node', id: 55, lat: 9.5, lon: -79.5, tags: { name: 'Lejos Ficticio', shop: 'hardware' } },
    { type: 'node', id: 66, lat: 8.6, lon: -80.6, tags: { name: 'Sin Sector Ficticio', shop: 'hardware' } },
    { type: 'relation', id: 101, tags: { boundary: 'administrative', admin_level: '8', name: 'Penonomé' },
      members: [
        // El límite viene partido en dos tramos, uno al revés, como suele venir de OpenStreetMap.
        { type: 'way', role: 'outer', geometry: cuadro(8.49, -80.38, 8.54, -80.34).slice(0, 3) },
        { type: 'way', role: 'outer', geometry: cuadro(8.49, -80.38, 8.54, -80.34).slice(2).reverse() }
      ] },
    { type: 'relation', id: 102, tags: { boundary: 'administrative', admin_level: '8', name: 'El Coco' },
      members: [{ type: 'way', role: 'outer', geometry: cuadro(8.45, -80.36, 8.49, -80.30) }] }
  ]
};

test('la consulta de Overpass pide comercios con nombre y límites de corregimientos de Penonomé', () => {
  const q = consultaOverpass();
  assert.match(q, /"name"="Penonomé"/);
  assert.match(q, /\["shop"\]\["name"\]/);
  assert.match(q, /admin_level"="8"/);
});

test('armarAnillos une tramos sueltos en un anillo cerrado', () => {
  const anillos = armarAnillos([[[0, 0], [1, 0]], [[1, 1], [1, 0]], [[1, 1], [0, 1], [0, 0]]]);
  assert.equal(anillos.length, 1);
  assert.deepEqual(anillos[0]![0], anillos[0]![anillos[0]!.length - 1]);
});

test('el corregimiento sale de las coordenadas', () => {
  const limites = limitesDesdeOverpass(overpass, sectores);
  assert.deepEqual(limites.map(l => l.sector).sort(), ['el-coco', 'penonome-cabecera']);
  assert.equal(sectorDe(8.515, -80.355, limites), 'penonome-cabecera');
  assert.equal(sectorDe(8.47, -80.33, limites), 'el-coco');
  assert.equal(sectorDe(8.6, -80.6, limites), undefined);
});

test('la conversión copia solo datos comerciales: nunca teléfono, correo, WhatsApp ni operador', () => {
  const { fichas, descartados } = convertirOverpass(overpass, { fecha: '2026-12-20', fuente: 'osm-2026-12-20', mapeo, limites: limitesDesdeOverpass(overpass, sectores) });
  const texto = JSON.stringify(fichas);
  for (const prohibido of ['6000-0000', 'dueno@example.com', '50760000000', 'Fulano']) assert.ok(!texto.includes(prohibido), `no debe copiar ${prohibido}`);
  const agro = fichas.find(f => f.id === 'osm-node-11')!;
  assert.equal(agro.categoria, 'agropecuarias');
  assert.equal(agro.sector, 'penonome-cabecera');
  assert.equal(agro.direccion, 'Calle Falsa 12');
  assert.equal(agro.web, 'https://example.com/agro');
  assert.equal(agro.slug, 'agro-ficticio-uno-n11');
  const mercado = fichas.find(f => f.id === 'osm-way-22')!;
  assert.equal(mercado.web, undefined, 'solo se copian webs https');
  assert.equal(mercado.sector, 'el-coco');
  assert.deepEqual(descartados, { sinNombre: 1, sinTipoConocido: 1, sinUbicacion: 0, fueraDeCocle: 1 });
  assert.equal(fichas.find(f => f.id === 'osm-node-66')!.sector, undefined, 'sin corregimiento no se inventa uno');
});

test('las fichas convertidas pasan la validación de producción', () => {
  const { fichas } = convertirOverpass(overpass, { fecha: '2026-12-20', fuente: 'osm-2026-12-20', mapeo, limites: limitesDesdeOverpass(overpass, sectores) });
  const pub = { fuentes: [{ id: 'osm-2026-12-20', tipo: 'fuente-publica', descripcion: 'OpenStreetMap', fecha: '2026-12-20', url: 'https://www.openstreetmap.org/copyright', licencia: 'ODbL-1.0', credito: '© colaboradores de OpenStreetMap' }], fichas, precios: [] };
  // «Ficticio» delata un dato de prueba: en producción se rechaza, como debe ser.
  const errores = validarPublico(pub, { modo: 'produccion', hoy: '2026-12-21', mapeo, catalogo, categorias, sectores, idsEstablecimientos: new Set() });
  assert.ok(errores.length > 0 && errores.every(e => /parece de prueba/.test(e)));
  const limpias = fichas.map(f => ({ ...f, nombre: f.nombre.replace(' Ficticio', ' Real') }));
  assert.deepEqual(validarPublico({ ...pub, fichas: limpias }, { modo: 'produccion', hoy: '2026-12-21', mapeo, catalogo, categorias, sectores, idsEstablecimientos: new Set() }), []);
});

test('la validación rechaza teléfonos, ids de prueba, licencia ausente y reclamos rotos', () => {
  const base = leer('comercio/prueba/publico.json');
  const opciones = { mapeo, catalogo, categorias, sectores, idsEstablecimientos: new Set<string>(negociosPrueba.map((n: any) => n.id)), hoy: '2026-12-21' };
  assert.deepEqual(validarPublico(base, { ...opciones, modo: 'prueba' }), [], 'los datos de prueba son válidos');
  const errores = validarPublico(base, { ...opciones, modo: 'produccion' });
  assert.ok(errores.some(e => /id de prueba/.test(e)) && errores.some(e => /dato de prueba/.test(e)), 'los datos de prueba no pasan en producción');
  const conTelefono = structuredClone(base);
  conTelefono.fichas[0].telefono = '60000000';
  conTelefono.fuentes[0].licencia = '';
  conTelefono.fichas[1].reemplazadaPor = 'no-existe';
  const e2 = validarPublico(conTelefono, { ...opciones, modo: 'prueba' });
  assert.ok(e2.some(e => /campo no permitido «telefono»/.test(e)));
  assert.ok(e2.some(e => /licencia/.test(e)));
  assert.ok(e2.some(e => /reemplazadaPor/.test(e)));
});

test('los datos públicos de producción son válidos', () => {
  const pub = leer('comercio/produccion/publico.json');
  const establecimientos = leer('comercio/produccion/establecimientos.json');
  const negocios = leer('negocios.json');
  const hoy = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
  assert.deepEqual(validarPublico(pub, { modo: 'produccion', hoy, mapeo, catalogo, categorias, sectores, idsEstablecimientos: new Set([...negocios, ...establecimientos].map((x: any) => x.id)) }), []);
});

test('un precio oficial no se muestra en producción hasta que una persona lo revisa', () => {
  const [precio] = leer('comercio/produccion/publico.json').precios;
  assert.equal(precioVisible(precio, 'produccion'), false);
  assert.equal(precioVisible({ ...precio, revisado: '2026-12-22' }, 'produccion'), true);
});

test('una ficha pública de más de seis meses se marca como vieja', () => {
  assert.equal(fichaVieja({ actualizado: '2026-03-01' }, '2026-12-21'), true);
  assert.equal(fichaVieja({ actualizado: '2026-12-10' }, '2026-12-21'), false);
});

test('el mapeo cubre productos y categorías que existen, y reconoce shop antes que amenity', () => {
  assert.deepEqual(validarPublico({ fuentes: [], fichas: [], precios: [] }, { modo: 'prueba', hoy: '2026-12-21', mapeo, catalogo, categorias, sectores, idsEstablecimientos: new Set() }), []);
  assert.equal(reglaDe({ shop: 'hardware', amenity: 'marketplace' }, mapeo).etiqueta, 'shop=hardware');
  assert.equal(reglaDe({ amenity: 'bank' }, mapeo), undefined);
});

test('el horario de OpenStreetMap se lee en español', () => {
  assert.equal(horarioEnPalabras('Mo-Sa 07:00-17:00; Su off'), 'lun a sáb 07:00-17:00; dom cerrado');
  assert.equal(horarioEnPalabras('24/7'), 'Abierto las 24 horas');
});

test('robots.txt: se respeta lo que el sitio no deja leer', () => {
  const robots = 'User-agent: Googlebot\nDisallow:\n\nUser-agent: *\nDisallow: /privado\nAllow: /privado/catalogo\n';
  assert.equal(permitidoPorRobots(robots, '/'), true);
  assert.equal(permitidoPorRobots(robots, '/privado/x'), false);
  assert.equal(permitidoPorRobots(robots, '/privado/catalogo/maiz'), true);
  assert.equal(permitidoPorRobots('User-agent: *\nDisallow: /\n', '/'), false);
});

test('JSON-LD: se leen productos con precio y el horario, y se ignoran teléfonos', () => {
  const html = `<html><script type="application/ld+json">{"@context":"https://schema.org","@graph":[
    {"@type":"Store","name":"Agro Ficticio","openingHours":"Mo-Sa 07:00-17:00","telephone":"+507 6000-0000","priceRange":"$"},
    {"@type":"Product","name":"Maíz en grano, quintal","offers":{"@type":"Offer","price":"27.50","priceCurrency":"USD","availability":"https://schema.org/InStock"}}]}</script>
    <script type="application/ld+json">{ roto </script></html>`;
  const r = extraerJsonLd(html) as { productos: unknown[]; negocio: { nombre?: string; horario?: string } };
  assert.equal(r.negocio.nombre, 'Agro Ficticio');
  assert.equal(r.negocio.horario, 'Mo-Sa 07:00-17:00');
  assert.ok(!JSON.stringify(r).includes('6000-0000'));
  assert.deepEqual(r.productos, [{ nombre: 'Maíz en grano, quintal', ofertas: [{ precio: 27.5, moneda: 'USD', disponibilidad: 'https://schema.org/InStock' }] }]);
});

test('una ficha retirada a pedido de su dueño no puede seguir publicada', () => {
  const base = leer('comercio/prueba/publico.json');
  const opciones = { mapeo, catalogo, categorias, sectores, idsEstablecimientos: new Set<string>(negociosPrueba.map((n: any) => n.id)), hoy: '2026-12-21', modo: 'prueba' as const };
  assert.deepEqual(validarPublico({ ...base, retiradas: ['osm-node-1'] }, opciones), []);
  assert.ok(validarPublico({ ...base, retiradas: [base.fichas[0].id] }, opciones).some(e => /retirada/.test(e)));
});

test('un sitio del propio negocio se convierte en referencia «publicado por el establecimiento», sin inventar', async () => {
  const { candidatoAReferencia, extraerMeta } = await import('../src/lib/sitios.mjs');
  const html = `<title> Agro Real | Inicio </title><meta name="description" content="Granos y semillas">
    <script type="application/ld+json">{"@type":"Store","name":"Agro Real","address":{"streetAddress":"Vía Interamericana","addressLocality":"Penonomé"},"geo":{"latitude":"8.51","longitude":"-80.36"},"telephone":"+507 6000-0000"}</script>`;
  const datos = extraerJsonLd(html);
  assert.deepEqual(extraerMeta(html), { titulo: 'Agro Real | Inicio', descripcion: 'Granos y semillas' });
  assert.equal((datos.negocio as any).direccion, 'Vía Interamericana, Penonomé');
  const c = { nombre: 'agro.example.com', url: 'https://agro.example.com/', leido: '2026-12-22', ...datos };
  const r = candidatoAReferencia(c, { catalogo, categoria: 'agropecuarias', sector: 'penonome-cabecera', productos: [{ producto: 'Maíz en grano', venta: 'mayor', unidad: 'quintal', precio: 27.5 }] });
  assert.deepEqual(r.errores, []);
  assert.equal(r.fuente.tipo, 'publicacion-establecimiento');
  assert.equal(r.ofertas[0].evidencia, 'publicado-establecimiento');
  assert.equal(r.ofertas[0].disponibilidad, 'desconocida', 'un sitio no confirma existencias');
  assert.ok(!JSON.stringify(r).includes('6000-0000'), 'sin teléfonos');
  const { validarComercio } = await import('../src/lib/comercio.mjs');
  const errores = validarComercio({ catalogo, rubros: leer('comercio/rubros.json'), lugares: [], establecimientos: [r.referencia], ofertas: r.ofertas, fuentes: [r.fuente], negocios: [], categorias, sectores }, { modo: 'produccion', hoy: '2026-12-22' });
  assert.deepEqual(errores, []);
  const sinLugar = candidatoAReferencia({ nombre: 'x', url: 'https://x.example.com/', leido: '2026-12-22', negocio: {} }, { catalogo, categoria: 'agropecuarias', sector: 'penonome-cabecera', productos: [] });
  assert.ok(sinLugar.errores.some((e: string) => /no dice dónde está/.test(e)));
});
