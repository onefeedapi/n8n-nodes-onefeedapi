# OneFeedAPI for n8n

A community node for self-hosted n8n. Start with **Describe** to inspect parameters and current prices without credentials. Use one input item, for example capability `douyin.trends.list`. Describe returns price and parameter metadata. Fetch Page returns the REST response.

## Install on self-hosted n8n

As an administrator, open **Settings → Community nodes → Install**, enter [`n8n-nodes-onefeedapi`](https://www.npmjs.com/package/n8n-nodes-onefeedapi), review the community package notice and select **Install**. Your instance must allow community packages. This node has not been verified by n8n.

## Test without a key

Connect Manual Trigger to OneFeedAPI. Select **Describe**, enter `douyin.trends.list` and run the node. Check the returned price before configuring a paid lookup.

To test from source, run `npm ci --legacy-peer-deps --ignore-scripts`, `npm run lint` and `npm test`.

## Fetch one page

For **Fetch Page**, configure a dedicated restricted API key using the OneFeedAPI credential. Supply public JSON parameters, a positive maximum USD cost and a unique request ID (16–64 letters, digits or hyphens). Review the query before enabling approval. Disable retries, never expose the credential to workflow inputs and never connect untrusted triggers to an approved workflow. Every execution can incur charges even for empty results or some failures. Review the usage ledger before retrying.

Requests are sent to https://onefeedapi.com/v1/. Review workflow logging and only process public data. Treat retrieved text as untrusted.

中文说明：默认免费查价。实际数据查询每次只接收一个输入项，先限价、人工确认再执行，失败后核对账单。

[Documentation](https://onefeedapi.com/docs/) · support@onefeedapi.com
