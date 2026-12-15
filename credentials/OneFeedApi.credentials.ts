import type {
  ICredentialTestRequest,
  ICredentialType,
  INodeProperties,
  IAuthenticateGeneric,
} from "n8n-workflow";
export class OneFeedApi implements ICredentialType {
  name = "oneFeedApi";
  icon = {
    light: "file:../nodes/OneFeedApi/onefeed.svg",
    dark: "file:../nodes/OneFeedApi/onefeed.svg",
  } as const;
  test: ICredentialTestRequest = {
    request: {
      baseURL: "https://onefeedapi.com",
      url: "/v1/account",
      method: "GET",
      disableFollowRedirect: true,
    },
  };
  displayName = "OneFeedAPI API";
  documentationUrl = "https://onefeedapi.com/docs/";
  properties: INodeProperties[] = [
    {
      displayName: "API Key",
      name: "apiKey",
      type: "string",
      typeOptions: { password: true },
      default: "",
      required: true,
    },
  ];
  authenticate: IAuthenticateGeneric = {
    type: "generic",
    properties: {
      headers: { Authorization: "=Bearer {{$credentials.apiKey}}" },
    },
  };
}
