# 人工智能实践（语言智能）

北京大学软件与微电子学院研究生课程讲义网站。

- 授课：高志军
- 讲次：9 讲
- 栈：Next.js 15 + Fumadocs + Tailwind CSS 4 + KaTeX + Mermaid
- 部署：GitHub Pages（由 `.github/workflows/deploy.yml` 自动发布）

## 本地开发

```bash
pnpm install
pnpm dev           # localhost:3000
pnpm build         # 产出 out/
```

## 内容结构

所有讲义位于 `content/docs/`：

- `meta.json` — 根导航
- `index.mdx` — 课程总览
- `grading.mdx` — 评分说明
- `lecture-{1..9}/` — 9 讲内容
- `resources/` — 环境配置、参考文献、课程全景图

## 姊妹课程

«大语言模型后训练实践» · [posttrain.gaozhijun.me](https://posttrain.gaozhijun.me)
