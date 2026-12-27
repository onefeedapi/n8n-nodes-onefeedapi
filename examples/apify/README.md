# Turn OneFeedAPI Apify exports into n8n reports

Use one small saved dataset to answer a specific question. Each workflow uses built-in nodes only. It runs manually, does not start an Actor and needs no credentials. An n8n host may meter executions and retain run data.

1. Open a JSON workflow below and download the raw file. In n8n create a workflow, choose **Import from File**, then execute the fictional example.
2. To reuse an existing export, open **Paste dataset JSON**. In fixed JSON mode replace only the array in `{"rows":[]}` with the Dataset JSON array. Never paste data into the Code node. Use a small, authorized, redacted sample. Keep private links and tokens out.
3. Inspect the last node. A quote is not a result. A preview-only dataset returns **No content rows**. For an existing integration that emits one item per record, connect its output directly to the last Code node.

### [WeChat Official Accounts · reading list](wechat.json)

Two outlets can share a headline. The sample contains three article rows with two IDs and the same title. Both distinct links survive. The workflow accepts public article URLs, deduplicates on ID or exact URL and never loads the article body. [WeChat article search on Apify](https://apify.com/onefeedapi/wechat-official-account-articles).

### [RedNote · purchase questions](rednote.json)

The sample has three distinct comments. One asks about price and one asks where to buy. A comment can match both categories but contributes once to matched. These are English and Chinese keyword hits, not sales predictions. Only aggregate counts leave the final node. [RedNote comments on Apify](https://apify.com/onefeedapi/xiaohongshu-comment-export).

### [Douyin · ranked topics](douyin.json)

The sample keeps ranks 1 and 3. It never assigns a rank to a pinned item or treats zero heat as missing. Use one board and one collection time per import. [Douyin trends on Apify](https://apify.com/onefeedapi/douyin-trends).

## 中文快速使用

选上方一个 JSON 文件，下载原始文件，在 n8n 新工作流中选择从文件导入。先运行内置模拟样例。再将 Apify Dataset 已导出的 JSON 数组填到第二个节点的 rows 字段，保留固定 JSON 模式。不要把数据粘贴进代码节点。三个模板只处理已有数据，均不会启动采集或要求 API Key。托管平台可能记录执行数据，请先脱敏。

公众号按文章 ID 或完整链接去重，同标题的不同文章仍保留。小红书按评论 ID 去重，统计询价、求购关键词，不代表成交人数。抖音按单次榜单的原始排名排序，排除无排名置顶项。仅有报价行时不计为内容。
