# Render 免费部署说明

## 1. 上传 GitHub

把本项目文件夹中的所有文件上传到 GitHub 仓库根目录。

需要看到这样的结构：

```text
package.json
server.js
README.md
CODEX_PROMPT.md
DEPLOY_RENDER_FREE.md
public/index.html
public/style.css
public/app.js
```

不要只上传 `public` 文件夹，也不要把文件夹套太深。

## 2. Render 新建 Web Service

1. 打开 Render。
2. 点击 New +。
3. 选择 Web Service。
4. 连接刚才的 GitHub 仓库。

## 3. Render 设置

| 项目 | 填写内容 |
|---|---|
| Name | 可自己取名，例如 `yanzike-task3` |
| Runtime | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Root Directory | 留空 |

## 4. 打开网页

部署完成后，点击 Render 提供的网址即可访问。

如果打开是空白，优先检查：

- `package.json` 是否在仓库根目录；
- `server.js` 是否在仓库根目录；
- `public/index.html` 是否存在；
- Start Command 是否为 `npm start`；
- Root Directory 是否误填。
