# 蓝领掌柜 - 超简CRM

专为蓝领工人（水管工、电工、美发师）设计的超简CRM。

## 核心功能

### ✅ 客户管理
- 添加、编辑、删除客户信息
- 记录姓名、电话、邮箱、地址和备注
- 快速查看客户详情

### ✅ 预约日历
- 月历视图直观展示所有预约
- 添加、编辑、删除预约
- 状态管理（待完成/已完成/已取消）
- 今日预约快速访问

### ✅ 订单管理
- 创建和跟踪订单
- 状态管理（待收款/已收款/已取消）
- 实时统计待收款和已收款金额
- 支持备注信息

### ✅ 语音输入
- 使用Web Speech API实现语音识别
- 点击麦克风即可开始语音输入
- 支持中文语音识别
- 解放双手，在路上也能快速记录

## 技术栈

- **框架**: Next.js 16 (App Router)
- **UI组件**: shadcn/ui
- **样式**: Tailwind CSS
- **数据存储**: localStorage (MVP Demo) / Supabase (Production)
- **语音识别**: Web Speech API
- **类型检查**: TypeScript
- **日期处理**: date-fns

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 运行开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000)

### 3. 生产构建

```bash
npm run build
npm start
```

## 部署

本项目已配置为可部署到 Vercel：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/bluecollar-crm)

### 部署步骤：

1. 将代码推送到 GitHub
2. 在 Vercel 中导入项目
3. 配置环境变量（可选，用于连接 Supabase）
4. 部署完成

## 环境变量

创建 `.env.local` 文件并配置以下变量（可选，用于生产环境）：

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 核心卖点

1. **一个App搞定客户、预约、收款，告别Excel和记事本**
   - 所有信息集中管理，随时查看
   - 简单直观，3分钟即可上手

2. **语音输入订单，不用打字**
   - 点击麦克风即可开始语音输入
   - 在路上也能快速记录，解放双手

3. **月费$9，比传统CRM便宜10倍，适合个体户**
   - 专为蓝领工人设计
   - 高性价比，小成本大提升

## 数据存储

### MVP Demo
当前版本使用 `localStorage` 进行数据存储，方便本地测试和演示。数据保存在浏览器中：

- `bluecollar_customers` - 客户数据
- `bluecollar_appointments` - 预约数据
- `bluecollar_orders` - 订单数据

### Production
生产环境使用 Supabase 进行数据持久化：

1. 在 Supabase 创建项目
2. 配置环境变量
3. 创建数据表（customers, appointments, orders）
4. 启用 Row Level Security (RLS)

## 项目结构

```
bluecollar-crm/
├── src/
│   ├── app/
│   │   ├── landing/       # Landing Page
│   │   ├── app/           # 主应用页面
│   │   └── layout.tsx     # 根布局
│   ├── components/
│   │   ├── customers/     # 客户管理组件
│   │   ├── appointments/  # 预约管理组件
│   │   ├── orders/        # 订单管理组件
│   │   └── ui/            # shadcn/ui 组件
│   ├── lib/
│   │   ├── supabase/      # Supabase 配置
│   │   └── utils.ts       # 工具函数
│   └── types/             # TypeScript 类型定义
└── public/                # 静态资源
```

## License

MIT
