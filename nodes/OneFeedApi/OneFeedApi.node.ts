import { NodeConnectionTypes, NodeOperationError } from "n8n-workflow";
import type {
  INodeType,
  INodeTypeDescription,
  IExecuteFunctions,
  INodeExecutionData,
  IDataObject,
} from "n8n-workflow";

const paid = { show: { operation: ["fetchPage"] } };
export class OneFeedApi implements INodeType {
  description: INodeTypeDescription = {
    displayName: "OneFeedAPI",
    name: "oneFeedApi",
    subtitle: '={{$parameter["capability"]}}',
    icon: { light: "file:onefeed.svg", dark: "file:onefeed.svg" },
    group: ["transform"],
    version: 1,
    description: "Inspect a public social API or request one approved page",
    defaults: { name: "OneFeedAPI" },
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [{ name: "oneFeedApi", required: true, displayOptions: paid }],
    properties: [
      {
        displayName: "Operation",
        name: "operation",
        type: "options",
        noDataExpression: true,
        default: "describe",
        options: [
          {
            name: "Describe",
            value: "describe",
            action: "Inspect parameters and price",
          },
          {
            name: "Fetch Page",
            value: "fetchPage",
            action: "Fetch one approved page",
          },
        ],
      },
      {
        displayName: "Capability",
        name: "capability",
        type: "string",
        default: "douyin.trends.list",
        required: true,
      },
      {
        displayName: "Parameters",
        name: "params",
        type: "json",
        required: true,
        default: "{}",
        displayOptions: paid,
      },
      {
        displayName: "Maximum Price (USD)",
        name: "limit",
        type: "string",
        default: "",
        required: true,
        displayOptions: paid,
      },
      {
        displayName: "Request ID",
        name: "requestId",
        type: "string",
        default: "",
        required: true,
        displayOptions: paid,
      },
      {
        displayName: "Approve One Paid Page",
        name: "approved",
        required: true,
        type: "boolean",
        default: false,
        noDataExpression: true,
        displayOptions: paid,
        description:
          "Whether to accept charges for this single page, including successful empty pages. Failed requests are free.",
      },
    ],
    usableAsTool: true,
  };
  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    if (!items.length) return [[]];
    if (items.length !== 1)
      throw new NodeOperationError(
        this.getNode(),
        "Provide exactly one item per execution",
      );
    const read = (k: string) => this.getNodeParameter(k, 0);
    const capability = String(read("capability")),
      op = read("operation");
    const fail = (s: string): never => {
      throw new NodeOperationError(this.getNode(), s);
    };
    if (
      !/^[a-z][a-z0-9_]*(\.[a-z0-9_]+)+$/.test(capability) ||
      capability.startsWith("admin.")
    )
      fail("Invalid capability");
    const args: IDataObject = { capability };
    if (op === "fetchPage") {
      const max_price = String(read("limit")),
        idempotency_key = String(read("requestId"));
      if (
        read("approved") !== true ||
        !/^(0|[1-9]\d*)(\.\d{1,6})?$/.test(max_price) ||
        Number(max_price) <= 0 ||
        !/^[-a-zA-Z0-9]{16,64}$/.test(idempotency_key)
      )
        fail("Approval, positive USD limit and unique request ID required");
      const raw = read("params");
      let params;
      try {
        params = typeof raw === "string" ? JSON.parse(raw) : raw;
      } catch {
        fail("Invalid JSON");
      }
      if (
        !params ||
        typeof params !== "object" ||
        Array.isArray(params) ||
        Object.entries(params).some(
          ([k, v]) =>
            /^(authorization|api_key|token|key|max_price|idempotency_key|__proto__)$/i.test(
              k,
            ) || !["string", "number", "boolean"].includes(typeof v),
        )
      )
        fail("Use public scalar parameters only");
      Object.assign(args, { max_price, idempotency_key, params });
    } else if (op !== "describe") fail("Unknown operation");
    const options = {
      method: "GET" as const,
      json: true,
      disableFollowRedirect: true,
      timeout: 150000,
    };
    let result;
    if (op === "describe") {
      const catalog = await this.helpers.httpRequest({
        ...options,
        url: "https://onefeedapi.com/v1/catalog",
        headers: { "X-Source": "npm-n8n" },
      });
      const item = catalog?.data?.capabilities?.find(
        (v: IDataObject) => v.id === capability,
      );
      if (!item?.pricing) fail("Capability unavailable");
      result = {
        id: item.id,
        parameters: item.request_schema,
        price: item.pricing.price,
        maxCharge: item.pricing.max_charge,
        page: item.page,
        status: item.status,
      };
    } else {
      try {
        result = await this.helpers.httpRequestWithAuthentication.call(
          this,
          "oneFeedApi",
          {
            ...options,
            url: "https://onefeedapi.com/v1/" + capability.replace(/\./g, "/"),
            qs: args.params as IDataObject,
            headers: {
              "X-Source": "npm-n8n",
              "X-Max-Price": String(args.max_price),
              "Idempotency-Key": String(args.idempotency_key),
            },
          },
        );
      } catch {
        fail("Request failed. Check usage before retrying");
      }
      if (result?.code !== "ok" || result.data === undefined)
        fail("No valid result. Check usage before retrying");
    }
    return [[{ json: result, pairedItem: { item: 0 } }]];
  }
}
