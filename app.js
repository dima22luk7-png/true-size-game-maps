import { Over } from './src/over.js';
import { CITIES, cityByZone, findCity } from './src/cities.js';

const $ = (id) => document.getElementById(id);
const SITE = 'vicecitypedia.com/en/map-over-your-city';
const CREDIT = '© OpenStreetMap contributors · OpenMapTiles · OpenFreeMap';
const query = new URLSearchParams(location.search);

const world = await (
  await fetch(`worlds/${(query.get('world') ?? 'leonida').replace(/[^\w-]/g, '')}.json`)
).json();
const wide = matchMedia('(min-width: 761px)');
let chosen = null;

const over = (window.over = new Over($('map'), world, {
  lang: 'en',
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
  return near ? chosen.en : over.city();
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
      real.textContent = r.real ?? 'water';
      row.append(game, real);
      return row;
    }),
  );
}

function show(city) {
  chosen = city;
  over.put(city.lon, city.lat, { rot: ($('turn').value * Math.PI) / 180 });
}

$('cities').append(...CITIES.map((c) => new Option(c.en)));
$('find').addEventListener('submit', async (event) => {
  event.preventDefault();
  const text = $('city').value;
  const known = findCity(text);
  if (known) return show(known);
  const town = await over.map.search(text, over.at.x, over.at.y);
  if (!town) return ($('name').textContent = 'Not found: drag the map there');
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
  const title = city ? `${world.game} map over ${city}` : `${world.game} map at true size`;
  const line = `Same scale: ${(world.h / 1609.34).toFixed(1)} miles tall and ${(world.w / 1609.34).toFixed(1)} miles wide`;
  const link = document.createElement('a');
  link.href = URL.createObjectURL(await over.picture({ title, line, site: SITE, credit: CREDIT }));
  link.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.jpg`;
  link.click();
});

$('link').addEventListener('click', async () => {
  const [lon, lat] = over.lonLat;
  const url = new URL(location.href);
  url.search = new URLSearchParams({ at: `${lat.toFixed(3)},${lon.toFixed(3)}`, r: $('turn').value });
  await navigator.clipboard.writeText(url.href);
  $('link').textContent = 'Copied';
  setTimeout(() => ($('link').textContent = 'Copy link'), 1500);
});

const [lat, lon] = (query.get('at') ?? '').split(',').map(Number);
if (Number.isFinite(lat) && Number.isFinite(lon)) {
  $('turn').value = query.get('r') ?? 0;
  $('deg').textContent = `${$('turn').value}°`;
  show({ en: '', lat, lon });
  chosen = null;
} else show(cityByZone() ?? findCity('New York'));
