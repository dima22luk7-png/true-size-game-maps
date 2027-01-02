import { Over } from './src/over.js';
import { CITIES, cityByZone, findCity } from './src/cities.js';

const $ = (id) => document.getElementById(id);
const SITE = 'vicecitypedia.com/en/map-over-your-city';
const CREDIT = '© OpenStreetMap contributors · OpenMapTiles · OpenFreeMap';
const query = new URLSearchParams(location.search);
const lang = (query.get('lang') ?? navigator.language).startsWith('zh') ? 'zh' : 'en';
const km = (m) => (m / 1000).toFixed(1);
const miles = (m) => (m / 1609.34).toFixed(1);
const TEXT = {
  en: {
    water: 'water',
    lost: 'Not found: drag the map there',
    copied: 'Copied',
    copy: 'Copy link',
    title: (game, city) => (city ? `${game} map over ${city}` : `${game} map at true size`),
    line: (w) => `Same scale: ${miles(w.h)} miles tall and ${miles(w.w)} miles wide`,
  },
  zh: {
    water: '水面',
    lost: '没找到，请直接把地图拖过去',
    copied: '已复制',
    copy: '复制链接',
    title: (game, city) => (city ? `把 ${game} 地图放到${city}` : `${game} 地图的真实大小`),
    line: (w) => `同一比例：南北 ${km(w.h)} 公里，东西 ${km(w.w)} 公里`,
  },
}[lang];
if (lang === 'zh') {
  document.documentElement.lang = 'zh-CN';
  for (const node of document.querySelectorAll('[data-zh]')) node.textContent = node.dataset.zh;
  $('city').placeholder = '输入城市，例如 上海';
}

const world = await (
  await fetch(`worlds/${(query.get('world') ?? 'leonida').replace(/[^\w-]/g, '')}.json`)
).json();
const wide = matchMedia('(min-width: 761px)');
let chosen = null;

const over = (window.over = new Over($('map'), world, {
  lang,
  // On a wide screen the panel covers the left side, so the game map is centred in what is left.
  pad: () => (wide.matches ? 360 : 0),
  onMove: () => ($('name').textContent = place()),
  onIdle: showNames,
}));

// The city the game map lies on: the one that was picked, until it is dragged away from it.
function place() {
  const [lon, lat] = over.lonLat;
  const near =
    chosen &&
    Math.hypot((lat - chosen.lat) * 111, (lon - chosen.lon) * 111 * Math.cos((lat * Math.PI) / 180)) < 14;
  return near ? (chosen[lang] ?? chosen.en) : over.city();
}

async function showNames() {
  $('name').textContent = place();
  const main = world.places
    .filter((p) => p.s === 1)
    .slice(0, 6)
    .map((p) => p.id);
  const rows = (await over.under(main)).filter((r) => r.real || r.wet);
  $('under').replaceChildren(
    ...rows.map((r) => {
      const row = document.createElement('div');
      const game = document.createElement('dt');
      const real = document.createElement('dd');
      game.textContent = r.game;
      real.textContent = r.real ?? TEXT.water;
      row.append(game, real);
      return row;
    }),
  );
}

function show(city) {
  chosen = city;
  over.put(city.lon, city.lat, { rot: ($('turn').value * Math.PI) / 180 });
}

$('cities').append(...CITIES.map((c) => new Option(c[lang] ?? c.en)));
$('find').addEventListener('submit', async (event) => {
  event.preventDefault();
  const text = $('city').value;
  const known = findCity(text);
  if (known) return show(known);
  const town = await over.map.search(text, over.at.x, over.at.y);
  if (!town) return ($('name').textContent = TEXT.lost);
  const lat = (Math.atan(Math.sinh(Math.PI * (1 - 2 * town.y))) * 180) / Math.PI;
  show({ en: town.name, lat, lon: town.x * 360 - 180 });
});

$('turn').addEventListener('input', () => {
  const degrees = Math.abs($('turn').value) < 4 ? 0 : +$('turn').value;
  $('deg').textContent = `${degrees}°`;
  over.setRotation((degrees * Math.PI) / 180);
});

for (const button of document.querySelectorAll('[data-zoom]'))
  button.addEventListener('click', () => over.zoomBy(+button.dataset.zoom));

$('picture').addEventListener('click', async () => {
  const city = place();
  const title = TEXT.title(world.game, city);
  const link = document.createElement('a');
  link.href = URL.createObjectURL(await over.picture({ title, line: TEXT.line(world), site: SITE, credit: CREDIT }));
  link.download = `${title.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')}.jpg`;
  link.click();
});

$('link').addEventListener('click', async () => {
  const [lon, lat] = over.lonLat;
  const url = new URL(location.href);
  url.search = new URLSearchParams({ ...(lang === 'zh' && { lang }), at: `${lat.toFixed(3)},${lon.toFixed(3)}`, r: $('turn').value });
  await navigator.clipboard.writeText(url.href);
  $('link').textContent = TEXT.copied;
  setTimeout(() => ($('link').textContent = TEXT.copy), 1500);
});

const [lat, lon] = (query.get('at') ?? '').split(',').map(Number);
if (Number.isFinite(lat) && Number.isFinite(lon)) {
  $('turn').value = query.get('r') ?? 0;
  $('deg').textContent = `${$('turn').value}°`;
  show({ en: '', lat, lon });
  chosen = null;
} else show(cityByZone() ?? findCity('New York'));
