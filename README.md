# True-size game maps

English | [简体中文](README.zh-CN.md)

Put a video game map on top of a real one, at the same scale. The first map is **Leonida from GTA 6**.

![Leonida over New York, London, Paris and Tokyo](docs/demo.gif)

**Try it: [vicecitypedia.com/en/map-over-your-city](https://vicecitypedia.com/en/map-over-your-city/)**  
**Demo of this repository: [dima22luk7-png.github.io/true-size-game-maps](https://dima22luk7-png.github.io/true-size-game-maps/)**

- Search any city in the world, or a small town near the one on screen
- Drag, rotate and zoom with a mouse, a finger or the keyboard
- See which real district lies under each place in the game
- Save a 1600×1600 picture or copy a link to your spot
- No build step, no dependencies, no API key

## Run it

The page loads its files with `fetch`, so it needs a local web server:

```sh
git clone https://github.com/dima22luk7-png/true-size-game-maps.git
cd true-size-game-maps
python -m http.server 8000
```

Open http://localhost:8000. A link can carry a place and a rotation: `?at=48.857,2.345&r=30`.

## How it works

The whole thing is one `<canvas>` and about 1,100 lines of plain JavaScript, plus a list of cities.

| File                  | What it does                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------------ |
| `src/mvt.js`          | Reads vector tiles                                                                               |
| `src/basemap.js`      | Draws the dark world map from [OpenFreeMap](https://openfreemap.org) tiles and finds place names |
| `src/over.js`         | Draws the game map at true size, handles dragging and rotation, exports the picture              |
| `src/cities.js`       | City search in English and Russian, big cities also in Chinese                                   |
| `worlds/leonida.json` | Outline, main roads and place names of Leonida, in metres                                        |

Web maps stretch land the further you go from the equator. The game map is resized for the latitude it lies on, so it stays the same size in kilometres in Oslo and in Singapore.

```js
import { Over } from './src/over.js';

const world = await (await fetch('worlds/leonida.json')).json();
const over = new Over(document.querySelector('canvas'), world, { lang: 'en' });

over.put(-0.128, 51.507); // longitude, latitude
over.setRotation(Math.PI / 6);
await over.under(['vc', 'pg']); // real places under Vice City and Port Gellhorn
await over.picture({ title: 'Over London' }); // JPEG blob
```

## How accurate is the size?

The outline is traced from the official printed map of Leonida, which has its own scale: 2 inches = 1 mile. That gives 7.4 miles (11.9 km) from west to east and 10.6 miles (17.1 km) from north to south. The coastline is simplified, and small lakes and creeks are left out.

## Add your game

Los Santos, Night City, Skyrim, your own project: a game is one JSON file. The format and the three rules are in [worlds/README.md](worlds/README.md). Pull requests are welcome.

## Credits

- Real-world map: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, [OpenMapTiles](https://openmaptiles.org/), tiles by [OpenFreeMap](https://openfreemap.org/). Keep this credit visible if you reuse the page.
- Font: [Oswald](https://github.com/googlefonts/OswaldFont), SIL Open Font License 1.1 (`fonts/OFL.txt`).
- Made by [ViceCityPedia](https://vicecitypedia.com), a fan site about GTA 6. Looking for safes, cars and collectibles instead? That is the [GTA 6 interactive map](https://vicecitypedia.com/en/map/).

This is an unofficial fan project. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. GTA, Leonida and Vice City belong to their owners. The MIT license covers the code, not the games.
