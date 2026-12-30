# OneFeedAPI for n8n

[Find the node on n8n](https://n8n.io/integrations/onefeedapi/) · [Import three monitoring workflows](examples/monitoring/README.md)

Already have a saved dataset? Compare WeChat articles by ID, flag RedNote purchase questions or measure Douyin rank changes. The manual examples use fictional rows and stop before writing to Google Sheets or sending Slack messages. Scheduled use requires separate credentials.

Check the parameters and price of a social data request before you spend anything. The OneFeedAPI community node can then fetch one page of public data with a spending limit you set.

## Install

On a self-hosted n8n instance that allows community packages, open **Settings → Community nodes**, choose **Install**, and enter `n8n-nodes-onefeedapi`. Add **OneFeedAPI** after a Manual Trigger. The node accepts one input item per execution.

## Check a price without an API key

1. Choose **Describe** and leave **Capability** set to `douyin.trends.list`.
2. Execute the node. It reads the public catalog without fetching live trends or spending credits.
3. Inspect `parameters`, `price`, `maxCharge`, and `status`. If the operation is unavailable or costs more than your budget, stop here.

You can also import the [pricing example](https://github.com/onefeedapi/n8n-nodes-onefeedapi/blob/main/examples/agent-pricing.json) into n8n.

## Fetch one live page

Create an API key in the [OneFeedAPI console](https://onefeedapi.com/en/console/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi) and save it in an n8n credential. Keep it out of workflow JSON and input data.

1. Select **Fetch Page** and choose your credential. For the Douyin trends example, enter `{}` in **Parameters**.
2. Set **Maximum Price (USD)** to the most you agree to pay for one page. Use the quote from **Describe** to decide.
3. Set **Request ID** to a unique string of 16–64 letters, digits, or hyphens. Keep the same ID for a retry of the same request. Use a new ID for a new page.
4. Review the input and turn on **Approve One Paid Page** before executing. It starts off. A successful empty page can incur a charge. Failed requests are free.

For a list response, inspect `data.items` and `meta.billing`. If the connection drops, check your usage before retrying. The node does not automatically request another page.

## Try a saved dataset offline

[Download the example workflows](https://github.com/onefeedapi/n8n-nodes-onefeedapi/releases/tag/apify-exports-v1) and import one from a file. The RedNote example removes a quote and a duplicate from five sample rows. Three comments remain, including two buying questions. Running the bundled sample needs no credentials.

[Pricing](https://onefeedapi.com/pricing/?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-onefeedapi) · [Additional examples](https://github.com/onefeedapi/n8n-nodes-onefeedapi/tree/main/examples) · [Chinese guide](https://github.com/onefeedapi/n8n-nodes-onefeedapi/blob/main/docs/README.zh-CN.md)

## License

MIT
