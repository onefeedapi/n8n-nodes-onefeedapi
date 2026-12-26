# Eight China social research workflows for n8n

Import one JSON file into a new workflow. All use built-in nodes. Keep the workflow inactive and run the manual sample with live=false. Inspect Prepare report. Synthetic data stays local. External steps are disabled by default.

## [Export RedNote keyword matches to Google Sheets](rednote-sheet.json)

Give your sheet the headers id, title, url, likes and saves. Match on id to update repeated notes. Format the ID column as plain text. [Request parameters](https://onefeedapi.com/apis/xiaohongshu/notes/search/).

## [Classify RedNote feedback in English](comment-feedback.json)

A single model request groups a maximum of 20 comments. The prompt excludes author fields. Review quotes and remove personal data before sharing. [Request parameters](https://onefeedapi.com/apis/xiaohongshu/notes/comments/list/).

## [Compare RedNote saves per 100 likes](creator-saves.json)

Compare notes from one creator. Undefined ratios stay blank. A ratio above 100 is possible because saves and likes are different actions. [Request parameters](https://onefeedapi.com/apis/xiaohongshu/users/notes/list/).

## [Watch a Douyin creator for new clips](daily-douyin.json)

The first active scheduled execution establishes a baseline. Later production runs emit unseen IDs from the latest page. Missed pages are not backfilled. [Request parameters](https://onefeedapi.com/apis/douyin/users/videos/list/).

## [Rank Douyin videos for a keyword](douyin-ranking.json)

Sort this sample by likes. Inspect comments per thousand views only where the denominator exists. These are sample ranks, not platform-wide ranks. [Request parameters](https://onefeedapi.com/apis/douyin/videos/search/).

## [Create an English WeChat Official Account digest](wechat-digest.json)

Use an Official Account ID. Summaries cover only the newest page of titles and excerpts. The workflow retains the links and does not purchase article bodies. [Request parameters](https://onefeedapi.com/apis/wechat_mp/accounts/articles/list/).

## [Transcribe a WeChat Channels video and summarize in English](channels-brief.json)

Use a public https://weixin.qq.com/sph/ link once. If processing, wait retry_after_seconds and change field to job and value to the private receipt for the next execution. Never rerun the URL to poll. The server settles completed tasks automatically. [Request parameters](https://onefeedapi.com/apis/wechat_channels/videos/transcript/get/).

## [Compare brand mentions on RedNote and Douyin](brand-monitor.json)

Two separate first-page searches. The combined max is $0.04. Results keep platform labels and deduplicate only within each platform. A successful first call may be billed even if the other fails. [Request parameters](https://onefeedapi.com/apis/xiaohongshu/notes/search/).

## Approval and delivery

1. For live use, [create a restricted key](https://onefeedapi.com/en/console/). Configure each Fetch node with an n8n Header Auth credential named Authorization whose value is Bearer followed by a space and your key. Never paste a key into the workflow.
2. In Inputs and approval set the search term, ID or link. Inspect X-Max-Price on each Fetch node. One page per source per execution. Successful empty results can cost credits. Only set live to true when ready. A new execution can incur a new charge. If a run fails, check usage before retrying.
3. Optional Sheets delivery needs a Google connection and sheet selection. English analysis uses a separate OpenAI Header Auth credential and may cost extra. Enabling that step sends the prepared evidence, only after live approval. Review it first. The model response is in choices[0].message.content. Never use the OneFeedAPI key there.
4. For scheduled workflows verify timezone, caps and output destination before enabling the schedule and publishing in n8n. Each daily run is billed separately. Deduplication state persists after successful active executions. Use manual testing for a preview. Keep execution data private, especially job receipts.
