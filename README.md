# 任务三：产业密码——社会经济因素怎样推动茶园发展？

这是一个可以交给 CODEX 继续修改的网页项目文件包，也可以直接上传 GitHub 并部署到 Render。

## 当前功能

- 任务形式：材料证据卡与社会经济因素配对。
- 材料证据卡顺序已调整为：
  1. 完善停车场、公厕、指示牌
  2. 开通交通旅游专线
  3. 政府推进绿色发展和茶旅融合
  4. 生态茶品质提升，消费者认可度高
  5. 游茶园、品茶香、学茶道、尝茶食、住茶宿
- 因素框：政策、旅游文化、基础设施、交通、市场。
- 电脑端支持拖拽；平板/手机端支持“点击卡片 + 点击因素框”。
- 评分规则：答对 1 个得 2 分，共 10 分。
- 提交后显示：得分、等级、简短反馈、正确答案表格。

## 文件结构

```text
.
├── package.json
├── server.js
├── README.md
├── CODEX_PROMPT.md
├── DEPLOY_RENDER_FREE.md
└── public
    ├── index.html
    ├── style.css
    ├── app.js
    └── standalone.html

## 本地预览

### 方法一：直接打开

进入 `public` 文件夹，双击 `index.html` 即可预览。

### 方法二：用 Node 启动

```bash
npm start

然后打开：

```text
http://localhost:3000/

## Render 部署参考

- Build Command：留空或填 `npm install`
- Start Command：`npm start`
- Root Directory：如果上传的是整个项目根目录，就留空
- Node Version：18 或以上

## 正确答案

| 材料证据 | 正确因素 |
|---|---|
| 完善停车场、公厕、指示牌 | 基础设施 |
| 开通交通旅游专线 | 交通 |
| 政府推进绿色发展和茶旅融合 | 政策 |
| 生态茶品质提升，消费者认可度高 | 市场 |
| 游茶园、品茶香、学茶道、尝茶食、住茶宿 | 旅游文化 |
