# aiTemplatesInstall

> aiTemplatesInstall_200_response aiTemplatesInstall(AiTemplatesInstallRequest)

`POST /api/2.0/ai/templates/install`

Install a template

Installs one template into the portal through the Files API with the caller's own credentials. Only the portal owner, portal admins and room admins may install one: anyone else is refused with 403 before any room is made, and the Files service then decides on each room as well. A skill set becomes a new Instructions room holding its skills, a knowledge base a new Knowledge room holding its files, both uploaded through `POST api/2.0/files/{folderId}/insert`. Each room is created in the template's `color` and with its `cover`. An agent first installs its skill sets and knowledge bases that way, then becomes a new agent room (`POST api/2.0/files/rooms`), tagged with the template's `category`, linked to those rooms through `POST api/2.0/files/rooms/{id}/sources` and given the portal's chat model (`PUT api/2.0/files/rooms/{id}/model`). Every call makes new rooms: nothing is matched against the rooms the portal already has, so installing twice makes two copies. A template that holds a knowledge base - a knowledge base itself, or an agent that links one - is refused with 409 before any room is made on a portal where vectorization is not set up, since the Files service makes no Knowledge room there. A step that fails before the first room is made answers its status with the plain `{ error }`. A step that fails after it - a room, a file upload or the link to the sources refused by the Files service, a timeout or a dropped connection - answers the same status (500 when the step got no answer) with a body that names what exists: `skillSets` and `knowledgeBases` list the rooms already made, in the shape the success answer uses, `agent` is the agent's room when it was made, and `warning` is `installIncomplete`. Those rooms stay in the portal; nothing is undone. The creation of a room that the Files service does not refuse with a 4xx and that still names no room - a timeout, a dropped connection, a 5xx, a 2xx without the room's id - answers that body as well, for the first room too: `unconfirmed` carries the template and the title of the room, which may exist in the portal. The model is the exception: when the portal has no chat model, its model cannot be read, or the Files service refuses to store it, the agent is still returned, with `modelNotSaved` in `warnings`; when the write of the model got no usable answer - a timeout, a dropped connection, a 5xx - the agent is returned with `modelUnconfirmed`, as the model may be stored. The agent's instructions are not installed, as the Files service has no route that stores them yet: every installed agent carries `instructionsNotSaved` in `warnings`. The template's description is not written anywhere.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiTemplatesInstallRequest** | body | [**AiTemplatesInstallRequest**](../../models/ai-templates-install-request.md) |  | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/templates/install" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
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
  "id": "YOUR_ID"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/templates/install", requestOptions)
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

var api = new TemplatesApi(config);

var body = new AiTemplatesInstallRequest(id: "YOUR_ID");

var result = await api.AiTemplatesInstallAsync(aiTemplatesInstallRequest: body);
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

	body := docspace_api_sdk.NewAiTemplatesInstallRequest("YOUR_ID")

	result, _, err := client.AITemplatesAPI.
		AiTemplatesInstall(ctx).
		AiTemplatesInstallRequest(*body).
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
from docspace_api_sdk.api.ai.templates_api import TemplatesApi
from docspace_api_sdk.models import AiTemplatesInstallRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = TemplatesApi(api_client)

    body = AiTemplatesInstallRequest(id="YOUR_ID")

    result = api.ai_templates_install(ai_templates_install_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.TemplatesApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        TemplatesApi api = new TemplatesApi(apiClient);

        AiTemplatesInstallRequest body = new AiTemplatesInstallRequest().id("YOUR_ID");

        AiTemplatesInstall200Response result = api.aiTemplatesInstall(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AITemplatesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AiTemplatesInstallRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AITemplatesApi::class.java)

    val body = AiTemplatesInstallRequest(id = "YOUR_ID")

    val response = api.aiTemplatesInstall(aiTemplatesInstallRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\TemplatesApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\AiTemplatesInstallRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new TemplatesApi(null, $config);

$body = (new AiTemplatesInstallRequest())->setId("YOUR_ID");

$result = $api->aiTemplatesInstall(ai_templates_install_request: $body);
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

api = DocspaceApiSdk::AI::TemplatesApi.new

body = DocspaceApiSdk::AiTemplatesInstallRequest.new(id: 'YOUR_ID')

result = api.ai_templates_install(body)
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

let body = AiTemplatesInstallRequest(id: "YOUR_ID")

let result = try await AITemplatesApi.aiTemplatesInstall(
    aiTemplatesInstallRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AiTemplatesInstallRequest,
    Configuration,
    TemplatesApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new TemplatesApi(config);

    const body: AiTemplatesInstallRequest = { id: "YOUR_ID" };

    const response = await api.aiTemplatesInstall({ aiTemplatesInstallRequest: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The new room of the template and, for an agent, the rooms made for its skill sets and knowledge bases. | [**aiTemplatesInstall_200_response**](../../models/ai-templates-install-200-response.md) | - |
| **400** | `id` is missing or is not a string, or the Files service refused a step after the first room; then `warning` is `installIncomplete` and the body names the rooms made. A body that is not valid JSON is refused with 400 as well. | [**aiTemplatesInstall_400_response**](../../models/ai-templates-install-400-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **402** | The Files service refused a room or a file because the portal is over its quota; its answer is relayed. After the first room, `warning` is `installIncomplete` and the body names the rooms made. | [**aiTemplatesInstall_400_response**](../../models/ai-templates-install-400-response.md) | - |
| **403** | The caller may not create a room of the kind the template needs. When the Files service refuses a step after the first room, `warning` is `installIncomplete` and the body names the rooms made. | [**aiTemplatesInstall_400_response**](../../models/ai-templates-install-400-response.md) | - |
| **404** | The catalog has no template with this `id`, or the Files service answered 404 to a step after the first room; then `warning` is `installIncomplete` and the body names the rooms made. | [**aiTemplatesInstall_400_response**](../../models/ai-templates-install-400-response.md) | - |
| **409** | The template holds a knowledge base and vectorization is not set up on the portal; no room was made. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit (plain text), or the Files service refused a template file as too large; then `warning` is `installIncomplete` and the body names the rooms made. | **String** | - |
| **500** | Unhandled failure, logged server-side and never echoed back. A step after the first room that got no answer (a timeout, a dropped connection) or failed with 500 answers it too, with `warning: installIncomplete` and the rooms made; so does the creation of a room, the first included, that got no answer or a 500, with that room as `unconfirmed`. | [**aiTemplatesInstall_400_response**](../../models/ai-templates-install-400-response.md) | - |
| **502** | A DocSpace service answered with a body this service cannot read. When it was the answer to the creation of a room, `warning` is `installIncomplete` and `unconfirmed` names the room, which may exist in the portal. When it was the answer to a later step - the upload of a template file into a room already made - `warning` is `installIncomplete` and the body names the rooms made; the file may exist in its room. | [**aiTemplatesInstall_400_response**](../../models/ai-templates-install-400-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**aiTemplatesInstall_400_response**](../../models/ai-templates-install-400-response.md) | - |

## Return type

[**aiTemplatesInstall_200_response**](../../models/ai-templates-install-200-response.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
