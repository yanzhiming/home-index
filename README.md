# 闫芝明个人主页

参考 [FlatpakCN 官网](https://cnb.cool/FlatpakCN/Flatpak-Website) 的视觉风格重构的个人主页，布局沿用旧版（WeUI 版）：居中头像、名称、链接按钮与底部备案信息。

## 风格要点（与 flatpak.cn 一致）

- **品牌主题**：暖纸色画布（`#f8f3e8`）+ 表面色（`#fcf8f0`）+ 砖红品牌色（`#a44935`），明暗模式跟随系统 `prefers-color-scheme`，token 命名沿用 `--fp-*`。
- **直角语言**：全站 4px 圆角（`--fp-panel-radius` / `--fp-control-radius`），细边框（`--fp-border` / `--fp-rule`）。
- **控件**：链接按钮采用 `fp-icon-control` 风格——描边、表面色底、悬停转为品牌色并填充 `--fp-tint`，按压 `--fp-pressed`。
- **页脚**：`fp-footer` 结构——画布底色 + 上边线，备案链接悬停下划线。
- **动效**：统一 `140ms ease`，尊重 `prefers-reduced-motion`。

## 技术栈

- Vite 6 + 原生 JS（无框架）
- Remix Icon（图标）

## 本地开发

推荐 Node.js 22 LTS 或 24 LTS。

```bash
npm install      # 已配置 .npmrc 使用 npmmirror 国内源
npm run dev      # http://localhost:5173
npm run build    # 构建到 dist/
npm run preview  # 预览构建产物
```

## 结构

```
├── index.html            # 入口（内联明暗模式初始化，避免闪烁）
├── public/               # favicon 与第三方 logo
└── src/
    ├── main.js           # 页面渲染
    ├── links.json        # 链接按钮配置
    ├── style.css         # FlatpakCN 风格主题
    └── assets/images/    # 头像与公安备案图标
```
