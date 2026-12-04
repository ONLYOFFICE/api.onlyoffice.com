# aiExportTextToDocx

> aiExportTextToDocx_202_response aiExportTextToDocx(AiExportTextToDocxRequest)

`POST /api/2.0/ai/text-to-docx`

Start markdown export

Queues a markdown export and answers 202 as soon as the job is accepted, without waiting for it. `title`, `content` and `folderId` are all required, and a `content` of only whitespace counts as missing even though it is not empty. `format` is optional and selects the output - `Docx` (the default), `Pdf`, or `Md`, which stores the markdown verbatim instead of converting it. The conversion runs in the AI worker, which saves the .docx into the target folder, so there is nothing to poll here: completion arrives as the ordinary folder-modified socket event. This route accepts a body of up to 15 MB rather than the 100 KB the rest of the API allows, because a whole thread transcript is sent in one request.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiExportTextToDocxRequest** | body | [**AiExportTextToDocxRequest**](../../models/ai-export-text-to-docx-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/text-to-docx" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "YOUR_TITLE",
    "content": "YOUR_CONTENT",
    "folderId": "YOUR_FOLDER_ID"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "title": "YOUR_TITLE",
  "content": "YOUR_CONTENT",
  "folderId": "YOUR_FOLDER_ID"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/text-to-docx", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.AI;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new ExportApi(config);

var body = new AiExportTextToDocxRequest(
    title: "YOUR_TITLE",
    content: "YOUR_CONTENT",
    folderId: new AiExportTextToDocxRequestFolderId(0m));

var result = await api.AiExportTextToDocxAsync(aiExportTextToDocxRequest: body);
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

	body := docspace_api_sdk.NewAiExportTextToDocxRequest(
		"YOUR_TITLE",
		"YOUR_CONTENT",
		docspace_api_sdk.AiExportTextToDocxRequestFolderId{Float32: docspace_api_sdk.PtrFloat32(0)},
	)

	result, _, err := client.AIExportAPI.
		AiExportTextToDocx(ctx).
		AiExportTextToDocxRequest(*body).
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
from docspace_api_sdk.api.ai.export_api import ExportApi
from docspace_api_sdk.models import (
    AiExportTextToDocxRequest,
    AiExportTextToDocxRequestFolderId,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ExportApi(api_client)

    body = AiExportTextToDocxRequest(
        title="YOUR_TITLE",
        content="YOUR_CONTENT",
        folder_id=AiExportTextToDocxRequestFolderId(0),
    )

    result = api.ai_export_text_to_docx(ai_export_text_to_docx_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.ExportApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        ExportApi api = new ExportApi(apiClient);

        AiExportTextToDocxRequest body = new AiExportTextToDocxRequest()
                .title("YOUR_TITLE")
                .content("YOUR_CONTENT")
                .folderId(new AiExportTextToDocxRequestFolderId());

        AiExportTextToDocx202Response result = api.aiExportTextToDocx(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIExportApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiExportTextToDocxRequest
import onlyoffice.docspace.api.sdk.models.AiExportTextToDocxRequestFolderId

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIExportApi::class.java)

    val body = AiExportTextToDocxRequest(
        title = "YOUR_TITLE",
        content = "YOUR_CONTENT",
        folderId = AiExportTextToDocxRequestFolderId()
    )

    val response = api.aiExportTextToDocx(aiExportTextToDocxRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\ExportApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\AiExportTextToDocxRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ExportApi(null, $config);

$body = (new AiExportTextToDocxRequest())
    ->setTitle("YOUR_TITLE")
    ->setContent("YOUR_CONTENT")
    ->setFolderId(0);

$result = $api->aiExportTextToDocx(ai_export_text_to_docx_request: $body);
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

api = DocspaceApiSdk::AI::ExportApi.new

body = DocspaceApiSdk::AiExportTextToDocxRequest.new(title: 'YOUR_TITLE', content: 'YOUR_CONTENT', folder_id: 0.0)

result = api.ai_export_text_to_docx(body)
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

let body = AiExportTextToDocxRequest(
    title: "YOUR_TITLE",
    content: "YOUR_CONTENT",
    folderId: AiExportTextToDocxRequestFolderId.typeDouble(0)
)

let result = try await AIExportApi.aiExportTextToDocx(
    aiExportTextToDocxRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiExportTextToDocxRequest,
    Configuration,
    ExportApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new ExportApi(config);

    const body: AiExportTextToDocxRequest = {
        title: "YOUR_TITLE",
        content: "YOUR_CONTENT",
        folderId: 0,
    };

    const response = await api.aiExportTextToDocx({ aiExportTextToDocxRequest: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **202** | Confirms the export was queued. The file arrives in the target folder later, announced by a folder-modified socket event. | [**aiExportTextToDocx_202_response**](../../models/ai-export-text-to-docx-202-response.md) | - |
| **400** | `title`, `content` or `folderId` is missing, or `format` is not one of `Docx`, `Pdf`, `Md`. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The transcript is larger than 15 MB, this route's own parser limit. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**aiExportTextToDocx_202_response**](../../models/ai-export-text-to-docx-202-response.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
