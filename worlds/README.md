# Adding a game

A game is one JSON file. Everything is in **metres from the centre of the map**: `x` grows to the east, `y` to the north.

```json
{
  "id": "leonida",
  "game": "GTA 6",
  "scale": "Official printed map: 2 inches = 1 mile",
  "w": 11947,
  "h": 17091,
  "land": [[[x, y], [x, y]]],
  "urban": [[[x, y]]],
  "roads": [[[x, y]]],
  "runways": [[[x, y]]],
  "places": [{ "id": "vc", "en": "Vice City", "p": [2677, -617], "s": 1 }]
}
```

| Field              | What it is                                                                                                  |
| ------------------ | ----------------------------------------------------------------------------------------------------------- |
| `scale`            | Where the scale comes from, in one sentence. A map without a source for its scale is not accepted.          |
| `w`, `h`           | Width and height of the land in metres.                                                                     |
| `land`             | Coastline: closed rings, lakes are rings too (even-odd fill).                                               |
| `urban`            | Built-up areas, drawn lighter. Can be `[]`.                                                                 |
| `roads`, `runways` | Lines. Main roads only: this is a silhouette, not a road atlas.                                             |
| `places`           | Names. `s`: 1 = big city, 2 = town, 3 = only when zoomed in. Other languages are optional (`"ru"`, `"de"`). |

## Rules

1. Trace the outline yourself from a map the publisher has released, or from your own measurements. No data taken from game files, no copies of other people's map sites.
2. Say how you got the scale: a printed scale bar, a measured drive at a known speed, a known object.
3. Keep it under 100 KB. About 4,000 points is plenty for a coastline.
