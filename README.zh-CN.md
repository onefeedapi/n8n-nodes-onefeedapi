# 自托管 n8n 抖音热榜工作流

[下载三个免费工作流](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/tag/apify-exports-v1)，在空白工作流中选择「从文件导入」。小红书样例的五行数据中有一条报价预览和一条重复记录，剩下三条评论，其中两条询问价格或购买渠道。试跑无需密钥。

## 用现有数据试跑

下载 JSON 并导入 n8n，先运行内置样例，再换成脱敏数据。练习不会发起采集。另行运行 Apify 或查询实时数据可能产生费用。右栏技能用于整理后续分析。

| Task / 任务 | Saved dataset | n8n JSON | Agent skill |
|---|---|---|---|
| WeChat · article IDs | [Apify](https://apify.com/onefeedapi/wechat-official-account-articles) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/wechat.json) | [wechat-brief](https://github.com/onefeedapi/skills/tree/main/wechat-brief) |
| RedNote · buying questions | [Apify](https://apify.com/onefeedapi/xiaohongshu-comment-export) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/rednote.json) | [comment-themes](https://github.com/onefeedapi/skills/tree/main/comment-themes) |
| Douyin · ranked topics | [Apify](https://apify.com/onefeedapi/douyin-trends) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/douyin.json) | [douyin-trend-brief](https://github.com/onefeedapi/skills/tree/main/douyin-trend-brief) |
| Douyin · FAQ | Manual JSON | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/blob/main/examples/tutorials/douyin-faq.json) | [douyin-comment-faq](https://github.com/onefeedapi/skills/tree/main/douyin-comment-faq) |

[Eight importable n8n templates for RedNote, Douyin and WeChat](examples/research/README.md) · [Offline tests](research.test.cjs)

[English](README.en.md) · [OneFeedAPI](README.md)

把手动触发器接到 Describe 节点，先核对抖音热榜的单次费用上限。定时抓榜时把查询放在分支之前，复用同一份结果，避免每个通知渠道各查一遍。

## 示例与结果核对

导入[查价子工作流](examples/agent-pricing.json)，选择 Describe，填入 douyin.trends.list。检查返回的 max_charge 后再接后续分支。
用于核对操作的目录字段节选，价格请读取当前回执。
```json
{
  "id": "douyin.trends.list",
  "path": "/v1/douyin/trends/list",
  "method": "GET"
}
```

## 相关接口与参数

- [抖音热榜](https://onefeedapi.com/zh/apis/douyin/trends/list/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi&utm_content=reference_zh)

仅使用已授权的公开数据。样例中的记录是虚构的。实时请求可能计费，翻页前请查看单次费用并设置预算。

[免费注册并领取试用额度](https://onefeedapi.com/console/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi&utm_content=guide_zh&capability=douyin.trends.list) · [查看定价](https://onefeedapi.com/zh/pricing/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi&utm_content=guide_zh)
