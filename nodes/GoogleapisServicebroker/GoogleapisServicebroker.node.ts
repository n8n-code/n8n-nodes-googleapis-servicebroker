import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { projectsDescription } from './resources/projects';
import { v1Beta1Description } from './resources/v1-beta-1';

export class GoogleapisServicebroker implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Servicebroker',
		name: 'N8nDevGoogleapisServicebroker',
		icon: { light: 'file:./googleapis-servicebroker.png', dark: 'file:./googleapis-servicebroker.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Google Cloud Platform Service Broker API provides Google hosted',
		defaults: { name: 'Googleapis Servicebroker' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisServicebrokerApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Projects",
					"value": "Projects",
					"description": ""
				},
				{
					"name": "v1 Beta 1",
					"value": "v1 Beta 1",
					"description": ""
				}
			],
			"default": ""
		},
		...projectsDescription,
		...v1Beta1Description
		],
	};
}
