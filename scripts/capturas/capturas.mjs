// Renueva las capturas y la portada de la documentación, en claro y en oscuro.
//
//   pnpm build && pnpm preview
//   node scripts/capturas/capturas.mjs http://localhost:4321
import { join } from 'node:path'
import { estudio, imagen, marco, png } from './estudio.mjs'

const url = process.argv[2] ?? 'http://localhost:4321'
const RAIZ = join(import.meta.dirname, '../..')
const { navegador, pintar, cerrar } = await estudio(join(RAIZ, 'docs/capturas'))
const icono = imagen(join(RAIZ, 'public/icons/favicon.svg'))
const TEMAS = [['dark', false], ['light', true]]

async function abrir(claro, opciones = {}, ruta = '/') {
  const contexto = await navegador.newContext({
    viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, locale: 'es-ES', timezoneId: 'Europe/Madrid',
    // Sin animaciones: así está todo a la vista desde el principio.
    reducedMotion: 'reduce', colorScheme: claro ? 'light' : 'dark', ...opciones,
  })
  const pagina = await contexto.newPage()
  await pagina.goto(new URL(ruta, url).href)
  await pagina.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y)
      await new Promise((listo) => setTimeout(listo, 80))
    }
    window.scrollTo(0, 0)
    await document.fonts.ready
    // Las que no se ven, como el logo del otro tema, no se llegan a cargar nunca.
    await Promise.all([...document.images].filter((foto) => foto.offsetParent).map((foto) => foto.decode().catch(() => {})))
  })
  await pagina.waitForTimeout(300)
  return pagina
}
const web = (nombre, foto, claro) => pintar(nombre, marco({ titulo: 'robertcanoe.dev', claro }, foto, 1000), { ancho: 1040, alto: 800, escala: 1.6 })
const zona = (nombre, foto, claro) => pintar(nombre, marco({ claro }, foto, 860), { ancho: 900, alto: 800, escala: 1.6 })
const movil = (nombre, foto) => pintar(nombre, marco({ tipo: 'movil' }, foto, 408), { ancho: 440, alto: 960, escala: 1.4 })

async function tema([nombre, claro]) {
  const pagina = await abrir(claro)
  const inicio = png(await pagina.screenshot())
  await web(`inicio-${nombre}`, inicio, claro)
  for (const seccion of ['experiencia', 'proyectos', 'sobre-mi']) {
    // El menú va fijo y taparía el título. Se deja un margen alrededor de la sección.
    const caja = await pagina.locator(`#${seccion}`).boundingBox()
    const y = await pagina.evaluate(() => window.scrollY)
    const foto = await pagina.screenshot({
      fullPage: true, style: 'header { visibility: hidden }',
      clip: { x: caja.x - 32, y: caja.y + y - 36, width: caja.width + 64, height: caja.height + 72 },
    })
    await zona(`${seccion}-${nombre}`, png(foto), claro)
  }
  await web(`no-encontrada-${nombre}`, png(await (await abrir(claro, {}, '/no-existe')).screenshot()), claro)

  const mano = await abrir(claro, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  const enMano = png(await mano.screenshot())
  await movil(`movil-inicio-${nombre}`, enMano)
  await mano.evaluate(() => document.querySelector('#proyectos').scrollIntoView())
  await mano.waitForTimeout(300)
  await movil(`movil-proyectos-${nombre}`, png(await mano.screenshot()))

  const [tinta, azul, fondo, linea] = claro
    ? ['#0f172a', '#1d4ed8', 'radial-gradient(900px 700px at 96% 104%, #bfdbfe 0%, #fff0 70%), linear-gradient(120deg, #f8fafc, #e8eef7)', '#0f172a0f']
    : ['#f8fafc', '#60a5fa', 'radial-gradient(1000px 760px at 96% 108%, #1e40af 0%, #0000 68%), linear-gradient(120deg, #020617, #0b1530)', '#ffffff0f']
  await pintar(`portada-${nombre}`, `
    <div style="position:relative;width:1600px;height:900px;border-radius:36px;overflow:hidden;color:${tinta};background:${fondo}">
      <div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg, ${linea} 0 1px, #0000 1px 40px), repeating-linear-gradient(90deg, ${linea} 0 1px, #0000 1px 40px);mask:linear-gradient(180deg, #000, #0000 80%)"></div>
      <div style="position:absolute;left:110px;top:214px">
        <div style="display:grid;place-items:center;width:132px;height:132px;border-radius:30px;background:${claro ? '#fff' : '#0b1326'};box-shadow:0 18px 40px #0006, inset 0 0 0 2px ${claro ? '#0f172a14' : '#ffffff24'}"><img src="${icono}" width="96" height="96"></div>
        <h1 style="font-size:92px;font-weight:700;line-height:1;margin:38px 0 26px;letter-spacing:-.015em">Roberto<br>Cano</h1>
        <p style="font-size:38px;line-height:1.32;opacity:.88">Sistemas SCADA<br>y <span style="color:${azul}">desarrollo web</span></p>
      </div>
      <div style="position:absolute;left:640px;top:120px;filter:drop-shadow(0 30px 40px #0008)">${marco({ titulo: 'robertcanoe.dev', claro }, inicio, 1010)}</div>
      <div style="position:absolute;left:1262px;top:262px;filter:drop-shadow(0 24px 34px #000a)">${marco({ tipo: 'movil' }, enMano, 270)}</div>
    </div>`)
}
await Promise.all(TEMAS.map(tema))
await cerrar()
