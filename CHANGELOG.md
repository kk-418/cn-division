# 更新日志

## 2026.0.1

### 修复

- 省直辖县级市（石河子、济源、仙桃、五指山等）使用接口原名作为市级，不再合成与省同名的 `xx90` 虚拟市
- 直辖市仍保持「北京市/北京市」与重庆虚拟市「县」
- 省直辖县级市城市编码保留 6 位，避免全部截成 `6590` 碰撞

## 2026.0.0

### 重大变更

- **数据年份升级**: 数据升级至 2026 年版，基于民政部地名服务（dmfw）最新年版数据
- **移除废弃 API**: 删除所有标记为 `@deprecated` 的接口（`getAntdCascaderData`、`getAntdCascaderPC`、`getAntdCascaderDataWithCode`、`getCascaderDataSync`、`getAntdCascaderDataAsync`）

### 新增

- 单元测试套件 `test/special-handling.test.js`：验证接口下钻、supplemental-counties 补丁、重庆虚拟城市等特殊处理的正确性（共 56 个用例）

## 2025.0.4

### 修复

- 补充民政部接口当前缺失的东莞、儋州、大兴安岭部分功能区/历史管理区数据
- 修复 12 位街镇级编码在 `getNameByCode`、`validateCode`、`formatFullPath` 中的识别问题

## 2025.0.2

### 新增

- 通用 Cascader API：`getCascaderData`、`getCascaderDataWithCode`、`getCascaderPCWithCode`、`getAddressValueFromCodes`
- `AddressValue`、`CascaderOptionPC` TypeScript 类型
- lazy init 缓存：Cascader API 结果只转换一次，多次调用零开销

### 废弃

以下旧版 API 已标记 `@deprecated`，保留向后兼容，将在下一个大版本移除。

| 废弃方法 | 替代方法 |
|---------|---------|
| `getAntdCascaderData()` | `getCascaderData()` |
| `getAntdCascaderDataWithCode()` | `getCascaderDataWithCode()` |
| `getAntdCascaderPC()` | `getCascaderPCWithCode()` |
| `getCascaderDataSync()` | `getCascaderData()` |
| `getAntdCascaderDataAsync()` | `getCascaderData()` |

## 2025.0.0

- 🎉 首次发布
- 📊 基于民政部2025年1月最新数据
- 🏗️ 完整的ESM模块结构
- 📝 TypeScript类型定义
- 🔧 工具函数库
- 🧪 完整的测试覆盖
