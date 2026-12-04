# aiPromptsImportBundle

> AiImportResult aiPromptsImportBundle(AiPromptsImportBundleRequest)

`POST /api/2.0/ai/prompts/import-bundle`

Import bundle

Writes a bundle produced by `GET api/2.0/ai/prompts/export` back into the caller's library. `mode` decides how: `replace` deletes the current prompts and folders before writing, and `merge` writes the bundle on top of what is already there. The bundle's shape - version 1, `folders` and `prompts` arrays of objects with string ids, names and texts - and the folder references inside it are validated before anything is written, so a corrupt bundle is rejected whole rather than applied halfway: 400 with the refusals in `errors`, or 409 when every refusal is a name that already exists in the library. `replace` is destructive and cannot be undone - export first if the current library matters.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiPromptsImportBundleRequest** | body | [**AiPromptsImportBundleRequest**](../../models/ai-prompts-import-bundle-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/prompts/import-bundle" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "bundle": {
      "version": 1,
      "folders": [],
      "prompts": []
    }
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "bundle": {
    "version": 1,
    "folders": [],
    "prompts": []
  }
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/prompts/import-bundle", requestOptions)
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

var api = new PromptsApi(config);

var body = new AiPromptsImportBundleRequest(
    bundle: new AiPromptBundle(version: 1, folders: new List<AiPromptFolder> {  }, prompts: new List<AiPrompt> {  }));

var result = await api.AiPromptsImportBundleAsync(aiPromptsImportBundleRequest: body);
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

	body := docspace_api_sdk.NewAiPromptsImportBundleRequest(
		*docspace_api_sdk.NewAiPromptBundle(1, []docspace_api_sdk.AiPromptFolder{}, []docspace_api_sdk.AiPrompt{}),
	)

	result, _, err := client.AIPromptsAPI.
		AiPromptsImportBundle(ctx).
		AiPromptsImportBundleRequest(*body).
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
from docspace_api_sdk.api.ai.prompts_api import PromptsApi
from docspace_api_sdk.models import (
    AiPromptBundle,
    AiPromptsImportBundleRequest,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = PromptsApi(api_client)

    body = AiPromptsImportBundleRequest(bundle=AiPromptBundle(version=1, folders=[], prompts=[]))

    result = api.ai_prompts_import_bundle(ai_prompts_import_bundle_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.PromptsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.ArrayList;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        PromptsApi api = new PromptsApi(apiClient);

        AiPromptsImportBundleRequest body = new AiPromptsImportBundleRequest()
                .bundle(new AiPromptBundle().version(1).folders(new ArrayList<>()).prompts(new ArrayList<>()));

        AiImportResult result = api.aiPromptsImportBundle(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIPromptsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiPromptBundle
import onlyoffice.docspace.api.sdk.models.AiPromptsImportBundleRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIPromptsApi::class.java)

    val body = AiPromptsImportBundleRequest(
        bundle = AiPromptBundle(version = 1, folders = emptyList(), prompts = emptyList())
    )

    val response = api.aiPromptsImportBundle(aiPromptsImportBundleRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\PromptsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\AiPromptBundle;
use OpenAPI\Client\Model\AiPromptsImportBundleRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new PromptsApi(null, $config);

$body = (new AiPromptsImportBundleRequest())
    ->setBundle((new AiPromptBundle())->setVersion(1)->setFolders([])->setPrompts([]));

$result = $api->aiPromptsImportBundle(ai_prompts_import_bundle_request: $body);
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

api = DocspaceApiSdk::AI::PromptsApi.new

body = DocspaceApiSdk::AiPromptsImportBundleRequest.new(
  bundle: DocspaceApiSdk::AiPromptBundle.new(version: 1, folders: [], prompts: [])
)

result = api.ai_prompts_import_bundle(body)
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

let body = AiPromptsImportBundleRequest(
    bundle: AiPromptBundle(version: 1, folders: [], prompts: [])
)

let result = try await AIPromptsApi.aiPromptsImportBundle(
    aiPromptsImportBundleRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiPromptsImportBundleRequest,
    Configuration,
    PromptsApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PromptsApi(config);

    const body: AiPromptsImportBundleRequest = {
        bundle: { version: 1, folders: [], prompts: [] },
    };

    const response = await api.aiPromptsImportBundle({
        aiPromptsImportBundleRequest: body,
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
| **200** | Whether the bundle was written, how many prompts it imported, and what was refused. | [**AiImportResult**](../../models/ai-import-result.md) | - |
| **400** | The bundle is malformed, references a folder it does not carry, holds an empty entry or two entries of the same name, or `mode` is unknown. A body that is not valid JSON is refused with 400 as well. | [**aiPromptsImportBundle_400_response**](../../models/ai-prompts-import-bundle-400-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **409** | Every refused entry is a name that already exists in the library (`merge` only). | [**AiImportResult**](../../models/ai-import-result.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**AiImportResult**](../../models/ai-import-result.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
