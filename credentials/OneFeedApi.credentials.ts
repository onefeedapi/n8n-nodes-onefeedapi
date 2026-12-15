import type { ICredentialType, INodeProperties, IAuthenticateGeneric } from 'n8n-workflow';
export class OneFeedApi implements ICredentialType {
 name = 'oneFeedApi';
 displayName = 'OneFeedAPI';
 documentationUrl = 'https://onefeedapi.com/docs/';
 properties: INodeProperties[] = [{displayName:'API Key',name:'apiKey',type:'string',typeOptions:{password:true},default:'',required:true}];
 authenticate: IAuthenticateGeneric = {type:'generic',properties:{headers:{Authorization:'=Bearer {{$credentials.apiKey}}'}}};
}
