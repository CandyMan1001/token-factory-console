# TokenFactory 控制台（前端）

基于 [Calicat 设计稿](https://www.calicat.cn/design/2056996959095656448) 实现的登录页与控制台概览页。

## 本地运行

```bash
cd web
npm install
npm run dev
```

- 登录页：http://localhost:5173/login
- 控制台概览：http://localhost:5173/dashboard（登录页点击「登录控制台」跳转）

## 技术栈

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- React Router
- Recharts（趋势图 / 占比图）
- Lucide React（图标）

## 页面说明

| 路由 | 对应设计 |
|------|----------|
| `/login` | TokenFactory 登录页面 |
| `/dashboard` | TokenFactory 控制台概览页面 |

当前为静态演示数据，未对接后端 API。
