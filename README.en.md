# Douyin trend workflows for self-hosted n8n

[Download the three n8n workflows](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/tag/apify-exports-v1) and choose **Import from File** in a blank workflow. Try RedNote first. The five sample rows contain one quote and one duplicate, leaving three comments and two buying questions. No API key is needed.

## Work with a saved export

Import the JSON file into n8n and run the sample first. The tutorial uses local data. Starting a separate Apify run or fetching live data can incur charges. Use the linked skill to interpret the results.

| Task / 任务 | Saved dataset | n8n JSON | Agent skill |
|---|---|---|---|
| WeChat · article IDs | [Apify](https://apify.com/onefeedapi/wechat-official-account-articles) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/wechat.json) | [wechat-brief](https://github.com/onefeedapi/skills/tree/main/wechat-brief) |
| RedNote · buying questions | [Apify](https://apify.com/onefeedapi/xiaohongshu-comment-export) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/rednote.json) | [comment-themes](https://github.com/onefeedapi/skills/tree/main/comment-themes) |
| Douyin · ranked topics | [Apify](https://apify.com/onefeedapi/douyin-trends) | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/download/apify-exports-v1/douyin.json) | [douyin-trend-brief](https://github.com/onefeedapi/skills/tree/main/douyin-trend-brief) |
| Douyin · FAQ | Manual JSON | [Tutorial](https://github.com/onefeedapi/n8n-nodes-onefeedapi/blob/main/examples/tutorials/douyin-faq.json) | [douyin-comment-faq](https://github.com/onefeedapi/skills/tree/main/douyin-comment-faq) |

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
