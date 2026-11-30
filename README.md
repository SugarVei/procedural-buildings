# Procedural Buildings · 程序化三维建筑配置器

一个纯前端的 3D 程序化建筑在线配置器，将 Blender Geometry Nodes 几何节点与材质节点管线移植至 Three.js，可在浏览器中实时生成与交互。

- **在线体验**：https://sugarvei.github.io/procedural-buildings/
- **作品集收录**：https://works.sugarv.mom/

---

## 核心特性

1. **三种建筑体系实时切换**
   - **French（巴黎奥斯曼风格）**：`baysX` / `baysY` / 建筑层数、老虎窗、阳台样式、立面装饰纹样以及虚拟房间与窗帘。
   - **New York（纽约战前转角大楼）**：在浏览器端直接求值约 3,500 个 Blender 几何节点与 28 套材质节点树（`src/nyc/gn.ts`、`src/nyc/shadergraph.ts`）。
   - **Chinese（中式商住公寓）**：在浏览器端直接求值约 3,100 个几何节点与 42 套材质，支持底层商铺、封闭阳台、空调外机、晾晒衣物及中文楼顶招牌。
2. **联动程序化城市背景（`src/city/`）**：白色体块城市肌理随建筑类型与尺度自动扩张，且阻挡视线的白模楼会自动下沉避让。
3. **电影级光照、天气与后期**：9 种氛围光照预设、实时飘雪与积雪壳层、实时雨丝与地面/墙面淋湿涟漪、GTAO 环境光遮蔽、景深（DoF）与 6 组运镜机位。

---

## 本地运行与构建

```bash
npm install
npm run dev
```

生产构建与几何一致性校验：

```bash
npm run build
npm run verify
```

---

## 作为方案 A（`iframe`）嵌入外部网站

部署后可通过标准 `iframe` 直接集成，推荐附加 `?embed=1` 参数（嵌入式加载时会自动折叠右上角控制面板与右下角信息卡，避免遮挡画面；用户仍可手动展开）：

```html
<iframe
  src="https://sugarvei.github.io/procedural-buildings/?embed=1"
  title="Procedural Buildings"
  loading="lazy"
  style="width: 100%; height: 100%; border: 0;"
></iframe>
```

支持通过 `postMessage` 控制内部状态：

```js
// 加载完成通知
window.addEventListener("message", (e) => {
  if (e.data?.type === "procedural-buildings:ready") {
    iframe.contentWindow.postMessage({ type: "pb:setBuilding", value: "New York" }, "*");
    iframe.contentWindow.postMessage({ type: "pb:setMood", value: "Golden Hour" }, "*");
    iframe.contentWindow.postMessage({ type: "pb:setGuiOpen", value: false }, "*");
  }
});
```

---

## 开源致谢与许可

本项目复刻并适配自 [achrefelouafi/ProceduralBuildingsThreeJS](https://github.com/achrefelouafi/ProceduralBuildingsThreeJS)（MIT License）。保留原仓库 [LICENSE](./LICENSE) 许可声明，运行时 PBR 纹理源自 ambientCG 与 Poly Haven（CC0）。
