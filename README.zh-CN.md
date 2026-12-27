# 自托管 n8n 抖音热榜工作流

[导入三个 Apify 数据处理模板到 n8n](examples/apify/) · 公众号文章去重、小红书询价统计、抖音热榜排序。内置示例免密钥，不会启动采集。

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
