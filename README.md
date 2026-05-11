# 小小火柴人军团

这是一个适合二年级小朋友的静态网页游戏原型：

- 答数学、英语、语文题，获得金币
- 用金币升级火柴人、购买伙伴
- 在单路线战场里自动作战，守住营地

## 项目结构

这是一个纯静态站点，不需要 Node.js，不需要打包构建。

根目录里的关键文件：

- `index.html`
- `styles.css`
- `script.js`
- `_redirects`

Cloudflare Pages 直接把这个根目录当作站点内容即可。

## 本地预览

直接双击 `index.html` 就能打开。

如果要用本地服务器预览：

```bash
python3 -m http.server 8000
```

然后访问：

```txt
http://127.0.0.1:8000/
```

## 部署到 Cloudflare Pages

这个项目最适合部署到 **Cloudflare Pages**。

### 方案 1：Direct Upload

适合先快速上线试玩。

1. 登录 Cloudflare
2. 进入 `Workers & Pages`
3. 选择 `Create application`
4. 选择 `Pages`
5. 选择 `Direct Upload` 或 `Upload assets`
6. 上传当前项目根目录里的文件
7. 等待部署完成

上传时要确保 `index.html` 在上传内容的最外层。

### 方案 2：连接 GitHub 自动部署

适合后面持续更新版本。

1. 先把当前目录上传到 GitHub
2. 在 Cloudflare 里进入 `Workers & Pages`
3. 选择 `Create application`
4. 选择 `Pages`
5. 选择 `Import an existing Git repository`
6. 连接你的 GitHub 仓库
7. 构建参数填写：

```txt
Framework preset: None
Production branch: main
Build command: exit 0
Build output directory: .
```

8. 保存并部署

说明：

- 这个项目没有构建产物目录，所以输出目录就是当前根目录 `.`。
- `Build command` 用 `exit 0` 更稳，适合没有构建步骤的静态项目。

## 部署前检查

上传或连接 GitHub 之前，确认这几个文件都在根目录：

```txt
index.html
styles.css
script.js
_redirects
README.md
```

其中真正部署必须的是前四个，`README.md` 只是说明文档。

## 后续适合继续加的内容

- 增加更多题库，并按年级细分难度
- 加入角色皮肤、章节地图、Boss 关卡
- 接入 Cloudflare D1 或 KV 保存云端进度
- 给家长做一个简单成绩面板
