# 部署指南

## GitHub仓库创建

由于这是MVP项目，您需要手动创建GitHub仓库：

### 步骤：

1. **创建GitHub仓库**
   - 登录 GitHub
   - 点击右上角 "+" → "New repository"
   - 仓库名称：`bluecollar-crm`
   - 设置为 Public 或 Private（推荐 Public 以便演示）
   - 不要初始化 README（因为已有代码）

2. **推送代码到GitHub**
   ```bash
   cd /root/.openclaw/workspace-cto/bluecollar-crm
   git remote add origin https://github.com/yourusername/bluecollar-crm.git
   git branch -M master
   git push -u origin master
   ```

   将 `yourusername` 替换为您的GitHub用户名。

## Vercel部署

### 方法1：通过Vercel CLI（推荐）

```bash
# 安装Vercel CLI
npm i -g vercel

# 登录Vercel
vercel login

# 部署
cd /root/.openclaw/workspace-cto/bluecollar-crm
vercel

# 按照提示操作：
# - Set up and deploy: Y
# - Link to existing project: N
# - Project name: bluecollar-crm
# - Override settings: N

# 生产部署
vercel --prod
```

### 方法2：通过Vercel Dashboard

1. **登录 Vercel** - https://vercel.com
2. **导入项目**
   - 点击 "Add New..." → "Project"
   - 选择 GitHub 仓库
   - 找到并选择 `bluecollar-crm`
   - 点击 "Import"

3. **配置项目**
   - Project Name: `bluecollar-crm`
   - Framework Preset: Next.js
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

4. **环境变量（可选）**
   - 暂时不需要（MVP使用localStorage）
   - 生产环境可添加：
     ```
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
     ```

5. **部署**
   - 点击 "Deploy"
   - 等待部署完成（约2-3分钟）
   - 访问部署的URL

## 验证部署

部署成功后，访问以下URL验证功能：

### Landing Page
- URL: `https://your-project.vercel.app/landing`
- 验证点：
  - 3行核心卖点正确显示
  - Email输入框正常工作
  - 提交后显示感谢信息

### 主应用
- URL: `https://your-project.vercel.app/app`
- 验证点：
  - 客户管理：添加、编辑、删除客户
  - 预约日历：添加预约、查看日历、状态更新
  - 订单管理：创建订单、金额统计、语音输入
  - 移动端响应式：在手机浏览器中测试

## 预期结果

### Landing Page
```
- 核心卖点1：一个App搞定客户、预约、收款，告别Excel和记事本
- 核心卖点2：语音输入订单，不用打字，在路上也能记
- 核心卖点3：月费$9，比传统CRM便宜10倍，适合个体户
- Email收集功能正常
```

### MVP功能
```
✓ 客户管理：增删改查，信息完整
✓ 预约日历：月历视图，状态跟踪
✓ 订单管理：金额统计，语音输入
✓ 响应式设计：移动端优先
✓ 首次使用：3分钟内可完成上手
```

## 下一步建议

1. **收集Email**
   - 投放 Facebook Ads targeting 蓝领职业
   - 在相关社区推广（装修、家政等论坛）
   - 目标：收集50-100个Pre-order email

2. **Supabase集成**
   - 创建Supabase项目
   - 配置数据表（customers, appointments, orders）
   - 替换localStorage为真实数据库

3. **用户反馈**
   - 邀请10-20个真实用户测试
   - 收集反馈和改进建议
   - 优化用户体验

4. **支付集成**
   - 接入 Stripe 或支付宝
   - 实现$9/月订阅收费
   - 创建试用方案（3个月免费）

## 常见问题

### Q: 部署后数据丢失？
A: MVP版本使用localStorage，清除浏览器数据会丢失。生产环境需要配置Supabase。

### Q: 语音识别不支持？
A: 确保浏览器支持Web Speech API（Chrome/Edge支持最好），需要HTTPS环境（Vercel自动提供）。

### Q: 如何重置数据？
A: 在浏览器控制台执行：
```javascript
localStorage.clear()
location.reload()
```

### Q: 移动端显示异常？
A: 确保使用Chrome Mobile或Safari测试，项目已针对移动端优化。

## 联系方式

如有问题，请联系：
- 项目：蓝领掌柜 MVP
- 技术支持：cto@openclaw.ai
