import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Servicebroker Projects Brokers v2 Service Instances Service Bindings Delete",
					"value": "Servicebroker Projects Brokers v2 Service Instances Service Bindings Delete",
					"action": "Servicebroker Projects Brokers v2 Service Instances Service Bindings Delete",
					"description": "Unbinds from a service instance.\nFor synchronous/asynchronous request details see CreateServiceInstance\nmethod.\nIf binding does not exist HTTP 410 status will be returned.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Servicebroker Projects Brokers v2 Service Instances Service Bindings Get",
					"value": "Servicebroker Projects Brokers v2 Service Instances Service Bindings Get",
					"action": "Servicebroker Projects Brokers v2 Service Instances Service Bindings Get",
					"description": "GetBinding returns the binding information.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Servicebroker Projects Brokers v2 Service Instances Patch",
					"value": "Servicebroker Projects Brokers v2 Service Instances Patch",
					"action": "Servicebroker Projects Brokers v2 Service Instances Patch",
					"description": "Updates an existing service instance.\nSee CreateServiceInstance for possible response codes.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Servicebroker Projects Brokers v2 Service Instances Service Bindings Get Last Operation",
					"value": "Servicebroker Projects Brokers v2 Service Instances Service Bindings Get Last Operation",
					"action": "Servicebroker Projects Brokers v2 Service Instances Service Bindings Get Last Operation",
					"description": "Returns the state of the last operation for the binding.\nOnly last (or current) operation can be polled.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"name\"]}}/last_operation"
						}
					}
				},
				{
					"name": "Servicebroker Projects Brokers Instances Bindings List",
					"value": "Servicebroker Projects Brokers Instances Bindings List",
					"action": "Servicebroker Projects Brokers Instances Bindings List",
					"description": "Lists all the bindings in the instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/bindings"
						}
					}
				},
				{
					"name": "Servicebroker Projects Brokers List",
					"value": "Servicebroker Projects Brokers List",
					"action": "Servicebroker Projects Brokers List",
					"description": "ListBrokers lists brokers.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/brokers"
						}
					}
				},
				{
					"name": "Servicebroker Projects Brokers Create",
					"value": "Servicebroker Projects Brokers Create",
					"action": "Servicebroker Projects Brokers Create",
					"description": "CreateBroker creates a Broker.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/brokers"
						}
					}
				},
				{
					"name": "Servicebroker Projects Brokers Instances List",
					"value": "Servicebroker Projects Brokers Instances List",
					"action": "Servicebroker Projects Brokers Instances List",
					"description": "Lists all the instances in the brokers\nThis API is an extension and not part of the OSB spec.\nHence the path is a standard Google API URL.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/instances"
						}
					}
				},
				{
					"name": "Servicebroker Projects Brokers v2 Service Instances Service Bindings Create",
					"value": "Servicebroker Projects Brokers v2 Service Instances Service Bindings Create",
					"action": "Servicebroker Projects Brokers v2 Service Instances Service Bindings Create",
					"description": "CreateBinding generates a service binding to an existing service instance.\nSee ProviServiceInstance for async operation details.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/service_bindings/{{$parameter[\"binding_id\"]}}"
						}
					}
				},
				{
					"name": "Servicebroker Projects Brokers v2 Catalog List",
					"value": "Servicebroker Projects Brokers v2 Catalog List",
					"action": "Servicebroker Projects Brokers v2 Catalog List",
					"description": "Lists all the Services registered with this broker for consumption for\ngiven service registry broker, which contains an set of services.\nNote, that Service producer API is separate from Broker API.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/v2/catalog"
						}
					}
				},
				{
					"name": "Servicebroker Projects Brokers v2 Service Instances Create",
					"value": "Servicebroker Projects Brokers v2 Service Instances Create",
					"action": "Servicebroker Projects Brokers v2 Service Instances Create",
					"description": "Provisions a service instance.\nIf `request.accepts_incomplete` is false and Broker cannot execute request\nsynchronously HTTP 422 error will be returned along with\nFAILED_PRECONDITION status.\nIf `request.accepts_incomplete` is true and the Broker decides to execute\nresource asynchronously then HTTP 202 response code will be returned and a\nvalid polling operation in the response will be included.\nIf Broker executes the request synchronously and it succeeds HTTP 201\nresponse will be furnished.\nIf identical instance exists, then HTTP 200 response will be returned.\nIf an instance with identical ID but mismatching parameters exists, then\nHTTP 409 status code will be returned.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1beta1/{{$parameter[\"parent\"]}}/v2/service_instances/{{$parameter[\"instance_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v1beta1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Delete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Name must match\n`projects/[PROJECT_ID]/brokers/[BROKER_ID]/`\n`v2/service_instances/[INSTANCE_ID]/service_bindings/[BINDING_ID]`\nor\n`projects/[PROJECT_ID]/brokers/[BROKER_ID]/`\n`/instances/[INSTANCE_ID]/bindings/[BINDING_ID]`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Delete"
					]
				}
			}
		},
		{
			"displayName": "Accepts Incomplete",
			"name": "acceptsIncomplete",
			"description": "See CreateServiceInstanceRequest for details.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "acceptsIncomplete",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Delete"
					]
				}
			}
		},
		{
			"displayName": "Plan ID",
			"name": "planId",
			"description": "The plan id of the service instance.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "planId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Delete"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "serviceId",
			"description": "Additional query parameter hints.\nThe service id of the service instance.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "serviceId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Get"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Name must match\n`projects/[PROJECT_ID]/brokers/[BROKER_ID]/v2/service_instances/[INSTANCE_ID]/service_bindings`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Get"
					]
				}
			}
		},
		{
			"displayName": "Plan ID",
			"name": "planId",
			"description": "Plan id.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "planId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Get"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "serviceId",
			"description": "Service id.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "serviceId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1beta1/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Name must match\n`projects/[PROJECT_ID]/brokers/[BROKER_ID]/v2/service_instances/[INSTANCE_ID]`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Accepts Incomplete",
			"name": "acceptsIncomplete",
			"description": "See CreateServiceInstanceRequest for details.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "acceptsIncomplete",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Context",
			"name": "context",
			"type": "json",
			"default": "{}",
			"description": "Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.",
			"routing": {
				"send": {
					"property": "context",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. Timestamp for when the instance was created.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deploymentName",
			"type": "string",
			"default": "",
			"description": "Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,",
			"routing": {
				"send": {
					"property": "deploymentName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "To return errors when GetInstance call is done via HTTP to be unified with\nother methods.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Instance ID",
			"name": "instance_id",
			"type": "string",
			"default": "",
			"description": "The id of the service instance. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.",
			"routing": {
				"send": {
					"property": "instance_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Organization Guid",
			"name": "organization_guid",
			"type": "string",
			"default": "",
			"description": "The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.",
			"routing": {
				"send": {
					"property": "organization_guid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "parameters",
			"type": "json",
			"default": "{}",
			"description": "Configuration options for the service instance.\nParameters is JSON object serialized to string.",
			"routing": {
				"send": {
					"property": "parameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Plan ID",
			"name": "plan_id",
			"type": "string",
			"default": "",
			"description": "The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.",
			"routing": {
				"send": {
					"property": "plan_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Previous Values",
			"name": "previous_values",
			"type": "json",
			"default": "{}",
			"description": "Used only in UpdateServiceInstance request to optionally specify previous\nfields.",
			"routing": {
				"send": {
					"property": "previous_values",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"type": "string",
			"default": "",
			"description": "The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.",
			"routing": {
				"send": {
					"property": "service_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Space Guid",
			"name": "space_guid",
			"type": "string",
			"default": "",
			"description": "The identifier for the project space within the platform organization.\nRequired.",
			"routing": {
				"send": {
					"property": "space_guid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{name}/last_operation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Get Last Operation"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Name must match\n`projects/[PROJECT_ID]/brokers/[BROKER_ID]/v2/service_instances/[INSTANCE_ID]/service_binding/[BINDING_ID]`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Get Last Operation"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "operation",
			"description": "If `operation` was returned during mutation operation, this field must be\npopulated with the provided value.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "operation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Get Last Operation"
					]
				}
			}
		},
		{
			"displayName": "Plan ID",
			"name": "planId",
			"description": "Plan id.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "planId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Get Last Operation"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "serviceId",
			"description": "Service id.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "serviceId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Get Last Operation"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{parent}/bindings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers Instances Bindings List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Parent must match\n`projects/[PROJECT_ID]/brokers/[BROKER_ID]/` +\n`v2/service_instances/[INSTANCE_ID]`\nor\n`projects/[PROJECT_ID]/brokers/[BROKER_ID]/instances/[INSTANCE_ID]`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers Instances Bindings List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Specifies the number of results to return per page. If there are fewer\nelements than the specified number, returns all elements.\nOptional. Acceptable values are 0 to 200, inclusive. (Default: 100)",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers Instances Bindings List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Specifies a page token to use. Set `pageToken` to a `nextPageToken`\nreturned by a previous list request to get the next page of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers Instances Bindings List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{parent}/brokers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Parent must match `projects/[PROJECT_ID]/brokers`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Specifies the number of results to return per page. If there are fewer\nelements than the specified number, returns all elements.\nOptional. Acceptable values are 0 to 200, inclusive. (Default: 100)",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Specifies a page token to use. Set `pageToken` to a `nextPageToken`\nreturned by a previous list request to get the next page of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1beta1/{parent}/brokers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "The project in which to create broker.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. Timestamp for when the broker was created.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Name of the broker in the format:\n<projects>/<project-id>/brokers/<broker>.\nThis allows for multiple brokers per project which can be used to\nenable having custom brokers per GKE cluster, for example.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers Create"
					]
				}
			}
		},
		{
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "",
			"description": "User friendly title of the broker.\nLimited to 1024 characters. Requests with longer titles will be rejected.",
			"routing": {
				"send": {
					"property": "title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers Create"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "Output only. URL of the broker OSB-compliant endpoint, for example:\nhttps://servicebroker.googleapis.com/projects/<project>/brokers/<broker>",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{parent}/instances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers Instances List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Parent must match `projects/[PROJECT_ID]/brokers/[BROKER_ID]`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers Instances List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Specifies the number of results to return per page. If there are fewer\nelements than the specified number, returns all elements.\nOptional. Acceptable values are 0 to 200, inclusive. (Default: 100)",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers Instances List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Specifies a page token to use. Set `pageToken` to a `nextPageToken`\nreturned by a previous list request to get the next page of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers Instances List"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1beta1/{parent}/service_bindings/{binding_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "The GCP container.\nMust match\n`projects/[PROJECT_ID]/brokers/[BROKER_ID]/v2/service_instances/[INSTANCE_ID]`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Create"
					]
				}
			}
		},
		{
			"displayName": "Binding ID",
			"name": "binding_id",
			"required": true,
			"description": "The id of the binding. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Create"
					]
				}
			}
		},
		{
			"displayName": "Accepts Incomplete",
			"name": "acceptsIncomplete",
			"description": "See CreateServiceInstanceRequest for details.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "acceptsIncomplete",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Create"
					]
				}
			}
		},
		{
			"displayName": "Bind Resource",
			"name": "bind_resource",
			"type": "json",
			"default": "{}",
			"description": "A JSON object that contains data for platform resources associated with\nthe binding to be created.",
			"routing": {
				"send": {
					"property": "bind_resource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Create"
					]
				}
			}
		},
		{
			"displayName": "Binding ID",
			"name": "binding_id",
			"type": "string",
			"default": "",
			"description": "The id of the binding. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.",
			"routing": {
				"send": {
					"property": "binding_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. Timestamp for when the binding was created.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Create"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deploymentName",
			"type": "string",
			"default": "",
			"description": "Output only. String containing the Deployment Manager deployment name that was created\nfor this binding,",
			"routing": {
				"send": {
					"property": "deploymentName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Create"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "parameters",
			"type": "json",
			"default": "{}",
			"description": "Configuration options for the service binding.",
			"routing": {
				"send": {
					"property": "parameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Create"
					]
				}
			}
		},
		{
			"displayName": "Plan ID",
			"name": "plan_id",
			"type": "string",
			"default": "",
			"description": "The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.",
			"routing": {
				"send": {
					"property": "plan_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Create"
					]
				}
			}
		},
		{
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "Output only. The resource name of the binding, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id/bindings/binding_id.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Create"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"type": "string",
			"default": "",
			"description": "The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.",
			"routing": {
				"send": {
					"property": "service_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Service Bindings Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v1beta1/{parent}/v2/catalog",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Catalog List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Parent must match `projects/[PROJECT_ID]/brokers/[BROKER_ID]`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Catalog List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "Specifies the number of results to return per page. If there are fewer\nelements than the specified number, returns all elements.\nOptional. If unset or 0, all the results will be returned.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Catalog List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Specifies a page token to use. Set `pageToken` to a `nextPageToken`\nreturned by a previous list request to get the next page of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Catalog List"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1beta1/{parent}/v2/service_instances/{instance_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Parent must match `projects/[PROJECT_ID]/brokers/[BROKER_ID]`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Instance ID",
			"name": "instance_id",
			"required": true,
			"description": "The id of the service instance. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Accepts Incomplete",
			"name": "acceptsIncomplete",
			"description": "Value indicating that API client supports asynchronous operations. If\nBroker cannot execute the request synchronously HTTP 422 code will be\nreturned to HTTP clients along with FAILED_PRECONDITION error.\nIf true and broker will execute request asynchronously 202 HTTP code will\nbe returned.\nThis broker always requires this to be true as all mutator operations are\nasynchronous.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "acceptsIncomplete",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Context",
			"name": "context",
			"type": "json",
			"default": "{}",
			"description": "Platform specific contextual information under which the service instance\nis to be provisioned. This replaces organization_guid and space_guid.\nBut can also contain anything.\nCurrently only used for logging context information.",
			"routing": {
				"send": {
					"property": "context",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. Timestamp for when the instance was created.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deploymentName",
			"type": "string",
			"default": "",
			"description": "Output only. String containing the Deployment Manager deployment name that was created\nfor this instance,",
			"routing": {
				"send": {
					"property": "deploymentName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "To return errors when GetInstance call is done via HTTP to be unified with\nother methods.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Instance ID",
			"name": "instance_id",
			"type": "string",
			"default": "",
			"description": "The id of the service instance. Must be unique within GCP project.\nMaximum length is 64, GUID recommended.\nRequired.",
			"routing": {
				"send": {
					"property": "instance_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Organization Guid",
			"name": "organization_guid",
			"type": "string",
			"default": "",
			"description": "The platform GUID for the organization under which the service is to be\nprovisioned.\nRequired.",
			"routing": {
				"send": {
					"property": "organization_guid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "parameters",
			"type": "json",
			"default": "{}",
			"description": "Configuration options for the service instance.\nParameters is JSON object serialized to string.",
			"routing": {
				"send": {
					"property": "parameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Plan ID",
			"name": "plan_id",
			"type": "string",
			"default": "",
			"description": "The ID of the plan. See `Service` and `Plan` resources for details.\nMaximum length is 64, GUID recommended.\nRequired.",
			"routing": {
				"send": {
					"property": "plan_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Previous Values",
			"name": "previous_values",
			"type": "json",
			"default": "{}",
			"description": "Used only in UpdateServiceInstance request to optionally specify previous\nfields.",
			"routing": {
				"send": {
					"property": "previous_values",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "Output only. The resource name of the instance, e.g.\nprojects/project_id/brokers/broker_id/service_instances/instance_id",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"type": "string",
			"default": "",
			"description": "The id of the service. Must be a valid identifier of a service\ncontained in the list from a `ListServices()` call.\nMaximum length is 64, GUID recommended.\nRequired.",
			"routing": {
				"send": {
					"property": "service_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
		{
			"displayName": "Space Guid",
			"name": "space_guid",
			"type": "string",
			"default": "",
			"description": "The identifier for the project space within the platform organization.\nRequired.",
			"routing": {
				"send": {
					"property": "space_guid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Servicebroker Projects Brokers v2 Service Instances Create"
					]
				}
			}
		},
];
