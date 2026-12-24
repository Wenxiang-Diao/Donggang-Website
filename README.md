# 烟台市东港气动机械有限公司 · 中文电脑端官网

Astro 静态网站，使用 TypeScript、组件内 CSS 和本地内容文件。当前为开发预览，图片为示意素材，新闻为空，联系页提供道路地址搜索，留言接收尚未接入。请勿在公开仓库中写入未公开资料或服务密钥。

## 本地运行

使用 Node.js 22.22 和 npm 10 测试。

```sh
npm ci
npm run dev
```

打开终端提示的本机网址。Ctrl+C 停止。提交前运行 `npm run check` 和 `npm run build`。运行 `npm run preview` 可检查 dist 中的静态产物。

## 修改位置

| 需要修改 | 文件 |
| --- | --- |
| 组合页面、调整板块顺序 | src/pages/ 对应页面 |
| 共用框架 | src/layouts/Site.astro |
| 导航、页脚、快捷工具 | src/components/shared/ 和 src/data/navigation.ts |
| 全站样式 | src/styles/theme.css |
| 首页轮播、企业简介 | src/data/home.json |
| 企业介绍与核心优势 | src/components/about/ |
| 单款产品 | src/data/products/ 下的 JSON |
| 分类名称与字段校验 | src/data/catalog.ts |
| 五列间距 | src/components/products/ProductGrid.astro |
| 分类搜索、详情图片 | src/components/products/Catalog.astro 和 Gallery.astro |
| 联系信息 | src/data/contact.json，电话、邮箱、地址等只填确认公开的信息 |
| 新闻 | src/data/news/ 下每篇一个 Markdown 文件 |

### 添加产品

复制一份现有 JSON，设置唯一且长期不变的 id，例如 `pump-02`。order 越小越靠前。category 取自 src/data/categories.json 中的 id 字段。tools 保留原有链接，现用于气动风炮。分类名称、图片地址和顺序在该文件统一维护。默认图是 public/images/categories 中的设备示意图，可在 image 字段换为实拍图地址。将成品图放入 public/images/products/，将 images 改为以下格式。crop 仅用于现有拼版示意图，正式照片请去掉这个字段。

```json
[{"src":"/images/products/pump-02.jpg"}]
```

多图时按顺序追加图片对象。第一张用于列表。首页按设备分类链接至产品中心，没有产品资料的分类显示咨询入口。

### 发布新闻

在 src/data/news/ 新增文件，例如 company-update.md。文件名用小写英文和连字符，发布后保留文件名以保持网址稳定。日期使用引号。

```markdown
---
title: "新闻标题"
date: "2026-01-01"
---

新闻正文
```

### 验收与恢复

- 分类后按名称搜索，点图进入详情，按 Esc 关闭大图，再返回列表确认筛选条件。
- 修改公开电话后检查联系页、页脚及快捷工具。检查新闻列表和全文。
- 通过 Git 提交记录追踪修改。恢复某次已提交的修改可用 `git revert 提交编号`，检查构建后再推送。推送源码与正式部署分开进行。

## 首页企业资料和示意地图

编辑 src/data/home.json 中的 company。years 表示成立年数，area 使用平方米，precision 使用毫米。未确认的数据保留 null，页面显示横线。regions 填写省级地区简称，地图与数量同步更新。

地图组件在 src/components/home/SalesMap.astro。src/data/provinces.json 由 [DataV 省级边界数据](https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json) 投影生成，日本轮廓采用 [Natural Earth 1:50m](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/) 数据，保留北京标记和省界，供本地设计预览。上线前核实地图使用条件及最终底图。

## 产品应用

首页和 /applications/ 共用 src/components/applications/Showcase.astro。两处均采用 B 方案。首页产品中心后方展示设备切换区，独立页使用左侧目录与上下分区。src/data/applications.json 每条记录的 id 对应设备分类。position 指定无品牌设备示意图在 applications.png 拼图中的位置。blades 存放对应叶片的产品 id 列表，preview 仅供本地演示一台设备关联多款叶片。正式构建不使用 preview，发布前核对配套关系并换用正式照片。
