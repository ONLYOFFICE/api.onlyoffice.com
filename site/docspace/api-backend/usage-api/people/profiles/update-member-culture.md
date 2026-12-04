# updateMemberCulture

> EmployeeFullWrapper updateMemberCulture(userId, UpdateMemberCultureRequest)

`PUT /api/2.0/people/{userId}/culture`

Update a user culture

Changes the interface language of the caller. The language applies to the portal and to the emails of the account. The ID in the route must be the ID of the caller. Any signed-in user can call it for their own account. For another account, the call returns 403, even for an admin. The culture must be enabled on the portal. Otherwise the call returns 400. If no account has the ID, the call returns 404. The call changes data. You can repeat it with the same body. It returns the profile with the new `cultureName`. To change other fields, use `PUT api/2.0/people/{userId}`.  Raises the `user.updated` webhook even when the culture does not change.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **userId** | path | **String** | The user ID. | [required] [example: `00000000-0000-0000-0000-000000000000`] |
| **UpdateMemberCultureRequest** | body | [**UpdateMemberCultureRequest**](../../models/update-member-culture-request.md) | The culture name parameters. | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/people/00000000-0000-0000-0000-000000000000/culture" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "cultureName": "en-US"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "cultureName": "en-US"
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/people/00000000-0000-0000-0000-000000000000/culture", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.People;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new ProfilesApi(config);

var body = new UpdateMemberCultureRequest(cultureName: "en-US");

var result = await api.UpdateMemberCultureAsync(
    userId: "00000000-0000-0000-0000-000000000000",
    updateMemberCultureRequest: body);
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

	body := docspace_api_sdk.NewUpdateMemberCultureRequest("en-US")

	result, _, err := client.PeopleProfilesAPI.
		UpdateMemberCulture(ctx, "00000000-0000-0000-0000-000000000000").
		UpdateMemberCultureRequest(*body).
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
from docspace_api_sdk.api.people.profiles_api import ProfilesApi
from docspace_api_sdk.models import UpdateMemberCultureRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ProfilesApi(api_client)

    body = UpdateMemberCultureRequest(culture_name="en-US")

    result = api.update_member_culture(
        user_id="00000000-0000-0000-0000-000000000000",
        update_member_culture_request=body,
    )
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.People.ProfilesApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        ProfilesApi api = new ProfilesApi(apiClient);

        UpdateMemberCultureRequest body = new UpdateMemberCultureRequest().cultureName("en-US");

        EmployeeFullWrapper result = api.updateMemberCulture("00000000-0000-0000-0000-000000000000", body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.People.ProfilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.UpdateMemberCultureRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(ProfilesApi::class.java)

    val body = UpdateMemberCultureRequest(cultureName = "en-US")

    val response = api.updateMemberCulture(
        userId = "00000000-0000-0000-0000-000000000000",
        updateMemberCultureRequest = body
    )
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\People\ProfilesApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\UpdateMemberCultureRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ProfilesApi(null, $config);

$body = (new UpdateMemberCultureRequest())->setCultureName("en-US");

$result = $api->updateMemberCulture(
    user_id: "00000000-0000-0000-0000-000000000000",
    update_member_culture_request: $body
);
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

api = DocspaceApiSdk::People::ProfilesApi.new

body = DocspaceApiSdk::UpdateMemberCultureRequest.new(culture_name: 'en-US')

result = api.update_member_culture(
  '00000000-0000-0000-0000-000000000000',
  update_member_culture_request: body
)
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

let body = UpdateMemberCultureRequest(cultureName: "en-US")

let result = try await PeopleProfilesApi.updateMemberCulture(
    userId: "00000000-0000-0000-0000-000000000000",
    updateMemberCultureRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    PeopleProfilesApi,
    UpdateMemberCultureRequest,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PeopleProfilesApi(config);

    const body: UpdateMemberCultureRequest = { cultureName: "en-US" };

    const response = await api.updateMemberCulture({
        userId: "00000000-0000-0000-0000-000000000000",
        updateMemberCultureRequest: body,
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
| **200** | The profile with its new culture | [**EmployeeFullWrapper**](../../models/employee-full-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The specified culture is not enabled on the portal | - | - |
| **403** | The ID in the route is not the calling account, or the account may not edit its own profile | - | - |
| **404** | No user has the specified ID | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**EmployeeFullWrapper**](../../models/employee-full-wrapper.md)

## Authorization

[Basic](../people.md#basic), [OAuth2](../people.md#oauth2) (scopes: read, write), [ApiKeyBearer](../people.md#apikeybearer), [asc_auth_key](../people.md#asc_auth_key), [Bearer](../people.md#bearer), [OpenId](../people.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
