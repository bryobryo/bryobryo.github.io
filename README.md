# bryobryo 博客

主站：https://bryobryo.github.io/
仓库：https://github.com/bryobryo/bryobryo.github.io

当前发布使用 Hexo 8 与标准 Butterfly 5.5.4 主题，源码位于 `hexo/`。本地写作目录是 `F:/blog`；仓库根目录保留此前 Astro 版本的源码作为历史参考。

## 构建与发布

使用 Node 24，在 `hexo/` 中依次运行 `npm ci`、`npm run test:math`、`npm run build`、`npm run audit:images`。

推送 `main` 后，`.github/workflows/pages.yml` 检查公式保护和本地图片引用，再通过 GitHub Actions 部署 GitHub Pages。站点基址为 `https://bryobryo.github.io`，文章路径保留原样。

## 文章与草稿

正式文章位于 `hexo/source/_posts`，图片与附件位于 `hexo/source/images`、`hexo/source/pdf`。`hexo/astro-redirects.json` 及生成脚本保留此前 Astro 文章 URL 和旧分类的跳转入口。

未发布草稿保存在 `F:/blog/source/_drafts`；普通 Hexo 构建不启用 `--draft`。已发布的 SUSCTF2025 和 GeekChallenge2025 整理稿位于 `_posts`，SUSCTF2025 的发布日期为 2025-10-07；GeekChallenge2025 采用 Word 文档内部记录的最后编辑时间（北京时间）。

## GitHub 用户名迁移

账户已由 rekjorekjo 改名为 bryobryo。原有仓库跟随账户自动迁移；博客仓库需另行改名为 `bryobryo.github.io`，保持 GitHub Pages 用户站点的命名规则。发布工作流、站点基址、社交链接和图片检查器均使用新名称。

GitHub 的仓库重定向与 Pages 域名分别处理：原仓库链接由 GitHub 重定向；旧 `rekjorekjo.github.io` 域名不由新账户的网页代码控制。恢复旧域名跳转需要重新取得旧账户命名空间的控制权，并在其 Pages 站点部署跳转页。
