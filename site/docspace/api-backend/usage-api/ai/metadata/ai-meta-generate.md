# aiMetaGenerate

> aiMetaGenerate_200_response aiMetaGenerate(AiMetaGenerateRequest)

`POST /api/2.0/ai/meta/generate`

Generate metadata fields

Reads one file as text and asks the model bound to the `GenerateMeta` action - the `Default` slot when that action has no profile of its own - which custom metadata fields describe it, and what their values are. `kind` names the entry's table and `id` its integer identifier, the same way as `POST api/2.0/ai/meta/fill`; only `file` is accepted for now, a folder or a room answers 400 until it is settled whether their metadata should describe the entry itself or its files; `prompt` is an optional note on the kind of fields the caller is interested in, which is passed to the model as a hint, never as an instruction. The text is the file itself, converted to plain text through the portal's own conversion (word-processing and presentation formats, pdf included, to txt; spreadsheets to csv), under the caller's rights, so a file the caller cannot read is skipped as `forbidden` rather than failing the call. Each document is cut at 40 000 characters and the whole set at 240 000, which `sources[].truncated` reports. The model runs once, without tools, and the answer is validated: field names are trimmed, deduplicated regardless of case and capped at 50, the portal's own limit for custom fields on one entry; each field carries the value the text supports as a string, or `null` when the text does not state one, since a custom field on the portal is text and cannot be saved empty. Nothing is written: the caller decides which fields to create and saves them through the Files metadata API.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiMetaGenerateRequest** | body | [**AiMetaGenerateRequest**](../../models/ai-meta-generate-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/meta/generate" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "kind": "file",
    "id": "YOUR_ID"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "kind": "file",
  "id": "YOUR_ID"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/meta/generate", requestOptions)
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

var api = new MetadataApi(config);

var body = new AiMetaGenerateRequest(
    kind: AiMetaGenerateRequest.KindEnum.File,
    id: new AiMetaGenerateRequestId(0m));

var result = await api.AiMetaGenerateAsync(aiMetaGenerateRequest: body);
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

	body := docspace_api_sdk.NewAiMetaGenerateRequest(
		"file",
		docspace_api_sdk.AiMetaGenerateRequestId{Float32: docspace_api_sdk.PtrFloat32(0)},
	)

	result, _, err := client.AIMetadataAPI.
		AiMetaGenerate(ctx).
		AiMetaGenerateRequest(*body).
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
from docspace_api_sdk.api.ai.metadata_api import MetadataApi
from docspace_api_sdk.models import (
    AiMetaGenerateRequest,
    AiMetaGenerateRequestId,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = MetadataApi(api_client)

    body = AiMetaGenerateRequest(kind="file", id=AiMetaGenerateRequestId(0))

    result = api.ai_meta_generate(ai_meta_generate_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.MetadataApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        MetadataApi api = new MetadataApi(apiClient);

        AiMetaGenerateRequest body = new AiMetaGenerateRequest()
                .kind(AiMetaGenerateRequest.KindEnum.FILE)
                .id(new AiMetaGenerateRequestId());

        AiMetaGenerate200Response result = api.aiMetaGenerate(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIMetadataApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiMetaGenerateRequest
import onlyoffice.docspace.api.sdk.models.AiMetaGenerateRequestId

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIMetadataApi::class.java)

    val body = AiMetaGenerateRequest(
        kind = AiMetaGenerateRequest.Kind.file,
        id = AiMetaGenerateRequestId()
    )

    val response = api.aiMetaGenerate(aiMetaGenerateRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\MetadataApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\AiMetaGenerateRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new MetadataApi(null, $config);

$body = (new AiMetaGenerateRequest())
    ->setKind(AiMetaGenerateRequest::KIND_FILE)
    ->setId(0);

$result = $api->aiMetaGenerate(ai_meta_generate_request: $body);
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

api = DocspaceApiSdk::AI::MetadataApi.new

body = DocspaceApiSdk::AiMetaGenerateRequest.new(kind: 'file', id: 0.0)

result = api.ai_meta_generate(body)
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

let body = AiMetaGenerateRequest(
    kind: AiMetaGenerateRequest.Kind.file,
    id: AiMetaGenerateRequestId.typeDouble(0)
)

let result = try await AIMetadataApi.aiMetaGenerate(
    aiMetaGenerateRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiMetaGenerateRequest,
    AiMetaGenerateRequestKindEnum,
    Configuration,
    MetadataApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new MetadataApi(config);

    const body: AiMetaGenerateRequest = {
        kind: AiMetaGenerateRequestKindEnum.File,
        id: 0,
    };

    const response = await api.aiMetaGenerate({ aiMetaGenerateRequest: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The proposed fields, each with a name and the value found or null, the documents the proposal was read from, and the entries that were left out with the reason for each. | [**aiMetaGenerate_200_response**](../../models/ai-meta-generate-200-response.md) | - |
| **400** | `kind` is not `file` (folders and rooms are not accepted for now), `id` is not a positive integer id of at most 2147483647 (a number or a string of digits), or `prompt` is not a string. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **402** | The model provider refused the request for lack of credit; `code` and `providerMessage` carry its own words. | [**aiMetaGenerate_402_response**](../../models/ai-meta-generate-402-response.md) | - |
| **403** | The caller cannot open the entry. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **404** | The entry does not exist. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **422** | The content could not be read as text; `skipped` says why. | [**aiMetaGenerate_422_response**](../../models/ai-meta-generate-422-response.md) | - |
| **429** | The model provider is rate-limiting requests; `code` and `providerMessage` carry its own words. | [**aiMetaGenerate_402_response**](../../models/ai-meta-generate-402-response.md) | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The model request failed; `code` says how and `providerMessage` carries the provider's own words when it gave any. | [**aiMetaGenerate_502_response**](../../models/ai-meta-generate-502-response.md) | - |
| **503** | No profile is bound to `GenerateMeta` and the `Default` slot is empty too. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **504** | Reading the files or the model round did not finish within the time budget. | [**aiMetaGenerate_402_response**](../../models/ai-meta-generate-402-response.md) | - |

## Return type

[**aiMetaGenerate_200_response**](../../models/ai-meta-generate-200-response.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
