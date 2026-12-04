# aiMetaFill

> aiMetaFill_200_response aiMetaFill(AiMetaFillRequest)

`POST /api/2.0/ai/meta/fill`

Fill metadata values

Fills the metadata of one file from its text and writes the result. `kind` names the entry's table and `id` its integer identifier; only `file` is accepted for now, a folder or a room answers 400 until it is settled whether their metadata should describe the entry itself or its files; `prompt` is an optional note for the model on what to pay attention to, passed as a hint, never as an instruction; `overwrite` (default false) also replaces the fields that already carry a value, otherwise only the empty ones are filled and the rest are reported as `already_set`; `dryRun` (default true) resolves the values but writes nothing, so the caller shows them for confirmation and saves the accepted ones itself; only an explicit `dryRun: false` writes, and it is meant for a caller that has already collected the user's confirmation. The fields are the entry's own: every field of the visible templates it carries, assigned or inherited through a cascade - a hidden template is skipped as the UI and the search skip it - and its existing custom fields - no field is created here, use `POST api/2.0/ai/meta/generate` and the Files metadata API for that. The text is the file itself, converted to plain text under the caller's rights and cut to the same budgets as the generate route. The model bound to `GenerateMeta` (`Default` when that slot is empty) runs once, without tools, and is told to answer null for a value the text does not state. Each value is then checked the way the client's info panel checks a typed value - an integer for a number, a calendar date for a date, one of the field's own options for a choice - and the ones that pass are written with `PUT api/2.0/files/metadata/{kind}/{id}/values` and `.../customFields`, so the caller needs the rights those routes need; a write the portal refuses is reported per field as `write_failed`, and the call fails with the portal's status only when nothing was written at all. The answer carries `dryRun` as it was applied, the entry's metadata after the write (or as it stands, with `dryRun`), the values written or proposed, the fields left empty with the reason for each, and the documents that were read.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiMetaFillRequest** | body | [**AiMetaFillRequest**](../../models/ai-meta-fill-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/meta/fill" \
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

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/meta/fill", requestOptions)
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

var body = new AiMetaFillRequest(
    kind: AiMetaFillRequest.KindEnum.File,
    id: new AiMetaGenerateRequestId(0m));

var result = await api.AiMetaFillAsync(aiMetaFillRequest: body);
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

	body := docspace_api_sdk.NewAiMetaFillRequest(
		"file",
		docspace_api_sdk.AiMetaGenerateRequestId{Float32: docspace_api_sdk.PtrFloat32(0)},
	)

	result, _, err := client.AIMetadataAPI.
		AiMetaFill(ctx).
		AiMetaFillRequest(*body).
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
from docspace_api_sdk.models import AiMetaFillRequest, AiMetaGenerateRequestId

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = MetadataApi(api_client)

    body = AiMetaFillRequest(kind="file", id=AiMetaGenerateRequestId(0))

    result = api.ai_meta_fill(ai_meta_fill_request=body)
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

        AiMetaFillRequest body = new AiMetaFillRequest()
                .kind(AiMetaFillRequest.KindEnum.FILE)
                .id(new AiMetaGenerateRequestId());

        AiMetaFill200Response result = api.aiMetaFill(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIMetadataApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiMetaFillRequest
import onlyoffice.docspace.api.sdk.models.AiMetaGenerateRequestId

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIMetadataApi::class.java)

    val body = AiMetaFillRequest(
        kind = AiMetaFillRequest.Kind.file,
        id = AiMetaGenerateRequestId()
    )

    val response = api.aiMetaFill(aiMetaFillRequest = body)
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
use OpenAPI\Client\Model\AiMetaFillRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new MetadataApi(null, $config);

$body = (new AiMetaFillRequest())
    ->setKind(AiMetaFillRequest::KIND_FILE)
    ->setId(0);

$result = $api->aiMetaFill(ai_meta_fill_request: $body);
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

body = DocspaceApiSdk::AiMetaFillRequest.new(kind: 'file', id: 0.0)

result = api.ai_meta_fill(body)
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

let body = AiMetaFillRequest(
    kind: AiMetaFillRequest.Kind.file,
    id: AiMetaGenerateRequestId.typeDouble(0)
)

let result = try await AIMetadataApi.aiMetaFill(
    aiMetaFillRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiMetaFillRequest,
    AiMetaFillRequestKindEnum,
    Configuration,
    MetadataApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new MetadataApi(config);

    const body: AiMetaFillRequest = { kind: AiMetaFillRequestKindEnum.File, id: 0 };

    const response = await api.aiMetaFill({ aiMetaFillRequest: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Whether it was a dry run, the entry's metadata, the values written or proposed, the fields left empty with the reason for each, and the documents the values were read from. | [**aiMetaFill_200_response**](../../models/ai-meta-fill-200-response.md) | - |
| **400** | `kind` is not `file` (folders and rooms are not accepted for now), `id` is not a positive integer id of at most 2147483647 (a number or a string of digits), `prompt` is not a string, or `overwrite` / `dryRun` is not a boolean. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **402** | The model provider refused the request for lack of credit; `code` and `providerMessage` carry its own words. | [**aiMetaGenerate_402_response**](../../models/ai-meta-generate-402-response.md) | - |
| **403** | The caller cannot read the entry, or cannot edit it when the values are written. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **404** | The entry does not exist. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **422** | The entry has no metadata fields to fill, or none of its content could be read as text. | [**aiMetaGenerate_422_response**](../../models/ai-meta-generate-422-response.md) | - |
| **429** | The model provider is rate-limiting requests; `code` and `providerMessage` carry its own words. | [**aiMetaGenerate_402_response**](../../models/ai-meta-generate-402-response.md) | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The model request failed; `code` says how and `providerMessage` carries the provider's own words when it gave any. | [**aiMetaGenerate_502_response**](../../models/ai-meta-generate-502-response.md) | - |
| **503** | No profile is bound to `GenerateMeta` and the `Default` slot is empty too. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **504** | Reading the files or the model round did not finish within the time budget. | [**aiMetaGenerate_402_response**](../../models/ai-meta-generate-402-response.md) | - |

## Return type

[**aiMetaFill_200_response**](../../models/ai-meta-fill-200-response.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
