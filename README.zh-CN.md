# 真实大小的游戏地图

[English](README.md) | 简体中文

把电子游戏的地图按同一比例放到真实地图上。第一张地图是 **GTA 6 的雷奥奈达（Leonida）**。

![把 GTA 6 地图放到上海](docs/shanghai-zh.jpg)

**在线体验（中文）：[dima22luk7-png.github.io/true-size-game-maps](https://dima22luk7-png.github.io/true-size-game-maps/?lang=zh&at=31.230,121.474)**  
**完整版（英文）：[vicecitypedia.com/en/map-over-your-city](https://vicecitypedia.com/en/map-over-your-city/)**

- 搜索城市：国内主要城市可以直接输入中文，其他城市输入英文名；也可以搜索当前画面附近的小地方
- 用鼠标、手指或键盘拖动、旋转、缩放
- 查看游戏里的每个地区对应现实中的哪个街区
- 保存 1600×1600 的图片，或复制当前位置的链接
- 无需构建，零依赖，不需要 API 密钥

## 本地运行

页面用 `fetch` 读取文件，所以需要一个本地服务器：

```sh
git clone https://github.com/dima22luk7-png/true-size-game-maps.git
cd true-size-game-maps
python -m http.server 8000
```

然后打开 http://localhost:8000/?lang=zh 。链接可以带上位置和旋转角度：`?lang=zh&at=39.914,116.397&r=30`。

## 实现方式

整个项目就是一个 `<canvas>`，加上大约 1100 行原生 JavaScript 和一份城市列表。

| 文件                  | 作用                                                                          |
| --------------------- | ----------------------------------------------------------------------------- |
| `src/mvt.js`          | 解析矢量瓦片                                                                  |
| `src/basemap.js`      | 用 [OpenFreeMap](https://openfreemap.org) 的瓦片绘制深色世界地图，并查找地名 |
| `src/over.js`         | 按真实大小绘制游戏地图，处理拖动和旋转，导出图片                              |
| `src/cities.js`       | 城市搜索                                                                      |
| `worlds/leonida.json` | 雷奥奈达的轮廓、主要道路和地名，单位为米                                      |

网页地图离赤道越远，陆地被拉伸得越厉害。游戏地图会按所在纬度自动换算，所以放在哈尔滨和新加坡，它的实际公里数都一样。

## 大小准确吗？

轮廓是对照官方印刷版雷奥奈达地图描出来的，那张地图自带比例尺：2 英寸 = 1 英里。换算下来，东西 11.9 公里，南北 17.1 公里。海岸线做了简化，小湖和小溪没有画。

罪恶城、盖尔霍恩港、安柏西亚、大草泽和卡拉加山采用 Rockstar 官网简体中文页面的译名。没有官方译名的地方保留英文。

## 添加你喜欢的游戏

洛圣都、夜之城、天际省，或者你自己的作品：一个游戏就是一个 JSON 文件。格式和三条规则见 [worlds/README.md](worlds/README.md)（英文）。欢迎提交 PR。

## 致谢

- 真实地图：© [OpenStreetMap](https://www.openstreetmap.org/copyright) 贡献者，[OpenMapTiles](https://openmaptiles.org/)，瓦片由 [OpenFreeMap](https://openfreemap.org/) 提供。复用页面时请保留这行署名。
- 字体：[Oswald](https://github.com/googlefonts/OswaldFont)，SIL Open Font License 1.1（`fonts/OFL.txt`）。
- 作者：[ViceCityPedia](https://vicecitypedia.com)，一个 GTA 6 粉丝网站。想找保险箱密码、车辆和收集品，请看 [GTA 6 互动地图](https://vicecitypedia.com/en/map/)（英文）。

这是非官方的粉丝项目，与 Rockstar Games 和 Take-Two Interactive 无关，也未获其认可。GTA、雷奥奈达和罪恶城归其权利人所有。MIT 许可证只适用于代码，不适用于游戏本身。
