const { test } = require("node:test");
const assert = require("node:assert/strict");
const { OneFeedApi } = require("./dist/nodes/OneFeedApi/OneFeedApi.node.js");
const execute = new OneFeedApi().execute;
const good = {
  operation: "fetchPage",
  capability: "douyin.trends.list",
  params: "{}",
  limit: "0.02",
  requestId: "request-00000001",
  approved: true,
};
const response = { code: "ok", data: { items: [1] } };
function run(p, helpers = {}, items = [{}]) {
  return execute.call({
    getNode: () => ({ name: "sample" }),
    getInputData: () => items,
    getNodeParameter: (k) => p[k],
    helpers,
  });
}
test("public lookup without credentials", async () => {
  let seen;
  const output = await run(
    { ...good, operation: "describe" },
    {
      httpRequest: async (o) => {
        seen = o;
        return {
          data: {
            capabilities: [{ id: good.capability, pricing: { price: "0.02" } }],
          },
        };
      },
    },
  );
  assert.equal(seen.url, "https://onefeedapi.com/v1/catalog");
  assert.equal(output[0][0].json.price, "0.02");
});
test("single authorized call", async () => {
  let count = 0;
  await run(good, {
    httpRequestWithAuthentication: async (k, o) => {
      count++;
      assert.equal(k, "oneFeedApi");
      assert.equal(o.url, "https://onefeedapi.com/v1/douyin/trends/list");
      assert.equal(o.disableFollowRedirect, true);
      assert.deepEqual(o.headers, {
        "X-Source": "npm-n8n",
        "X-Max-Price": good.limit,
        "Idempotency-Key": good.requestId,
      });
      assert.deepEqual(o.qs, {});
      return response;
    },
  });
  assert.equal(count, 1);
});
for (const [key, value] of Object.entries({
  approved: false,
  limit: "0",
  requestId: "bad",
  params: '{"token":"bad"}',
  operation: "unknown",
  capability: "admin.test",
})) {
  test("reject " + key, async () => {
    let count = 0;
    await assert.rejects(
      run(
        { ...good, [key]: value },
        {
          httpRequestWithAuthentication: async () => {
            count++;
            return response;
          },
        },
      ),
    );
    assert.equal(count, 0);
  });
}
test("reject batch", async () =>
  await assert.rejects(run(good, {}, [{}, {}]), /one item/));
test("reject upstream error", async () =>
  await assert.rejects(
    run(good, {
      httpRequestWithAuthentication: async () => ({
        result: { isError: true, content: [{}] },
      }),
    }),
    /No valid/,
  ));
test("timeout without retry", async () => {
  let n = 0;
  await assert.rejects(
    run(good, {
      httpRequestWithAuthentication: async () => {
        n++;
        throw Error("private");
      },
    }),
    /Check usage/,
  );
  assert.equal(n, 1);
});
test("importable example uses only a manual trigger and public catalog", async () => {
  const flow = require("./examples/preview.json");
  const [trigger, lookup] = flow.nodes;
  assert.equal(flow.active, false);
  assert.equal(flow.nodes.length, 2);
  assert.equal(trigger.type, "n8n-nodes-base.manualTrigger");
  assert.equal(flow.connections[trigger.name].main[0][0].node, lookup.name);
  assert.equal(lookup.type, require("./package.json").name + "." + new OneFeedApi().description.name);
  assert.equal(lookup.credentials, undefined);
  assert.equal(lookup.parameters.operation, "describe");
  const output = await run(lookup.parameters, {
    httpRequest: async ({ url }) => {
      assert.equal(url, "https://onefeedapi.com/v1/catalog");
      return { data: { capabilities: [{ id: good.capability, pricing: { price: "0.01" } }] } };
    },
  });
  assert.equal(output[0][0].json.id, good.capability);
});

test("agent pricing workflow keeps a fixed uncredentialed Describe operation", async () => {
  const w = require("./examples/agent-pricing.json");
  const [trigger, node] = w.nodes;
  assert.equal(w.nodes.length, 2);
  assert.equal(trigger.type, "n8n-nodes-base.executeWorkflowTrigger");
  assert.equal(w.connections[trigger.name].main[0][0].node, node.name);
  assert.equal(node.credentials, undefined);
  assert.deepEqual(node.parameters, {operation: "describe", capability: "douyin.trends.list"});
  const result = await run(node.parameters, {httpRequest: async ({url}) => {
    assert.equal(url, "https://onefeedapi.com/v1/catalog");
    return {data: {capabilities: [{id: "douyin.trends.list", pricing: {price: "0.01", max_charge: "0.02"}}]}};
  }}, [{json: {operation:"fetchPage", approved:true}}]);
  assert.equal(result[0][0].json.maxCharge, "0.02");
});

test("Fetch Page approval is mandatory, initially off and cannot come from an expression", async () => {
  const field = new OneFeedApi().description.properties.find(p => p.name === "approved");
  assert.equal(field.required, true);
  assert.equal(field.default, false);
  assert.equal(field.noDataExpression, true);
  assert.deepEqual(field.displayOptions.show.operation, ["fetchPage"]);
  let requests = 0;
  for (const approved of [undefined, false, "true", 1]) {
    await assert.rejects(run({ ...good, approved }, {
      httpRequestWithAuthentication: async () => { requests++; return response; }
    }), /Approval/);
  }
  assert.equal(requests, 0);
});
