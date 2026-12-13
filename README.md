# AI 模型回答盲测台 · Blind Pair Review

[English](README.en.md)

导入成对回答，随机隐藏两组模型的左右顺序，逐题投票并导出胜负、平局和逐题结果。

[在线使用](https://modb-api.github.io/llm-blind-test/) · [AI 模型选型与接入指南](https://modb-api.github.io/ai-model-guide/) · [ModbAPI 模型与价格](https://modbapi.com/zh/?utm_source=github&utm_medium=referral&utm_campaign=llm-blind-test&utm_content=readme)

## 使用方法

### 1. 准备成对回答

每行填写同一问题与两份回答，所有行保持 a、b 对应的模型一致。邀请另一位同事填写数据可减少记忆影响。

### 2. 隐藏来源

开始后每题独立随机排列左右顺序。选择左侧、右侧或平局。认真判断事实和约束，不按长度投票。

### 3. 查看结果

全部完成后下载 JSON，包含来源、题目、左侧对应项和获胜方。结论只代表本次所选样本，重新开始前先保存。

## 可复现示例

按默认两题各选一次“平局”，结果应显示双方各 0 胜、2 平。导入格式为每行 `{"q":"问题","a":"第一组回答","b":"第二组回答"}`。

## 本地运行与隐私

下载仓库后直接打开 `index.html`，无需依赖、构建步骤或 API Key。输入和计算结果只存在于当前页面，不会发送给模型服务。导出文件会保留在本机；刷新前请先下载需要的结果。

页面入口为 `index.html`，逻辑在 `app.js`，样式在 `style.css`。发布时将 GitHub Pages 指向 `main` 分支根目录。报告问题请使用脱敏样例并附上预期结果。

## 平局怎样计入结果？

平局独立记录。复核时一起报告样本量、双方胜场和平局数，避免用单次结果推断整体能力。

[Claude Sonnet 和 Opus：发布说明怎么验收？](https://modb-api.github.io/ai-model-guide/guide-claude-reviews.html) · [claude-sonnet-4-6](https://modb-api.github.io/ai-model-guide/claude-sonnet-4-6.html) · [claude-opus-4-6](https://modb-api.github.io/ai-model-guide/claude-opus-4-6.html) · [AI API · 成本计算器](https://modb-api.github.io/ai-api-cost-calculator/) · [提示词批量生成器 · Prompt Matrix](https://modb-api.github.io/prompt-matrix/)
