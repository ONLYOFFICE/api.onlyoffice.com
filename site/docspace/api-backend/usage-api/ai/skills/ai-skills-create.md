# aiSkillsCreate

> aiSkillsCreate_200_response aiSkillsCreate(AiSkillsCreateRequest)

`POST /api/2.0/ai/skills/create`

Create a skill from the template

Creates a new skill in an Instructions room from the skill template and saves it as `<title>.md`; no model is involved. `destId` is the integer id of the Instructions room, checked before anything is written: the caller has to be able to create files in it, and any other folder answers 400. `title` is the file's title, at most 165 characters, without the extension (a trailing `.md` is dropped), and has to hold a letter or a digit: the skill's `name` is derived from it as in `POST api/2.0/ai/skills/generate`, and its `description` starts as the title itself. The body is a skeleton of the sections a skill is made of, for the user to fill in. The file is saved through `POST api/2.0/files/{folderId}/insert`, so the Files service validates the frontmatter and the room's limits, and a title already taken in the room gets a numbered one. The answer carries the ID and the title of the new file.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiSkillsCreateRequest** | body | [**AiSkillsCreateRequest**](../../models/ai-skills-create-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/skills/create" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "destId": "YOUR_DEST_ID",
    "title": "YOUR_TITLE"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "destId": "YOUR_DEST_ID",
  "title": "YOUR_TITLE"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/skills/create", requestOptions)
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

var api = new SkillsApi(config);

var body = new AiSkillsCreateRequest(
    destId: new AiSkillsCreateRequestDestId(0m),
    title: "YOUR_TITLE");

var result = await api.AiSkillsCreateAsync(aiSkillsCreateRequest: body);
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

	body := docspace_api_sdk.NewAiSkillsCreateRequest(
		docspace_api_sdk.AiSkillsCreateRequestDestId{Float32: docspace_api_sdk.PtrFloat32(0)},
		"YOUR_TITLE",
	)

	result, _, err := client.AISkillsAPI.
		AiSkillsCreate(ctx).
		AiSkillsCreateRequest(*body).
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
from docspace_api_sdk.api.ai.skills_api import SkillsApi
from docspace_api_sdk.models import (
    AiSkillsCreateRequest,
    AiSkillsCreateRequestDestId,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = SkillsApi(api_client)

    body = AiSkillsCreateRequest(dest_id=AiSkillsCreateRequestDestId(0), title="YOUR_TITLE")

    result = api.ai_skills_create(ai_skills_create_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.SkillsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        SkillsApi api = new SkillsApi(apiClient);

        AiSkillsCreateRequest body = new AiSkillsCreateRequest()
                .destId(new AiSkillsCreateRequestDestId())
                .title("YOUR_TITLE");

        AiSkillsCreate200Response result = api.aiSkillsCreate(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AISkillsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiSkillsCreateRequest
import onlyoffice.docspace.api.sdk.models.AiSkillsCreateRequestDestId

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AISkillsApi::class.java)

    val body = AiSkillsCreateRequest(
        destId = AiSkillsCreateRequestDestId(),
        title = "YOUR_TITLE"
    )

    val response = api.aiSkillsCreate(aiSkillsCreateRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\SkillsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\AiSkillsCreateRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new SkillsApi(null, $config);

$body = (new AiSkillsCreateRequest())
    ->setDestId(0)
    ->setTitle("YOUR_TITLE");

$result = $api->aiSkillsCreate(ai_skills_create_request: $body);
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

api = DocspaceApiSdk::AI::SkillsApi.new

body = DocspaceApiSdk::AiSkillsCreateRequest.new(dest_id: 0.0, title: 'YOUR_TITLE')

result = api.ai_skills_create(body)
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

let body = AiSkillsCreateRequest(
    destId: AiSkillsCreateRequestDestId.typeDouble(0),
    title: "YOUR_TITLE"
)

let result = try await AISkillsApi.aiSkillsCreate(
    aiSkillsCreateRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiSkillsCreateRequest,
    Configuration,
    SkillsApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new SkillsApi(config);

    const body: AiSkillsCreateRequest = { destId: 0, title: "YOUR_TITLE" };

    const response = await api.aiSkillsCreate({ aiSkillsCreateRequest: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The ID and the title of the new skill file. | [**aiSkillsCreate_200_response**](../../models/ai-skills-create-200-response.md) | - |
| **400** | `destId` is not an integer id, `title` is missing, too long or has no letter or digit, or the folder is not an Instructions room. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **402** | The Files service refused the file because the portal is over its storage quota; its answer is relayed. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | The caller cannot create files in the room. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **404** | The room does not exist. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**aiSkillsCreate_200_response**](../../models/ai-skills-create-200-response.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
