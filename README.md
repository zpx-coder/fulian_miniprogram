# 巾帼共富工坊数字化应用（一期）

轻量化来料加工供需对接平台，包含微信小程序（商户/加工者双身份）、PC 管理后台和后端服务。

> **需求基准**：`巾帼共富工坊数字化应用_PRD_V1.6.docx`。demo、技术方案与实现均不得自行补全 PRD 未确认的业务规则。

## 当前状态

- ✅ 需求：PRD V1.6 已确认（含 B1～B5 规则）
- ✅ 设计稿：`巾帼共富工坊_演示Demo.html`（单文件，浏览器打开；视觉与交互基准）
- ✅ 设计标准：[docs/设计标准.md](docs/设计标准.md)
- ✅ 技术方案：[docs/技术方案.md](docs/技术方案.md)
- ✅ 工程骨架：原生小程序、Vue 3 后台、NestJS 服务
- ✅ 开发配置：依赖、TypeScript、lint、格式化、Vitest 基础测试
- ⏳ 业务功能：小程序页面、后台页面、后端模块、数据库迁移、OSS/订阅消息尚未实现
- ⏳ 外部依赖：Chinagoods 链接与微信订阅消息模板（PRD Q4）待提供

## 技术栈

| 层 | 技术 |
| --- | --- |
| 微信小程序 | 原生小程序（JavaScript/ES6） |
| PC 管理后台 | Vue 3 + Vite + TypeScript + Element Plus + ECharts |
| 后端 | Node.js 24 LTS + NestJS + TypeScript |
| 数据库 | MySQL 5.6（InnoDB，utf8mb4） |
| 查询/迁移 | Knex + mysql2 |
| 文件存储 | 阿里云 OSS 私有 Bucket |
| 测试 | Vitest + Supertest（后端）、Vitest + Vue Test Utils（后台） |

## 目录结构

```text
Fulian_miniprogram/
├── miniprogram/                 # 原生微信小程序
│   ├── app.js / app.json / app.wxss
│   ├── pages/login/             # 当前登录页骨架
│   ├── pages/merchant/          # 商户端页面（待实现）
│   ├── pages/processor/         # 加工者端页面（待实现）
│   ├── components/ services/ utils/ config/
│   └── config/env.example.js    # 复制为 env.js（不提交）
├── admin/                       # Vue 3 管理后台
│   ├── src/router/ stores/ api/ views/ components/ styles/
│   └── .env.example             # 复制为 .env.local（不提交）
├── server/                      # NestJS 后端
│   ├── src/modules/ common/ config/
│   ├── migrations/ test/
│   └── .env.example             # 复制为 .env（不提交）
├── docs/
│   ├── README.md                # 文档索引
│   ├── 设计标准.md              # 设计令牌、组件、页面模板与验收清单
│   └── 技术方案.md
├── project.config.json          # 微信开发者工具配置（miniprogramRoot=miniprogram/）
├── 巾帼共富工坊_演示Demo.html
├── 巾帼共富工坊数字化应用_PRD_V1.6.docx
└── README.md
```

## 快速开始

### 环境要求

- Node.js 24 LTS（见 `.nvmrc`）、npm 11+
- 微信开发者工具
- MySQL 5.6（可用阿里云 RDS）
- 阿里云 OSS（后端签名访问）

### 微信小程序

用微信开发者工具打开**项目根目录**（不是 `miniprogram/`），工具会按 `project.config.json` 的 `miniprogramRoot` 加载小程序。

当前只有登录页骨架，业务页面将在后续步骤实现。

### PC 管理后台

```bash
cd admin
npm install
npm run dev
```

### 后端服务

```bash
cd server
npm install
cp .env.example .env   # 按环境填写；不要提交 .env
npm run start:dev
```

当前骨架可通过 `GET http://127.0.0.1:3000/` 访问；数据库、OSS、业务模块尚未接入。

### 设计稿（Demo）

Demo 是项目设计稿，定义视觉与交互基准，不是需求来源。直接用浏览器打开 `巾帼共富工坊_演示Demo.html`，或用 VSCode Live Preview；新增页面须遵循 [docs/设计标准.md](docs/设计标准.md)。

## 验证命令

| 工程 | 快速检查 | 完整检查 |
| --- | --- | --- |
| admin | `npm run typecheck && npm run lint && npm run test` | 快速检查 + `npm run build` |
| server | `npm run typecheck && npm run lint && npm run test` | 快速检查 + `npm run test:e2e && npm run build` |
| miniprogram | 微信开发者工具编译 + 手工验证 | 同左；当前无自动化测试 |

格式化：`npm run format:check` / `npm run format`。

## 环境变量

- `server/.env.example` → `server/.env`
- `admin/.env.example` → `admin/.env.local`
- `miniprogram/config/env.example.js` → `miniprogram/config/env.js`

真实 `.env`、`.env.local`、`env.js` 已被 `.gitignore` 忽略。示例文件只含占位符，禁止写入真实密钥。

## 关键约束

- 需求以 PRD V1.6 为准；Demo 是设计稿（视觉/交互基准），不是需求来源；新增页面遵循 `docs/设计标准.md`。
- MySQL 5.6 已 EOL：不使用 JSON 类型、CHECK、CTE、窗口函数、生成列；日志 JSON 存 `LONGTEXT`；同一时间仅一条有效记录使用“可空标记列 + 唯一索引”。
- 一期不引入 Redis、消息队列、微服务。
- 一期仅 1 个后台管理员账号，不建角色表；首次登录强制修改密码。
- 文件存阿里云 OSS 私有 Bucket，后端签名访问；小程序不直接暴露 OSS。
- Q4（Chinagoods 链接、订阅消息模板）未关闭前使用配置占位，不编造地址或模板 ID。

## 文档

| 主题 | 文档 | 何时阅读 |
| --- | --- | --- |
| 需求基准 | [PRD V1.6](巾帼共富工坊数字化应用_PRD_V1.6.docx) | 修改业务规则、字段、状态机、验收标准前 |
| 设计标准 | [docs/设计标准.md](docs/设计标准.md) | 新增/修改页面前 |
| 技术方案 | [docs/技术方案.md](docs/技术方案.md) | 架构、数据模型、接口、部署、MySQL 5.6 适配 |
| 设计稿 | [巾帼共富工坊_演示Demo.html](巾帼共富工坊_演示Demo.html) | 查看视觉与交互基准 |
| 初始化流程 | [项目初始化流程](项目初始化流程) | 项目阶段推进 |

文档权威顺序：**PRD V1.6**（业务规则唯一依据）> **设计标准**（页面执行标准）> **技术方案**（实现依据）> **Demo**（设计稿，非需求来源）。文档与实际实现保持一致，业务规则、界面或架构变化时同步更新。
