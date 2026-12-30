# Monitor saved Apify datasets with Google Sheets and Slack

Import one JSON file into a blank n8n workflow. Leave it inactive. Follow the manual trigger to the comparison node and inspect its output. The synthetic sample stops at the gate before Sheets or Slack. No Actor is started by either path. An n8n host can retain executions.

| Download | What to verify with the sample |
|---|---|
| [WeChat article tracker](wechat.json) | Two articles survive. Only one reports reads, so the digest shows 300 across one measured article. A missing count stays blank. |
| [RedNote buying questions](rednote.json) | Two price questions, one also about stock. The private digest counts intent without forwarding comment text. |
| [Douyin rank changes](douyin.json) | City walks climbs eight places. Coffee enters the observed top ten with no prior rank. Only the first is a measured rise. |

## From practice to a scheduled digest

1. Use one private spreadsheet per workflow. Create **Sources** and **History** tabs. Copy the headers from Setup. Format IDs and dates as plain text. In Sources, use saved dataset IDs, never API tokens or share links. Use only authorized data.
2. For Douyin use a single board and one snapshot with a captured_utc column set to its actual UTC date (YYYY-MM-DD). Stale dates stop the workflow. For the other two reports, update the IDs when a new dataset is ready.
3. Connect Google Sheets, configure Apify header authentication in n8n credentials, and invite the Slack app to a private channel. Inspect the field mappings and execution retention settings. Saved dataset reads may incur platform charges. The schedule checks at 09:00 UTC when active.
4. History keys suppress repeated matches. An empty history is valid. Each dataset is limited to 1,000 records. Split larger exports before enabling. If a write succeeded but Slack delivery failed, recover the digest from that execution. A replay can suppress already saved keys.

For a local assertion run with Node and n8n-workflow installed, use `node --test test.cjs` in this folder. The tests simulate both paths without connecting accounts.

中文提示：先手动运行内置样例，确认结果再绑定凭据。抖音榜单需填写真实采集日期，过期样本会停止处理。工作流只读取已有数据集，不启动采集。
