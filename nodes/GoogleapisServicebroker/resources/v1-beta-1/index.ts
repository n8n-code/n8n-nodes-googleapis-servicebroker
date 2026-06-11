import type { INodeProperties } from 'n8n-workflow';

export const v1Beta1Description: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"v1 Beta 1"
					]
				}
			},
			"options": [
				{
					"name": "Servicebroker Get Iam Policy",
					"value": "Servicebroker Get Iam Policy",
					"action": "Servicebroker Get Iam Policy",
					"description": "Gets the access control policy for a resource.\nReturns an empty policy if the resource exists and does not have a policy\nset.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"resource\"]}}:getIamPolicy"
						}
					}
				},
				{
					"name": "Servicebroker Set Iam Policy",
					"value": "Servicebroker Set Iam Policy",
					"action": "Servicebroker Set Iam Policy",
					"description": "Sets the access control policy on the specified resource. Replaces any\nexisting policy.\n\nCan return Public Errors: NOT_FOUND, INVALID_ARGUMENT and PERMISSION_DENIED",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"resource\"]}}:setIamPolicy"
						}
					}
				},
				{
					"name": "Servicebroker Test Iam Permissions",
					"value": "Servicebroker Test Iam Permissions",
					"action": "Servicebroker Test Iam Permissions",
					"description": "Returns permissions that a caller has on the specified resource.\nIf the resource does not exist, this will return an empty set of\npermissions, not a NOT_FOUND error.\n\nNote: This operation is designed to be used for building permission-aware\nUIs and command-line tools, not for authorization checking. This operation\nmay \"fail open\" without warning.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"resource\"]}}:testIamPermissions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1beta1/{resource}:getIamPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"v1 Beta 1"
					],
					"operation": [
						"Servicebroker Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy is being requested.\nSee the operation documentation for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"v1 Beta 1"
					],
					"operation": [
						"Servicebroker Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Options Requested Policy Version",
			"name": "options-requestedPolicyVersion",
			"description": "Optional. The policy format version to be returned.\n\nValid values are 0, 1, and 3. Requests specifying an invalid value will be\nrejected.\n\nRequests for policies with any conditional bindings must specify version 3.\nPolicies without any conditional bindings may specify any valid value or\nleave the field unset.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "options.requestedPolicyVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"v1 Beta 1"
					],
					"operation": [
						"Servicebroker Get Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{resource}:setIamPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"v1 Beta 1"
					],
					"operation": [
						"Servicebroker Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy is being specified.\nSee the operation documentation for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"v1 Beta 1"
					],
					"operation": [
						"Servicebroker Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "Policy",
			"name": "policy",
			"type": "json",
			"default": "{\n  \"bindings\": [\n    {\n      \"condition\": {},\n      \"members\": [\n        null\n      ]\n    }\n  ]\n}",
			"description": "An Identity and Access Management (IAM) policy, which specifies access\ncontrols for Google Cloud resources.\n\n\nA `Policy` is a collection of `bindings`. A `binding` binds one or more\n`members` to a single `role`. Members can be user accounts, service accounts,\nGoogle groups, and domains (such as G Suite). A `role` is a named list of\npermissions; each `role` can be an IAM predefined role or a user-created\ncustom role.\n\nOptionally, a `binding` can specify a `condition`, which is a logical\nexpression that allows access to a resource only if the expression evaluates\nto `true`. A condition can add constraints based on attributes of the\nrequest, the resource, or both.\n\n**JSON example:**\n\n    {\n      \"bindings\": [\n        {\n          \"role\": \"roles/resourcemanager.organizationAdmin\",\n          \"members\": [\n            \"user:mike@example.com\",\n            \"group:admins@example.com\",\n            \"domain:google.com\",\n            \"serviceAccount:my-project-id@appspot.gserviceaccount.com\"\n          ]\n        },\n        {\n          \"role\": \"roles/resourcemanager.organizationViewer\",\n          \"members\": [\"user:eve@example.com\"],\n          \"condition\": {\n            \"title\": \"expirable access\",\n            \"description\": \"Does not grant access after Sep 2020\",\n            \"expression\": \"request.time < timestamp('2020-10-01T00:00:00.000Z')\",\n          }\n        }\n      ],\n      \"etag\": \"BwWWja0YfJA=\",\n      \"version\": 3\n    }\n\n**YAML example:**\n\n    bindings:\n    - members:\n      - user:mike@example.com\n      - group:admins@example.com\n      - domain:google.com\n      - serviceAccount:my-project-id@appspot.gserviceaccount.com\n      role: roles/resourcemanager.organizationAdmin\n    - members:\n      - user:eve@example.com\n      role: roles/resourcemanager.organizationViewer\n      condition:\n        title: expirable access\n        description: Does not grant access after Sep 2020\n        expression: request.time < timestamp('2020-10-01T00:00:00.000Z')\n    - etag: BwWWja0YfJA=\n    - version: 3\n\nFor a description of IAM and its features, see the\n[IAM documentation](https://cloud.google.com/iam/docs/).",
			"routing": {
				"send": {
					"property": "policy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"v1 Beta 1"
					],
					"operation": [
						"Servicebroker Set Iam Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{resource}:testIamPermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"v1 Beta 1"
					],
					"operation": [
						"Servicebroker Test Iam Permissions"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "REQUIRED: The resource for which the policy detail is being requested.\nSee the operation documentation for the appropriate value for this field.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"v1 Beta 1"
					],
					"operation": [
						"Servicebroker Test Iam Permissions"
					]
				}
			}
		},
		{
			"displayName": "Permissions",
			"name": "permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The set of permissions to check for the `resource`. Permissions with\nwildcards (such as '*' or 'storage.*') are not allowed. For more\ninformation see\n[IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"v1 Beta 1"
					],
					"operation": [
						"Servicebroker Test Iam Permissions"
					]
				}
			}
		},
];
