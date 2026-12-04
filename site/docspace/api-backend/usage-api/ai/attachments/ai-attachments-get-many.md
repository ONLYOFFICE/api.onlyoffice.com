# aiAttachmentsGetMany

> List aiAttachmentsGetMany(AiAttachmentsGetManyRequest)

`POST /api/2.0/ai/attachments/get-many`

Get many

Returns several attachments in one call, aligned by position with the `ids` that were sent, so the answer can be zipped straight onto the request. An ID that no longer exists leaves its slot empty rather than shortening the list, which is how a caller tells which of them are gone. `ids` has to be present and non-empty - an empty batch is rejected rather than answered with an empty list - and names at most 100 attachments. Nothing is changed by the call.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiAttachmentsGetManyRequest** | body | **List** | The IDs of the attachments to read, as a bare JSON array of strings. The answer is aligned with this array by position. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/attachments/get-many" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '[
    "55555555-5555-5555-5555-555555555555",
    "66666666-6666-6666-6666-666666666666"
  ]'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify([
  "55555555-5555-5555-5555-555555555555",
  "66666666-6666-6666-6666-666666666666"
]);

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/attachments/get-many", requestOptions)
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

var api = new AttachmentsApi(config);

var body = new List<string> { "55555555-5555-5555-5555-555555555555", "66666666-6666-6666-6666-666666666666" };

var result = await api.AiAttachmentsGetManyAsync(aiAttachmentsGetManyRequest: body);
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

	body := []string{"55555555-5555-5555-5555-555555555555", "66666666-6666-6666-6666-666666666666"}

	result, _, err := client.AIAttachmentsAPI.
		AiAttachmentsGetMany(ctx).
		AiAttachmentsGetManyRequest(body).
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
from docspace_api_sdk.api.ai.attachments_api import AttachmentsApi

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = AttachmentsApi(api_client)

    body = ["55555555-5555-5555-5555-555555555555", "66666666-6666-6666-6666-666666666666"]

    result = api.ai_attachments_get_many(ai_attachments_get_many_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.AttachmentsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.Arrays;
import java.util.List;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        AttachmentsApi api = new AttachmentsApi(apiClient);

        List<String> body = Arrays.asList("55555555-5555-5555-5555-555555555555", "66666666-6666-6666-6666-666666666666");

        List<AiAttachment> result = api.aiAttachmentsGetMany(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIAttachmentsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIAttachmentsApi::class.java)

    val body = listOf("55555555-5555-5555-5555-555555555555", "66666666-6666-6666-6666-666666666666")

    val response = api.aiAttachmentsGetMany(aiAttachmentsGetManyRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\AttachmentsApi;
use OpenAPI\Client\Configuration;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new AttachmentsApi(null, $config);

$body = ["55555555-5555-5555-5555-555555555555", "66666666-6666-6666-6666-666666666666"];

$result = $api->aiAttachmentsGetMany(ai_attachments_get_many_request: $body);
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

api = DocspaceApiSdk::AI::AttachmentsApi.new

body = ['55555555-5555-5555-5555-555555555555', '66666666-6666-6666-6666-666666666666']

result = api.ai_attachments_get_many(body)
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

let body: [String] = ["55555555-5555-5555-5555-555555555555", "66666666-6666-6666-6666-666666666666"]

let result = try await AIAttachmentsApi.aiAttachmentsGetMany(
    aiAttachmentsGetManyRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { AttachmentsApi, Configuration } from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new AttachmentsApi(config);

    const body: Array<string> = ["55555555-5555-5555-5555-555555555555", "66666666-6666-6666-6666-666666666666"];

    const response = await api.aiAttachmentsGetMany({
        aiAttachmentsGetManyRequest: body,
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
| **200** | The attachments, aligned by position with the IDs that were sent. A missing one leaves its slot empty. | [**List**](../../models/ai-attachment.md) | - |
| **400** | The list of attachment IDs is malformed or names more than 100 attachments. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**List**](../../models/ai-attachment.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
