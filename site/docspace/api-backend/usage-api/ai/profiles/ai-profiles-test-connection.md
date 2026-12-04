# aiProfilesTestConnection

> aiProfilesTestConnection_200_response aiProfilesTestConnection(AiProfilesTestConnectionRequest)

`POST /api/2.0/ai/profiles/test-connection`

Test a profile's provider

Probes a stored profile's credentials against its provider and reports the outcome in the answer, writing nothing - this is what a Test button calls so that a failure does not commit anything. `profileId` is required and may be sent in the body or as a query parameter, and a profile the caller cannot see answers 404 before anything is probed. The result of the probe itself is carried in the body rather than in the status, so a failed probe still answers 200 and the caller has to read the payload. To validate credentials that are not stored yet, use `POST api/2.0/ai/profiles/list-provider-models`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **AiProfilesTestConnectionRequest** | body | **String** | The ID of the profile to probe, as a bare JSON string. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/ai/profiles/test-connection" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '"00000000-0000-0000-0000-000000000000"'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify("00000000-0000-0000-0000-000000000000");

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/ai/profiles/test-connection", requestOptions)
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

var api = new ProfilesApi(config);

var body = "00000000-0000-0000-0000-000000000000";

var result = await api.AiProfilesTestConnectionAsync(aiProfilesTestConnectionRequest: body);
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

	body := "00000000-0000-0000-0000-000000000000"

	result, _, err := client.AIProfilesAPI.
		AiProfilesTestConnection(ctx).
		AiProfilesTestConnectionRequest(body).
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
from docspace_api_sdk.api.ai.profiles_api import ProfilesApi

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ProfilesApi(api_client)

    body = "00000000-0000-0000-0000-000000000000"

    result = api.ai_profiles_test_connection(ai_profiles_test_connection_request=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.AI.ProfilesApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("bearerAuth");
        bearer.setBearerToken("YOUR_API_KEY");

        ProfilesApi api = new ProfilesApi(apiClient);

        String body = "00000000-0000-0000-0000-000000000000";

        AiProfilesTestConnection200Response result = api.aiProfilesTestConnection(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.AI.AIProfilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "bearerAuth",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(AIProfilesApi::class.java)

    val body = "00000000-0000-0000-0000-000000000000"

    val response = api.aiProfilesTestConnection(aiProfilesTestConnectionRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\AI\ProfilesApi;
use OpenAPI\Client\Configuration;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ProfilesApi(null, $config);

$body = "00000000-0000-0000-0000-000000000000";

$result = $api->aiProfilesTestConnection(ai_profiles_test_connection_request: $body);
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

api = DocspaceApiSdk::AI::ProfilesApi.new

body = '00000000-0000-0000-0000-000000000000'.to_json

result = api.ai_profiles_test_connection(body)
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

let body: String = "00000000-0000-0000-0000-000000000000"

let result = try await AIProfilesApi.aiProfilesTestConnection(
    aiProfilesTestConnectionRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { Configuration, ProfilesApi } from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new ProfilesApi(config);

    const body: string = "00000000-0000-0000-0000-000000000000";

    const response = await api.aiProfilesTestConnection({
        aiProfilesTestConnectionRequest: body,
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
| **200** | The outcome of the probe. A failed probe is reported here, not as a status. | [**aiProfilesTestConnection_200_response**](../../models/ai-profiles-test-connection-200-response.md) | - |
| **400** | `profileId` is missing. A body that is not valid JSON is refused with 400 as well. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **401** | Missing `asc_auth_key` cookie or `Authorization` header. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **403** | AI is disabled for this portal, the caller is a guest, or the room named by `entityId` is one the caller cannot open. Relayed from the DocSpace AI service or the Files API. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **404** | No profile with this identifier exists for the caller. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **413** | The request body is larger than 100 KB, the JSON parser's limit on this route. | **String** | - |
| **500** | Unhandled failure. The reason is logged server-side and never echoed back. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **502** | The AI provider could not be reached or answered with a failure of its own, or a DocSpace service answered with a body this service cannot read. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |
| **503** | The DocSpace AI service or the Files API is unavailable; its status is relayed as it came. | [**AiErrorResponse**](../../models/ai-error-response.md) | - |

## Return type

[**aiProfilesTestConnection_200_response**](../../models/ai-profiles-test-connection-200-response.md)

## Authorization

[cookieAuth](../ai.md#cookieauth), [bearerAuth](../ai.md#bearerauth)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, text/plain
