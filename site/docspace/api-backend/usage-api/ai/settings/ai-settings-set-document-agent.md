# aiSettingsSetDocumentAgent

> aiSettingsSetDocumentAgent_200_response aiSettingsSetDocumentAgent(AiSettingsSetDocumentAgentRequest)

`PUT /api/2.0/ai/document-agent/settings`

Set the document agent settings

Replaces the portal's document agent settings and returns the stored result. The whole object is required, every field as `GET api/2.0/ai/document-agent/settings` returns it; a limit above the agent's ceiling, an unknown reasoning level or a missing field is rejected rather than coerced. The DocSpace AI service stores them and checks the rest: the profile has to exist, and the log folder has to be a portal folder (not a third-party one, not in the trash) the caller may create files in. Only a portal administrator may write.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiSettingsSetDocumentAgentRequest** | body | **Map** | The portal's document agent settings, every field required. Read the current one with `GET api/2.0/ai/document-agent/settings` and send it back changed. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/ai/document-agent/settings" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "enabled": true,
    "profileId": null,
    "reasoning": "default",
    "maxToolCalls": 150,
    "maxFileBytes": 33554432,
    "taskLog": false,
    "taskLogFolderId": null
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "enabled": true,
  "profileId": null,
  "reasoning": "default",
  "maxToolCalls": 150,
  "maxFileBytes": 33554432,
  "taskLog": false,
  "taskLogFolderId": null
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/document-agent/settings", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.AI;
using DocSpace.API.SDK.Client;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new SettingsApi(config);

var body = new Dictionary<string, Object> { ["enabled"] = true, ["profileId"] = null, ["reasoning"] = "default", ["maxToolCalls"] = 150, ["maxFileBytes"] = 33554432, ["taskLog"] = false, ["taskLogFolderId"] = null };

var result = await api.AiSettingsSetDocumentAgentAsync(aiSettingsSetDocumentAgentRequest: body);
Console.WriteLine(result);
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import (
	"context"
	"encoding/json"
	"fmt"
	"log"

	docspace_api_sdk "github.com/ONLYOFFICE/docspace-api-sdk-go/v4"
)

func main() {
	cfg := docspace_api_sdk.NewConfiguration()
	cfg.Servers = docspace_api_sdk.ServerConfigurations{
		{URL: "https://yourportal.onlyoffice.com"},
	}

	client := docspace_api_sdk.NewAPIClient(cfg)
	ctx := context.WithValue(context.Background(), docspace_api_sdk.ContextAccessToken, "YOUR_API_KEY")

	var enabled interface{} = true
	var profileId interface{} = nil
	var reasoning interface{} = "default"
	var maxToolCalls interface{} = 150
	var maxFileBytes interface{} = 33554432
	var taskLog interface{} = false
	var taskLogFolderId interface{} = nil
	body := map[string]*interface{}{"enabled": &enabled, "profileId": &profileId, "reasoning": &reasoning, "maxToolCalls": &maxToolCalls, "maxFileBytes": &maxFileBytes, "taskLog": &taskLog, "taskLogFolderId": &taskLogFolderId}

	result, _, err := client.AISettingsAPI.
		AiSettingsSetDocumentAgent(ctx).
		AiSettingsSetDocumentAgentRequest(body).
		Execute()
	if err != nil {
		log.Fatal(err)
	}

	out, err := json.MarshalIndent(result, "", "  ")
	if err != nil {
		log.Fatal(err)
	}

	fmt.Println(string(out))
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.ai.settings_api import SettingsApi

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = SettingsApi(api_client)

    body = {"enabled": True, "profileId": None, "reasoning": "default", "maxToolCalls": 150, "maxFileBytes": 33554432, "taskLog": False, "taskLogFolderId": None}

    result = api.ai_settings_set_document_agent(ai_settings_set_document_agent_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.SettingsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.HashMap;
import java.util.Map;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        SettingsApi api = new SettingsApi(apiClient);

        Map<String, Object> body = new HashMap<>();
        body.put("enabled", true);
        body.put("profileId", null);
        body.put("reasoning", "default");
        body.put("maxToolCalls", 150);
        body.put("maxFileBytes", 33554432);
        body.put("taskLog", false);
        body.put("taskLogFolderId", null);

        AiSettingsSetDocumentAgent200Response result = api.aiSettingsSetDocumentAgent(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AISettingsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AISettingsApi::class.java)

    val body = mapOf("enabled" to true, "profileId" to null, "reasoning" to "default", "maxToolCalls" to 150, "maxFileBytes" to 33554432, "taskLog" to false, "taskLogFolderId" to null)

    val response = api.aiSettingsSetDocumentAgent(aiSettingsSetDocumentAgentRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\SettingsApi;
use OpenAPI\Client\Configuration;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new SettingsApi(null, $config);

$body = ["enabled" => true, "profileId" => null, "reasoning" => "default", "maxToolCalls" => 150, "maxFileBytes" => 33554432, "taskLog" => false, "taskLogFolderId" => null];

$result = $api->aiSettingsSetDocumentAgent(ai_settings_set_document_agent_request: $body);
print_r($result);
```

</TabItem>
<TabItem value="ruby" label="Ruby">

```ruby
require 'docspace-api-sdk'

DocspaceApiSdk.configure do |config|
  config.scheme = 'https'
  config.host = 'yourportal.onlyoffice.com'
  config.access_token = 'YOUR_API_KEY'
end

api = DocspaceApiSdk::AI::SettingsApi.new

body = { 'enabled' => true, 'profileId' => nil, 'reasoning' => 'default', 'maxToolCalls' => 150, 'maxFileBytes' => 33554432, 'taskLog' => false, 'taskLogFolderId' => nil }

result = api.ai_settings_set_document_agent(body)
p result
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let body: [String: JSONValue?] = ["enabled": true, "profileId": nil, "reasoning": "default", "maxToolCalls": 150, "maxFileBytes": 33554432, "taskLog": false, "taskLogFolderId": nil]

let result = try await AISettingsApi.aiSettingsSetDocumentAgent(
    aiSettingsSetDocumentAgentRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { Configuration, SettingsApi } from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new SettingsApi(config);

    const body: { [key: string]: any | null; } = {
        "enabled": true,
        "profileId": null,
        "reasoning": "default",
        "maxToolCalls": 150,
        "maxFileBytes": 33554432,
        "taskLog": false,
        "taskLogFolderId": null,
    };

    const response = await api.aiSettingsSetDocumentAgent({
        aiSettingsSetDocumentAgentRequest: body,
    });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Success. | [**aiSettingsSetDocumentAgent_200_response**](../../models/ai-settings-set-document-agent-200-response.md) | - |
| **400** | A field is missing, has the wrong type, or a limit is above the agent's ceiling. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | The caller is not a portal administrator, or may not create files in the log folder. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **404** | The log folder does not exist or is in the trash. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**aiSettingsSetDocumentAgent_200_response**](../../models/ai-settings-set-document-agent-200-response.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
