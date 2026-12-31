# abilly.top 个人博客

一个免费的个人博客：前台是静态网页（打开快），后台在 `abilly.top/admin` 登录就能写文章发布，不用碰代码。
技术：Astro（生成网页）+ Sveltia CMS（后台编辑）+ GitHub（存文章）+ Vercel（免费托管）。总成本：0 元（域名你已经有了）。

---

## 你需要做的（就这几步）

### 第 1 步：把代码放到 GitHub

1. 登录 GitHub，新建一个仓库，名字比如 `abilly-blog`（公开或私有都可以，私有更推荐）。
2. 把这个文件夹里的所有文件上传到仓库（网页上点 "uploading an existing file" 拖进去就行；注意不要上传 `node_modules` 和 `dist` 文件夹）。
3. 打开仓库里的 `public/admin/config.yml`，把这一行改成你的仓库名，保存：
   ```yaml
   repo: YOUR_GITHUB_USERNAME/abilly-blog
   ```
   改成例如 `repo: billysong/abilly-blog`。

> 不想手动上传？把仓库建好后告诉 Muse 仓库地址，并完成 GitHub 仓库授权，Muse 可以帮你推代码。

### 第 2 步：在 Vercel 部署

1. 登录 vercel.com（用 GitHub 账号登录最方便）。
2. 点 **Add New → Project**，选择刚才的 `abilly-blog` 仓库，点 **Import**。
3. 其他什么都不用改，直接点 **Deploy**。等一两分钟，Vercel 会给你一个临时网址，能打开就说明部署成功。
4. 以后你在后台发布文章，Vercel 会自动重新部署，不用管它。

### 第 3 步：绑定域名 abilly.top

1. 在 Vercel 项目里点 **Settings → Domains**，输入 `abilly.top`，点 Add。
2. Vercel 会告诉你要在域名平台改哪条 DNS 记录（一般是一条 A 记录或 CNAME）。去你买域名的平台，按它给的值改。
3. 等几分钟到几小时生效。注意：改完之后，现在 abilly.top 上那个旧静态页面会被新博客替换。

### 第 4 步：登录后台写文章

1. 打开 `abilly.top/admin`，点 **Sign In Using Access Token**（用访问令牌登录）。
2. 令牌这样拿（一次性，以后浏览器会记住）：
   - 登录 GitHub → 右上角头像 → **Settings** → 左边最下面 **Developer settings** → **Personal access tokens → Fine-grained tokens** → **Generate new token**。
   - 名字随便填（比如 `blog-admin`）；过期时间选长一点（比如 1 年，到期再重新生成一个）。
   - **Repository access** 选 **Only select repositories**，勾上你的 `abilly-blog` 仓库。
   - **Permissions → Repository permissions → Contents** 改成 **Read and write**。其他都不用开。
   - 点 Generate，复制那串令牌（只显示一次，存好，别发给任何人）。
3. 回到 `/admin`，把令牌粘贴进去登录。
4. 左边点「文章」→ 新建 → 写标题、正文、选标签 → 点发布。等 Vercel 自动部署一两分钟，刷新博客就能看到。

> 令牌相当于你博客的钥匙：只给这一个仓库的权限，丢了去 GitHub 把它删掉重新生成即可。

---

## 日常使用

- **写文章**：`abilly.top/admin` 登录 → 文章 → 新建 → 发布。就这么简单。
- **插图片**：在正文编辑器里点图片按钮上传，图片会存到仓库的 `public/images` 里。
- **草稿**：写文章时勾上「草稿」，就不会公开；想发布时取消勾选再保存。
- **删示例文章**：后台文章列表里点开那 3 篇示例，删除即可。

## 想改外观/文字时

- **站名、副标题**：改 `src/site.config.ts`（在 GitHub 网页上就能改，改完保存，Vercel 自动更新）。
- **关于页**：改 `src/pages/about.astro` 里的文字。
- **颜色、排版**：`src/styles/global.css`。不懂没关系，把需求告诉 Muse，让它改。

## 本地预览（可选，不懂可跳过）

电脑装了 Node.js 的话，在这个文件夹里运行：

```bash
npm install
npm run dev
```

然后打开 http://localhost:4321 看效果。

## 文件结构速览

```
public/admin/        后台页面和配置（config.yml 里改仓库名）
public/images/       文章图片存这里
src/content/posts/   所有文章（Markdown 文件，后台发布会自动生成）
src/pages/           首页、文章页、标签页、关于页
src/site.config.ts   站名和副标题
```
