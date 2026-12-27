# Douyin trend workflows for self-hosted n8n

[Import three Apify dataset workflows into n8n](examples/apify/) · Deduplicate WeChat articles, count RedNote purchase questions or rank Douyin trends. Try sample data without a key.

[Eight importable n8n templates for RedNote, Douyin and WeChat](examples/research/README.md) · [Offline tests](research.test.cjs)

[简体中文](README.zh-CN.md) · [OneFeedAPI](README.md)

Connect Manual Trigger to Describe to check the per-call ceiling. In a scheduled digest, fetch the ranking once before branching to multiple destinations. This keeps delivery retries separate from data collection.

## Try the example and check the result

Import the [pricing workflow](examples/agent-pricing.json). Choose Describe for douyin.trends.list and check max_charge before connecting any later branches.
Catalog excerpt for identifying the operation. Read the current quote before running it.
```json
{
  "id": "douyin.trends.list",
  "path": "/v1/douyin/trends/list",
  "method": "GET"
}
```

## Endpoint reference

- [Douyin hot search board](https://onefeedapi.com/apis/douyin/trends/list/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi&utm_content=reference_en)

Use only public data you are authorized to process. Sample records are fictional. Live calls may incur charges. Review the price and set a budget before requesting another page.

[Sign up for trial credit](https://onefeedapi.com/en/console/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi&utm_content=guide_en&capability=douyin.trends.list) · [Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi&utm_content=guide_en)
