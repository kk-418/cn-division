# 更新日志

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
