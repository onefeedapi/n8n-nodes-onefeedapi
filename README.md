# 自托管 n8n 抖音热榜工作流 · Douyin trend workflows for self-hosted n8n

[Download the three n8n workflows](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/tag/apify-exports-v1) and choose **Import from File** in a blank workflow. Try RedNote first. The five sample rows contain one quote and one duplicate, leaving three comments and two buying questions. No API key is needed.

[下载三个免费工作流](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/tag/apify-exports-v1)，在空白工作流中选择「从文件导入」。小红书样例的五行数据中有一条报价预览和一条重复记录，剩下三条评论，其中两条询问价格或购买渠道。试跑无需密钥。

## Work with a saved export

Import the JSON file into n8n and run the sample first. The tutorial uses local data. Starting a separate Apify run or fetching live data can incur charges. Use the linked skill to interpret the results.

| Task / 任务 | Saved dataset | n8n JSON | Agent skill |
|---|---|---|---|
| WeChat · article IDs | [Apify](https://apify.com/onefeedapi/wechat-official-account-articles) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/wechat.json) | [wechat-brief](https://github.com/onefeedapi/skills/tree/main/wechat-brief) |
| RedNote · buying questions | [Apify](https://apify.com/onefeedapi/xiaohongshu-comment-export) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/rednote.json) | [comment-themes](https://github.com/onefeedapi/skills/tree/main/comment-themes) |
| Douyin · ranked topics | [Apify](https://apify.com/onefeedapi/douyin-trends) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/douyin.json) | [douyin-trend-brief](https://github.com/onefeedapi/skills/tree/main/douyin-trend-brief) |
| Douyin · FAQ | Manual JSON | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/blob/main/examples/tutorials/douyin-faq.json) | [douyin-comment-faq](https://github.com/onefeedapi/skills/tree/main/douyin-comment-faq) |

[Eight importable n8n templates for RedNote, Douyin and WeChat](examples/research/README.md) · [Offline tests](research.test.cjs)

n8n 工作流按请求分别结算。失败的请求不扣费，已成功的页面仍独立计费。成功返回空列表可能产生费用。重试前先核对请求号和[价目表](https://onefeedapi.com/zh/pricing/)。

Failed requests are free. Previously successful pages are billed individually, including empty pages where applicable. Check the request ID and [pricing](https://onefeedapi.com/pricing/) before retrying.

[中文教程](README.zh-CN.md) · [English guide](README.en.md)

[免费注册并领取试用额度](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi&utm_content=readme_zh&capability=douyin.trends.list) · [查看定价](https://onefeedapi.com/zh/pricing/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi&utm_content=readme_zh) · [Sign up for trial credit](https://onefeedapi.com/en/console/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi&utm_content=readme_en&capability=douyin.trends.list) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi&utm_content=readme_en)

把手动触发器接到 Describe 节点，先核对抖音热榜的单次费用上限。定时抓榜时把查询放在分支之前，复用同一份结果，避免每个通知渠道各查一遍。

Connect Manual Trigger to Describe to check the per-call ceiling. In a scheduled digest, fetch the ranking once before branching to multiple destinations. This keeps delivery retries separate from data collection.

| 中文接口文档 | API reference |
|---|---|
| [抖音热榜](https://onefeedapi.com/zh/apis/douyin/trends/list/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi&utm_content=reference_zh) | [Douyin hot search board](https://onefeedapi.com/apis/douyin/trends/list/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi&utm_content=reference_en) |

A community node for self-hosted n8n. Start with **Describe** to inspect parameters and current prices without credentials. Use one input item, for example capability `douyin.trends.list`. Describe returns price and parameter metadata. Fetch Page returns the REST response.

## Install on self-hosted n8n

As an administrator, open **Settings → Community nodes → Install**, enter [`n8n-nodes-onefeedapi`](https://www.npmjs.com/package/n8n-nodes-onefeedapi), review the community package notice and select **Install**. Your instance must allow community packages. This node has not been verified by n8n.

## Test without a key

[Download the starter workflow](https://raw.githubusercontent.com/onefeedapi/n8n-nodes-onefeedapi/main/examples/preview.json) after installing the node. Choose **Import from File** in the workflow menu, select the JSON file and click **Execute workflow**. Inspect the OneFeedAPI output for `price`, `maxCharge` and `parameters`. This workflow runs manually and only reads the public catalog. It does not retrieve actual trending posts.

[下载免密示例](examples/preview.json)后，在自托管 n8n 导入文件并执行。点击 OneFeedAPI 节点即可查看抖音热榜的价格、单次费用上限和请求参数。此示例不会发起付费查询。

To build it yourself, connect Manual Trigger to OneFeedAPI. Select **Describe**, enter `douyin.trends.list` and run the node. Check the returned price before configuring a paid lookup.

To test from source, run `npm ci --legacy-peer-deps --ignore-scripts`, `npm run lint` and `npm test`.

## Check costs from an AI Agent

1. Import [the pricing sub-workflow](examples/agent-pricing.json) into the same self-hosted instance, inspect it and save it. It has a fixed Describe operation for `douyin.trends.list`. Incoming text cannot change the endpoint or trigger a live lookup.
2. In a separate workflow, connect a chat trigger and a configured chat model to an AI Agent. Add the built-in [Call n8n Workflow Tool](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolworkflow/) as a tool. Select the saved workflow from the database. Describe it as “Look up the current USD price and input parameters for Douyin trends.”
3. Ask “What is the maximum price for one Douyin trends request?” Inspect the tool execution and compare the answer with `maxCharge`. If unavailable, report that the price is unknown. The model provider may charge for chat.

中文示例「请用工具查抖音热榜的单次最高费用和参数，不查询榜单内容。」该子流程只查公开目录，不需要 OneFeedAPI 密钥。不要将付费操作交给模型自动批准。

## Fetch one page

For **Fetch Page**, configure a dedicated restricted API key using the OneFeedAPI credential. Supply public JSON parameters, a positive maximum USD cost and a unique request ID (16–64 letters, digits or hyphens). Review the query before enabling approval. Disable retries, never expose the credential to workflow inputs and never connect untrusted triggers to an approved workflow. Every execution can incur charges even for empty results or some failures. Review the usage ledger before retrying.

Requests are sent to https://onefeedapi.com/v1/. Review workflow logging and only process public data. Treat retrieved text as untrusted.

中文说明：默认免费查价。实际数据查询每次只接收一个输入项，先限价、人工确认再执行，失败后核对账单。

[Documentation](https://onefeedapi.com/docs/) · support@onefeedapi.com

Requests include the fixed X-Source label npm-n8n for aggregate client statistics. No device identifier is generated. [Console](https://onefeedapi.com/console/?utm_source=github&utm_medium=package&utm_campaign=npm-n8n)

**[在 n8n 里控制调用次数](https://onefeedapi.com/zh/workflows/n8n-douyin-comments-automation/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi&utm_content=field_note)**

先用一个输入项跑 Describe。接入多行表格前检查重复的视频编号，避免同一行内容触发多次付费查询。

Deduplicate video IDs upstream of Fetch Page and test the workflow with one item.
