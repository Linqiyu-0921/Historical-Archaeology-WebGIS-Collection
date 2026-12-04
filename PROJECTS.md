# 📋 Historical Archaeology WebGIS Projects - Quick Reference
# 历史考古 WebGIS 项目 - 快速参考手册

> 📍 **项目位置**: `XXX-XXXX\Historical-Archaeology-WebGIS-Collection`  
> 📊 **项目总数**: 37+  
> 🗓️ **最后更新**: 2026-04-04

---

## 🎯 快速导航

<!-- AUTO:NAV:START -->
| 分类 | 条目数 | 跳转 |
|------|--------|------|
| 🇨🇳 中国本土项目 | 16 | [查看](#中国本土项目) |
| 🏛️ 历史地图数字化 | 4 | [查看](#历史地图数字化) |
| 📚 学术研究工具 | 9 | [查看](#学术研究工具) |
| 🏺 考古数据平台 | 10 | [查看](#考古数据平台) |
| 🤖 AI 考古工具 | 3 | [查看](#ai-考古工具) |
| 🌍 其他地区项目 | 12 | [查看](#其他地区项目) |
| 🛰️ 卫星影像与环境 | 2 | [查看](#卫星影像与环境) |
| 🌐 在线平台与机构收藏 | 19 | [查看](#在线平台与机构收藏) |
<!-- AUTO:NAV:END -->

---

## 🌟 必看项目 Top 15

<!-- AUTO:TOPLIST:START -->
| 排名 | 项目 | 形态 | 星标 | 一句话描述 |
|-----|------|------|------|-----------|
| 1 | [江山时序 jiangshan-map](#江山时序-jiangshan-map) | 应用 | ⭐9797 | 中国历史交互地图时间轴，403 BCE—今日，18 朝代 200+ 疆域快照 |
| 2 | [Leaflet.markercluster](#leaflet-markercluster) | 库/插件 | ⭐4174 | Leaflet 生态最主流的标记聚合插件，海量点位上图必备 |
| 3 | [NYPL Map Vectorizer](#nypl-map-vectorizer) | 库/插件 | ⭐661 | 历史地图自动矢量化：从扫描图提取建筑多边形与图例符号 |
| 4 | [MapStage](#mapstage) | 平台 | ⭐547 | 基于 MapLibre 的历史叙事地图舞台，羊皮纸质感、路线与地名，可逐帧截取做历史… |
| 5 | [Arches](#arches) | 平台 | ⭐296 | Getty 发起的文化遗产清单与地理数据管理平台，业界事实标准；支持 CIDOC C… |
| 6 | [rnaturalearth](#rnaturalearth) | 库/插件 | ⭐269 | 世界地图数据获取和可视化 |
| 7 | [leafletCN](#leafletcn) | 库/插件 | ⭐200 | R 语言 Leaflet 中文扩展，可直接出中国地图 |
| 8 | [Catmandu](#catmandu) | 库/插件 | ⭐199 | 档案数据处理的专业工具，支持 EAD 格式 |
| 9 | [PAX_SAPIENTICA](#pax_sapientica) | 平台 | ⭐199 | ABM+GIS 古代文明模拟 |
| 10 | [Allmaps](#allmaps) | 应用 | ⭐153 | 面向 IIIF 影像的历史地图整理、地理配准与叠加浏览工具链；NYPL Warper… |
| 11 | [awesome-historical-maps](#awesome-historical-maps) | 平台 | ⭐124 | 最全面的历史地图资源导航 |
| 12 | [ATON](#aton) | 平台 | ⭐110 | 面向文化遗产的 Web3D/WebXR 交互框架，可协作、可部署到树莓派 |
| 13 | [OpenAtlas](#openatlas) | 平台 | ⭐105 | 复杂考古、历史与人物志数据的 Web 数据库系统，THANADOS 即其展示前端 |
| 14 | [AncientMetagenomeDir](#ancientmetagenomedir) | 数据集 | ⭐88 | 古 DNA 样本与测序数据的标准化目录，考古研究的数据基础设施 |
| 15 | [Heurist](#heurist) | 平台 | ⭐74 | 考古、历史与人文研究用的数据库管理系统，2005 年发布并维护至今（v6 为当前主线… |
<!-- AUTO:TOPLIST:END -->

---

<!-- AUTO:PROJECTS:START -->
## 🇨🇳 中国本土项目

> 中国历史、古建筑、水利与城市史

### 古代文明与历史

#### Ancient China Map ⭐8
- **GitHub**: https://github.com/stardustman/ancient-china-map
- **技术**: HTML
- **特点**: 各朝代疆域变化展示
- **体积**: 1775 MB（仅索引，未落盘）
- **运行**: 直接打开 `index.html`
- **克隆**: `git clone --depth 1 https://github.com/stardustman/ancient-china-map.git`

#### Ancient China Literature Map
- **GitHub**: https://github.com/zhaolianzhou/ancient_China_literature_map
- **技术**: Python
- **特点**: 诗人、作家活动轨迹可视化
- **体积**: 1 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/zhaolianzhou/ancient_China_literature_map.git`

#### China Ancient Map
- **GitHub**: https://github.com/digilibspace/china-ancient-map
- **技术**: HTML
- **许可证**: MIT
- **特点**: 响应式网页设计
- **体积**: 27 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/digilibspace/china-ancient-map.git`

#### China History Map ✅本地
- **GitHub**: https://github.com/ChanceChen12/china-history-map
- **技术**: JavaScript + Leaflet + CartoDB 底图
- **特点**: 覆盖秦—2024，按朝代切换行政区划，同一坐标在不同时代显示不同归属；数据源自哈佛 CHGIS V6
- **体积**: 3 MB
- **落盘位置**: `03-中国本土项目/china-history-map/`
- **运行**: 直接打开 `index.html`
- **备注**: 中国历史疆域交互图

#### Paleolithic Ruins Map
- **GitHub**: https://github.com/beka2nt/paleolithic-ruins-map
- **技术**: GeoDjango + Leaflet.js
- **语言**: Python
- **特点**: 中国旧石器时代遗址可视化
- **克隆**: `git clone --depth 1 https://github.com/beka2nt/paleolithic-ruins-map.git`

### 城市历史

#### ChinaVis (北京人文地标) ⭐2
- **GitHub**: https://github.com/codeofwhite/ChinaVis
- **官网**: https://codeofwhite.github.io/ChinaVis/
- **技术**: Vue, D3.js, ECharts
- **特点**: ChinaVis 2025 「怀古论今」人文可视化创意赛参赛作品：北京人文地标可视化项目，探索北京八大地标的历史、影响与传奇故事。
  - 北京八大人文地标历史可视化
  - D3.js 交互式图表
  - ECharts 数据可视化
- **体积**: 86 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/codeofwhite/ChinaVis.git`

#### Beijing Subway Map ✅本地
- **技术**: Leaflet.js
- **特点**: 北京地铁线路历史变迁
- **落盘位置**: `04-地区考古项目/Beijing-Subway-Map`
- **克隆**: `git clone --depth 1 https://github.com/beijing-subway-map.git`

### 古建筑与文化遗产

#### FangGuWiki (访古维基) ⭐1
- **GitHub**: https://github.com/yaqiz/fangguwiki
- **技术**: Kotlin
- **特点**: 低成本、地图优先的中国古建筑维基
  - 中国古建筑地图维基平台
  - 支持匿名贡献
  - 审核机制
  - 地理空间搜索
- **体积**: 5 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/yaqiz/fangguwiki.git`

### 水利工程

#### 京杭大运河 ⭐1
- **GitHub**: https://github.com/kirklin/beijing-hangzhou-canal-history-modernity
- **官网**: https://beijing-hangzhou-canal-history-modernity.vercel.app
- **技术**: Vue.js
- **许可证**: MIT
- **特点**: 京杭大运河历史与现代对比展示
- **体积**: 17 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/kirklin/beijing-hangzhou-canal-history-modernity.git`

#### The Grand Canal (中国大运河) ✅本地
- **技术**: Leaflet.js
- **特点**: 大运河沿线城市和文化遗产
- **落盘位置**: `04-地区考古项目/The-Grand-Canal-main`
- **克隆**: `git clone --depth 1 https://github.com/The-Grand-Canal.git`

### 考古遗址

#### TombMap (中国古墓地图) ✅本地
- **技术**: Leaflet.js
- **特点**: 中国历代帝王陵墓地理分布
- **落盘位置**: `04-地区考古项目/TombMap`
- **克隆**: `git clone --depth 1 https://github.com/TombMap.git`

#### 江山时序 jiangshan-map ⭐9797
- **GitHub**: https://github.com/DeanChensj/jiangshan-map
- **官网**: https://deanchen.me/jiangshan-map/
- **技术**: JavaScript, Leaflet, GeoJSON 时序数据
- **许可证**: GPL-3.0
- **特点**: 中国历史交互地图时间轴，403 BCE—今日，18 朝代 200+ 疆域快照
  - 中国历史交互地图时间轴，覆盖 403 BCE 至当代
  - 18 个朝代、200+ 幅疆域快照
  - 古今地名沿革对照（同一地点在不同朝代的名称与归属）
  - 古典诗词地理路线可视化
  - `topic:historical-map` 星标排名第一，1,210 fork
- **体积**: 222 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/DeanChensj/jiangshan-map.git`
- **备注**: 2026-12 补录

#### ChinaAdminDivisonSHP
- **GitHub**: https://github.com/GaryBikini/ChinaAdminDivisonSHP
- **技术**: GIS, ESRI Shapefile
- **特点**: 中国四级行政区划边界矢量数据（省/市/县/乡），古今地图对照的现当代底图
  - 四级行政区划 SHP
  - 用于历史地图的行政边界底图
- **克隆**: `git clone --depth 1 https://github.com/GaryBikini/ChinaAdminDivisonSHP.git`
- **备注**: 数据是软件之外的第二类资产；379 MB，仅索引

#### CHGIS 中国历史地理信息系统
- **官网**: https://chgis.fas.harvard.edu/
- **技术**: 历史 GIS, 时序行政区划数据
- **特点**: 哈佛费正清中心与复旦史地所共建，公元前 221—1911 年时序府县政区数据；jiangshan-map / CBDB / WHG 的共同数据源
  - 覆盖秦至清的连续政区时序
  - 支持按年份查询府县治所与边界
  - 多个历史地图项目的基础数据
- **备注**: 机构数据服务，非代码仓库；实测 200

#### 禹贡 · 中国历史地理信息平台
- **官网**: https://yugong.fudan.edu.cn/
- **技术**: 历史 GIS, 专题地图
- **特点**: 复旦大学历史地理研究所官方平台，提供中国历史地理专题数据与在线地图浏览
  - 复旦史地所权威专题数据
  - 在线地图浏览与检索
- **备注**: 实测 200

#### 丝绸之路地理信息系统
- **官网**: https://silkroad.fudan.edu.cn/
- **技术**: 历史 GIS, 时空数据
- **特点**: 复旦大学丝绸之路沿线时空数据平台，路线、节点与历史地理信息的可视化系统
  - 丝路路线与节点时空数据
  - 沿线历史地理专题图层
- **备注**: 实测 200

---

## 🏛️ 历史地图数字化

> 配准、矢量化、众包校对

### NYPL 数字化 Workflow

#### NYPL Map Vectorizer ⭐661
- **GitHub**: https://github.com/nypl-spacetime/map-vectorizer
- **技术**: Python, OpenCV, PIL, R
- **语言**: Python
- **许可证**: MIT
- **特点**: 历史地图自动矢量化：从扫描图提取建筑多边形与图例符号
  - 自动提取建筑物多边形
  - 识别颜色和点状符号
  - 获得 MapInteract '13 最佳论文奖
- **体积**: 6 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/nypl-spacetime/map-vectorizer.git`

#### Allmaps ⭐153
- **GitHub**: https://github.com/allmaps/allmaps
- **官网**: https://allmaps.org/
- **技术**: TypeScript, IIIF, WebGL
- **语言**: TypeScript
- **特点**: 面向 IIIF 影像的历史地图整理、地理配准与叠加浏览工具链；NYPL Warper 的现代替代路线，可与 OpenLayers / Leaflet 直接集成
- **体积**: 36 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/allmaps/allmaps.git`
- **备注**: 2026-12 新增

#### NYPL Building Inspector ⭐63
- **GitHub**: https://github.com/nypl-spacetime/building-inspector
- **官网**: http://buildinginspector.nypl.org
- **技术**: Ruby on Rails, RGeo, PostGIS
- **语言**: Ruby
- **许可证**: Apache-2.0
- **特点**: 众包校对历史地图矢量化结果的志愿者平台
  - 志愿者验证地图矢量化结果
  - 众包历史建筑数据校对
- **体积**: 61 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/nypl-spacetime/building-inspector.git`

#### NYPL Map Warper ⭐45
- **GitHub**: https://github.com/nypl-spacetime/nypl-warper
- **官网**: http://maps.nypl.org/
- **技术**: Ruby on Rails, PostGIS, GDAL
- **语言**: Ruby
- **许可证**: MIT
- **特点**: NYPL 版地图地理配准工具，众包校正历史地图的坐标
  - 历史地图 crowdsourced 地理配准
  - 支持导出 GeoTIFF, PNG, WMS, Tiles, KML
  - 已归档（2021年4月停止更新）
- **体积**: 22 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/nypl-spacetime/nypl-warper.git`

---

## 📚 学术研究工具

> 引用地图、学术可视化与数据包

#### rnaturalearth ⭐269
- **GitHub**: https://github.com/ropensci/rnaturalearth
- **官网**: https://CRAN.R-project.org/package=rnaturalearth
- **技术**: R, Natural Earth Data
- **语言**: R
- **许可证**: NOASSERTION
- **特点**: 世界地图数据获取和可视化
- **体积**: 130 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/ropensci/rnaturalearth.git`

#### Catmandu ⭐199
- **GitHub**: https://github.com/LibreCat/Catmandu
- **官网**: https://librecat.org
- **技术**: Perl
- **特点**: 档案数据处理的专业工具，支持 EAD 格式
- **体积**: 55 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/LibreCat/Catmandu.git`

#### USAboundaries ⭐69
- **GitHub**: https://github.com/ropensci/USAboundaries
- **官网**: https://ropensci.github.io/USAboundaries/
- **技术**: R
- **语言**: R
- **许可证**: NOASSERTION
- **特点**: 美国历史边界数据
- **体积**: 17 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/ropensci/USAboundaries.git`

#### Geospatial Course Unitn ⭐57
- **GitHub**: https://github.com/napo/geospatial_course_unitn
- **官网**: https://napo.github.io/geospatial_course_unitn/
- **技术**: Python, QGIS, R
- **语言**: Jupyter Notebook
- **许可证**: MIT
- **特点**: 地理空间数据分析和可视化教程
- **体积**: 639 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/napo/geospatial_course_unitn.git`

#### ArXiv Atlas ⭐17
- **GitHub**: https://github.com/Jaluus/ArXivAtlas
- **官网**: https://atlas.uslu.tech
- **技术**: BERT, Embeddings, Graphs, LLM
- **语言**: JavaScript
- **许可证**: MIT
- **特点**: 学术论文地理可视化
- **体积**: 2 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/Jaluus/ArXivAtlas.git`

#### The History Atlas ⭐13
- **GitHub**: https://github.com/joshua-stauffer/thehistoryatlas
- **技术**: Python, React
- **语言**: Python
- **许可证**: AGPL-3.0
- **特点**: 学术引用驱动的历史地图
- **体积**: 4 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/joshua-stauffer/thehistoryatlas.git`

#### AncientMetagenomeDir ⭐88
- **GitHub**: https://github.com/SPAAM-community/AncientMetagenomeDir
- **官网**: http://www.spaam-community.org/AncientMetagenomeDir/
- **技术**: 数据目录, FAIR 原则
- **许可证**: CC-BY-4.0
- **特点**: 古 DNA 样本与测序数据的标准化目录，考古研究的数据基础设施
  - 跨机构古 DNA 样本索引
  - 遵循 FAIR 数据原则
- **体积**: 185 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/SPAAM-community/AncientMetagenomeDir.git`
- **备注**: 185 MB，仅索引

#### ctv-archaeology
- **GitHub**: https://github.com/benmarwick/ctv-archaeology
- **技术**: R, CRAN Task View
- **语言**: R
- **特点**: CRAN 考古学任务视图：R 生态考古方法的权威包索引
  - 按分析方法分类的 R 包清单
  - 考古统计与建模的工具选型指南
- **克隆**: `git clone --depth 1 https://github.com/benmarwick/ctv-archaeology.git`
- **备注**: 1 MB，可直接克隆

#### World Historical Gazetteer
- **官网**: https://whgazetteer.org/
- **技术**: 历史地名库, 关联数据
- **特点**: 全球历史地名关联数据库，把不同来源的地名记录对齐到统一时空框架
  - 跨数据集的历史地名对齐
  - 面向数字人文的关联数据服务
- **备注**: 探测返回 403（反爬），站点正常

---

## 🏺 考古数据平台

> 遗产清单与考古数据库系统

#### PAX_SAPIENTICA ⭐199
- **GitHub**: https://github.com/AsPJT/PAX_SAPIENTICA
- **官网**: https://aspjt.github.io/PAX_SAPIENTICA/
- **技术**: C++, SFML
- **语言**: C++
- **许可证**: CC0-1.0
- **特点**: ABM+GIS 古代文明模拟
- **体积**: 494 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/AsPJT/PAX_SAPIENTICA.git`

#### awesome-historical-maps ⭐124
- **GitHub**: https://github.com/stark1tty/awesome-historical-maps
- **官网**: https://historicmaps.world/
- **技术**: HTML
- **许可证**: CC-BY-SA-4.0
- **特点**: 最全面的历史地图资源导航
- **体积**: 1 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/stark1tty/awesome-historical-maps.git`

#### ATON ⭐110
- **GitHub**: https://github.com/phoenixbf/aton
- **技术**: Node.js, Three.js, WebXR
- **许可证**: GPL-3.0
- **特点**: 面向文化遗产的 Web3D/WebXR 交互框架，可协作、可部署到树莓派
- **体积**: 456 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/phoenixbf/aton.git`
- **备注**: 2026-12 新增

#### OpenAtlas ⭐105
- **GitHub**: https://github.com/craws/OpenAtlas
- **官网**: https://openatlas.eu/
- **技术**: Python, Flask, PostgreSQL/PostGIS, CIDOC CRM
- **许可证**: GPL-2.0
- **特点**: 复杂考古、历史与人物志数据的 Web 数据库系统，THANADOS 即其展示前端
- **体积**: 77 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/craws/OpenAtlas.git`
- **备注**: 2026-12 新增

#### Heurist ⭐74
- **GitHub**: https://github.com/HeuristNetwork/heurist
- **官网**: http://HeuristNetwork.org
- **技术**: PHP, MySQL, 可自定义记录结构
- **许可证**: GPL-3.0
- **特点**: 考古、历史与人文研究用的数据库管理系统，2005 年发布并维护至今（v6 为当前主线），可按研究需求自定义数据模型并直接生成地图与时间轴视图
- **体积**: 288 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/HeuristNetwork/heurist.git`
- **备注**: 2026-12 补录

#### Dédalo ⭐51
- **GitHub**: https://github.com/dedalia-org/dedalo
- **官网**: https://dedalo.dev
- **技术**: TypeScript, Node.js, 本体/图数据库
- **许可证**: AGPL-3.0
- **特点**: 文化遗产与口述史管理系统，带词表、本体与开放 API
- **体积**: 1846 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/dedalia-org/dedalo.git`
- **备注**: 2026-12 新增

#### THANADOS ⭐18
- **GitHub**: https://github.com/thanados-network/thanados
- **官网**: https://thanados.net
- **技术**: Leaflet.js, OpenAtlas
- **语言**: JavaScript
- **许可证**: MIT
- **特点**: 专业考古数据可视化平台
- **体积**: 156 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/thanados-network/thanados.git`

#### Radiocarbon Dating UK ⭐1
- **GitHub**: https://github.com/bstrock/radiocarbon_dating_uk_leaflet
- **官网**: https://bstrock.github.io/radiocarbon_dating_uk_leaflet
- **技术**: Leaflet.js
- **语言**: JavaScript
- **许可证**: MIT
- **特点**: 1万年考古样本时间轴
- **体积**: 45 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/bstrock/radiocarbon_dating_uk_leaflet.git`

#### Arches ⭐296
- **GitHub**: https://github.com/archesproject/arches
- **官网**: https://www.archesproject.org/
- **技术**: Python, Django, PostGIS, Elasticsearch
- **许可证**: AGPL-3.0
- **特点**: Getty 发起的文化遗产清单与地理数据管理平台，业界事实标准；支持 CIDOC CRM 与自定义图谱建模
- **体积**: 234 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/archesproject/arches.git`
- **备注**: 2026-12 新增；Getty 文化遗产清单平台

#### ARIADNE 欧洲考古研究基础设施
- **官网**: https://www.ariadne-infrastructure.eu/
- **技术**: 研究基础设施, 数据仓储
- **特点**: 欧洲考古研究基础设施，整合跨国考古数据与数字资源的服务体系
  - 跨国考古数据仓储与检索
  - 面向研究者的开放数据服务
- **备注**: 探测返回 406（反爬），站点正常

---

## 🤖 AI 考古工具

> 计算机视觉与遗址预测

#### Archaeological Frontend
- **GitHub**: https://github.com/Sachin2501/Archaeological-frontend
- **官网**: https://archaeological-frontend.vercel.app
- **技术**: Leaflet.js, Bootstrap, JavaScript
- **特点**: AI驱动的考古遗址制图平台
- **克隆**: `git clone --depth 1 https://github.com/Sachin2501/Archaeological-frontend.git`

#### Artifact Depot App
- **GitHub**: https://github.com/ozgeuygun/ArtifactDepotApp
- **技术**: Angular, .NET 8, Leaflet.js
- **语言**: TypeScript
- **特点**: 完整的文物管理 Web 应用
- **体积**: 3 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/ozgeuygun/ArtifactDepotApp.git`

#### Turkey-Syria GeoAI
- **GitHub**: https://github.com/mhmad1987/Turkey-Syria-GeoAI
- **技术**: Leaflet.js
- **特点**: AI预测考古热点
- **克隆**: `git clone --depth 1 https://github.com/mhmad1987/Turkey-Syria-GeoAI.git`

---

## 🌍 其他地区项目

> 中国以外的区域历史地图

#### Pujo Atlas Kolkata ⭐47
- **GitHub**: https://github.com/Pujo-Atlas-Kolkata/PujoAtlasKol-Web
- **官网**: https://atlas.ourkolkata.in
- **技术**: Next.js, T3 Stack, tRPC
- **语言**: TypeScript
- **许可证**: GPL-3.0
- **特点**: 印度加尔各答节日地图
- **体积**: 10 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/Pujo-Atlas-Kolkata/PujoAtlasKol-Web.git`

#### Memory Map Toolkit ⭐30 ✅本地
- **GitHub**: https://github.com/memorymapper/memorymap-toolkit
- **官网**: https://memorymapper.github.io/
- **技术**: Python, Django, PostGIS, Mapbox GL JS
- **许可证**: GPL-3.0
- **特点**: UCL 高级空间分析中心出品，为历史与遗产主题快速搭建交互地图
- **体积**: 2 MB
- **落盘位置**: `04-地区考古项目/memorymap-toolkit/`
- **克隆**: `git clone --depth 1 https://github.com/memorymapper/memorymap-toolkit.git`
- **备注**: 2026-12 新增

#### Rekrei ⭐27
- **GitHub**: https://github.com/rekrei/rekrei
- **官网**: https://rekrei.org
- **技术**: JavaScript, 摄影测量, WebGL
- **许可证**: NOASSERTION
- **特点**: 众包数字重建已消失的文化遗产，前后对比浏览
- **体积**: 60 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/rekrei/rekrei.git`
- **备注**: 2026-12 新增

#### Geoglypha ⭐1
- **GitHub**: https://github.com/Roylaffman/Geoglypha
- **技术**: Leaflet.js, GeoJSON
- **特点**: 考古地图练习项目
- **体积**: 272 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/Roylaffman/Geoglypha.git`

#### Beacon Island Webmap
- **GitHub**: https://github.com/patrick-morrison/beacon_webmap
- **官网**: https://patrick-morrison.github.io/beacon_webmap/beacon.html
- **技术**: Leaflet.js
- **特点**: 澳大利亚 Beacon Island 考古遗址
- **体积**: 30 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/patrick-morrison/beacon_webmap.git`

#### Global Threat Map ✅本地
- **技术**: JavaScript, 地图 API
- **特点**: 实时全球安全事件与地缘政治 OSINT 事件地图
  - 安防/地缘事件实时打点
  - OSINT 态势面板
- **落盘位置**: `02-考古数据平台/GlobalThreatMap`
- **备注**: 主题与本库偏考古的定位有偏差，待确认是否保留

#### Submerged Landscapes World Map
- **GitHub**: https://github.com/patrick-morrison/submerged_landscapes_world_map
- **技术**: Leaflet.js
- **特点**: 被淹没陆地地图
- **体积**: 29 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/patrick-morrison/submerged_landscapes_world_map.git`

#### TAESP Maps
- **备注**: 已移除

#### Tamil History Dashboard
- **GitHub**: https://github.com/dhanushc13/tamil-history-dashboard
- **技术**: Leaflet.js, Chart.js
- **语言**: HTML
- **许可证**: MIT
- **特点**: 2600年泰米尔文明地图
- **克隆**: `git clone --depth 1 https://github.com/dhanushc13/tamil-history-dashboard.git`

#### VietnamMapArchive v3 ⭐2 ✅本地
- **GitHub**: https://github.com/VietnamMapArchive/v3-beta
- **技术**: OpenLayers, Allmaps, Tailwind CSS
- **特点**: 越南历史地图叠加（叠加/并排/放大镜三种模式）、点线面标注、可导出 GeoJSON 与故事线，纯静态免构建
- **落盘位置**: `04-地区考古项目/VietnamMapArchive-v3-beta/`
- **运行**: 直接打开 `index.html`
- **备注**: 2026-12 新增

#### ORBIS 斯坦福罗马世界
- **官网**: https://orbis.stanford.edu/
- **技术**: 网络分析, 旅行成本模型
- **特点**: 斯坦福罗马帝国路网与旅行成本模型，历史交通网络建模的经典范例
  - 罗马世界路网与节点网络
  - 计算任意两地间的旅行时间与成本
  - 可导出路径与成本矩阵
- **备注**: 历史交通建模的方法学参照；实测 200

#### Pleiades 古代世界地名库
- **官网**: https://pleiades.stoa.org/
- **技术**: 地名库, 协同编辑
- **特点**: 古希腊罗马世界的权威地名与遗址地理数据库，众包维护并开放下载
  - 古典时代遗址与地名的经纬度
  - 支持开放 API 与批量导出
- **备注**: 实测 200

---

## 🛰️ 卫星影像与环境

> 影像底图与环境变化

#### Esri Imagery Explorer Apps ⭐61
- **GitHub**: https://github.com/Esri/imagery-explorer-apps
- **官网**: https://livingatlas.arcgis.com/sentinel2explorer/
- **技术**: ArcGIS JS SDK, Landsat, Sentinel
- **语言**: TypeScript
- **许可证**: Apache-2.0
- **特点**: 卫星影像历史对比分析
- **体积**: 23 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/Esri/imagery-explorer-apps.git`

#### GFW MapBuilder ⭐36
- **GitHub**: https://github.com/wri/gfw-mapbuilder
- **官网**: https://my.gfw-mapbuilder.org/v1.latest/
- **技术**: Esri JS, ArcGIS
- **语言**: TypeScript
- **许可证**: MIT
- **特点**: 森林覆盖历史变化地图
- **体积**: 63 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/wri/gfw-mapbuilder.git`

---

## 🌐 在线平台与机构收藏

> 可直接访问的网站与馆藏

### 专业工具

#### MapStage ⭐547
- **GitHub**: https://github.com/hopechen067/MapStage
- **官网**: https://hopechen067.github.io/MapStage/
- **技术**: MapLibre GL, JavaScript, Agent Skill
- **许可证**: MIT
- **特点**: 基于 MapLibre 的历史叙事地图舞台，羊皮纸质感、路线与地名，可逐帧截取做历史视频
  - 为历史题材视频准备的叙事地图舞台
  - 羊皮纸/古籍质感底图、路线动画、地名标注
  - 提供 `seek(t)` 逐帧定位与截帧能力，可直接拍摄运镜
  - `topic:historical-map` 星标排名第二
- **体积**: 46 MB（仅索引，未落盘）
- **克隆**: `git clone --depth 1 https://github.com/hopechen067/MapStage.git`
- **备注**: 2026-12 补录

#### Leaflet.markercluster ⭐4174 ✅本地
- **GitHub**: https://github.com/Leaflet/Leaflet.markercluster
- **官网**: https://leaflet.github.io/Leaflet.markercluster/example/
- **技术**: JavaScript, Leaflet 插件
- **语言**: JavaScript
- **许可证**: MIT
- **特点**: Leaflet 生态最主流的标记聚合插件，海量点位上图必备
  - 按缩放级别聚合点位
  - 支持自定义聚合图标与蜘蛛网展开
- **体积**: 6 MB
- **落盘位置**: `07-在线平台参考/Leaflet.markercluster`
- **备注**: 此前只有目录、没有索引条目

#### British Library
- **官网**: https://www.bl.uk/subjects/maps
- **特点**: 英国国家收藏

#### ChronoScope World
- **官网**: https://mprove.de/chronoscope/world.html
- **特点**: 4200+历史地图时间机器

#### David Rumsey Collection
- **官网**: https://www.davidrumsey.com/
- **特点**: 150,000+ 历史地图

#### Geocoding-China-Pro ✅本地
- **技术**: JavaScript, OSM Nominatim
- **特点**: 批量地理编码转换与 OSM 面域/POI 查询工作站
  - 批量地址转坐标
  - OSM 面域与点位查询
- **落盘位置**: `07-在线平台参考/Geocoding-China-Pro`
- **备注**: 此前只有目录、没有索引条目

#### Georeferencer
- **官网**: https://www.georeferencer.com/
- **特点**: 在线地图地理配准

#### Library of Congress
- **官网**: https://www.loc.gov/maps/collections/
- **特点**: 550万+ 地图

#### Map Warper
- **官网**: https://mapwarper.net/
- **特点**: 地图配准工具

#### NYPL Map Division
- **官网**: https://www.nypl.org/collections/nypl-recommendations/guides/map-division
- **特点**: 纽约公共图书馆

#### National Library of Scotland
- **官网**: https://maps.nls.uk/
- **特点**: 苏格兰地图收藏

#### Old Maps Online
- **官网**: https://www.oldmapsonline.org/
- **特点**: 历史地图搜索引擎

#### Open Historical Map
- **官网**: https://www.openhistoricalmap.org/
- **特点**: 协作式世界历史地图

#### Pelagios Recogito
- **官网**: https://recogito.pelagios.org/
- **特点**: 历史文本地理标注

#### World Historical Atlas
- **官网**: http://x768.com/w/twha.en
- **特点**: 国家变迁世界地图

#### leaflet-tileLayer-baidugaode ✅本地
- **技术**: JavaScript, Leaflet 插件
- **特点**: 让 Leaflet 直接加载百度、高德、谷歌、天地图等国内底图
  - 国内底图瓦片接入
  - 含在线 Demo
- **落盘位置**: `07-在线平台参考/leaflet-tileLayer-baidugaode`
- **备注**: 做中国区底图的刚需插件

#### leaflet.chinaProvider ✅本地
- **技术**: JavaScript, Leaflet 插件
- **特点**: Leaflet 中国底图 provider 工具包
  - 以 provider 方式切换国内瓦片源
- **落盘位置**: `07-在线平台参考/leaflet.chinaProvider`
- **备注**: 与 baidugaode 插件功能重叠，可择一保留

#### leafletCN ⭐200 ✅本地
- **GitHub**: https://github.com/lchiffon/leafletCN
- **技术**: R, htmlwidgets
- **语言**: R
- **特点**: R 语言 Leaflet 中文扩展，可直接出中国地图
  - R 中调用 Leaflet
  - 内置中国行政区划与中文标注
- **体积**: 4 MB
- **落盘位置**: `07-在线平台参考/leafletCN`
- **备注**: R 生态里少见的中国地图封装

#### Europeana 欧洲数字文化遗产
- **官网**: https://www.europeana.eu/
- **技术**: 数字馆藏聚合, 元数据
- **特点**: 欧洲数字文化遗产聚合平台，提供数千万件馆藏的开放元数据与图像
  - 跨机构文化遗产元数据聚合
  - 开放 API 与 IIIF 图像
- **备注**: 探测返回 403（反爬），站点正常

---
<!-- AUTO:PROJECTS:END -->

---

## 📊 技术栈速查

### 前端技术
```javascript
// Leaflet.js
var map = L.map('map').setView([51.505, -0.09], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

// OpenLayers
import Map from 'ol/Map';
const map = new Map({ target: 'map' });

// Mapbox
mapboxgl.accessToken = 'YOUR_TOKEN';
const map = new mapboxgl.Map({ container: 'map' });
```

### Python 地理空间
```python
# GeoPandas
import geopandas as gpd
gdf = gpd.read_file('data.shp')
gdf.plot()

# Folium
import folium
m = folium.Map(location=[45.5236, -122.6750])
m.save('map.html')
```

### R 语言
```r
# rnaturalearth
library(rnaturalearth)
plot(ne_countries())

# USAboundaries
library(USAboundaries)
plot(us_states())
```

---

## 📈 项目统计

<!-- AUTO:TECH:START -->
| 主语言/技术 | 项目数 | 占比 |
|------|--------|------|
| JavaScript | 7 | 15% |
| Python | 7 | 15% |
| TypeScript | 6 | 13% |
| Leaflet.js | 5 | 11% |
| HTML | 4 | 9% |
| R | 4 | 9% |
| Ruby | 2 | 4% |
| Vue | 1 | 2% |
| Kotlin | 1 | 2% |
| Vue.js | 1 | 2% |
| Perl | 1 | 2% |
| Jupyter Notebook | 1 | 2% |
| C++ | 1 | 2% |
| Node.js | 1 | 2% |
| PHP | 1 | 2% |
| OpenLayers | 1 | 2% |
| MapLibre GL | 1 | 2% |
| GIS | 1 | 2% |
| 数据目录 | 1 | 2% |
<!-- AUTO:TECH:END -->

### 按地区分类

<!-- AUTO:REGION:START -->
| 地区 | 条目数 | 占比 | 本地落盘 | 代表项目 |
|------|--------|------|----------|----------|
| 全球 | 22 | 29% | 2 | Leaflet.markercluster |
| 中国 | 21 | 28% | 8 | 江山时序 jiangshan-map |
| 欧洲 | 14 | 19% | 0 | Catmandu |
| 美国 | 9 | 12% | 0 | NYPL Map Vectorizer |
| 英国 | 4 | 5% | 1 | Memory Map Toolkit |
| 南亚 | 2 | 3% | 0 | Pujo Atlas Kolkata |
| 中东 | 1 | 1% | 0 | Turkey-Syria GeoAI |
| 大洋洲 | 1 | 1% | 0 | Beacon Island Webmap |
| 东南亚 | 1 | 1% | 1 | VietnamMapArchive v3 |
<!-- AUTO:REGION:END -->

---

## 🔗 相关资源

### 学习资源
- [QGIS 官方文档](https://docs.qgis.org/)
- [Leaflet 教程](https://leafletjs.com/examples.html)
- [GeoPandas 文档](https://geopandas.org/)
- [R 空间数据分析](https://rspatial.org/)

### 数据集
- [Natural Earth](https://www.naturalearthdata.com/)
- [OpenStreetMap](https://www.openstreetmap.org/)
- [Pleiades Project](https://pleiades.stoa.org/)
- [World Historical Gazetteer](https://whgazetteer.org/)

---

## 📝 更新日志

- **2026-12-01（第二次）** - 补录 jiangshan-map(9796★)、MapStage(547★)、Heurist(74★)；方法改为 GitHub 搜索 API 按 topic + stars 检索
- **2026-12-01** - 全量复核上游活跃度，移除 4 类失效条目（死链、归档、deprecated），新增 9 个活跃项目（Arches / OpenAtlas / Allmaps / ATON / Dédalo / memorymap-toolkit / Rekrei / china-history-map / VietnamMapArchive）
- **2026-12-01** - 目录重排：`04-中国本土项目` 改为 `03-中国本土项目`，修复重复编号
- **2026-04-04** - 初始版本，收录 37+ 个项目
- **2026-04-04** - 添加详细运行指南和技术栈速查

---

*最后更新：2026-12-01*  
*维护者：Lin Qiyu*
