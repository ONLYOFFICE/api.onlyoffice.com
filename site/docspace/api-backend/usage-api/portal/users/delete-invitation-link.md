# deleteInvitationLink

> StringWrapper deleteInvitationLink(InvitationLinkDeleteRequestDto)

`DELETE /api/2.0/portal/users/invitationlink`

Delete an invitation link

Deletes an invitation link of the portal by its `id`. Its URL then stops letting anyone join, and the accounts that joined through it stay. If inviting members is turned off in `GET api/2.0/settings/invitationsettings`, the call returns 403. The portal owner can delete every link. A DocSpace admin can delete the `RoomAdmin` and `User` links, and a room admin only the `User` link. Other callers get 403. The call cannot be undone. A repeated call or an unknown `id` returns 404. A body without `id` returns 400. A new link for the role gets a new `id` and URL, and its use count starts from zero. To create it, use `POST api/2.0/portal/users/invitationlink`. To stop invitations and keep the links, turn inviting off with `PUT api/2.0/settings/invitationsettings`. The links then stop working until you turn it on again.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **InvitationLinkDeleteRequestDto** | body | [**InvitationLinkDeleteRequestDto**](../../models/invitation-link-delete-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X DELETE "https://yourportal.onlyoffice.com/api/2.0/portal/users/invitationlink" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "00000000-0000-0000-0000-000000000000"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "id": "00000000-0000-0000-0000-000000000000"
});

const requestOptions = {
  method: "DELETE",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/portal/users/invitationlink", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.Portal;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new UsersApi(config);

var body = new InvitationLinkDeleteRequestDto(id: Guid.Parse("00000000-0000-0000-0000-000000000000"));

var result = await api.DeleteInvitationLinkAsync(invitationLinkDeleteRequestDto: body);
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

	body := docspace_api_sdk.NewInvitationLinkDeleteRequestDto("00000000-0000-0000-0000-000000000000")

	result, _, err := client.PortalUsersAPI.
		DeleteInvitationLink(ctx).
		InvitationLinkDeleteRequestDto(*body).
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
from uuid import UUID

from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.portal.users_api import UsersApi
from docspace_api_sdk.models import InvitationLinkDeleteRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = UsersApi(api_client)

    body = InvitationLinkDeleteRequestDto(id=UUID("00000000-0000-0000-0000-000000000000"))

    result = api.delete_invitation_link(invitation_link_delete_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Portal.UsersApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.UUID;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        UsersApi api = new UsersApi(apiClient);

        InvitationLinkDeleteRequestDto body = new InvitationLinkDeleteRequestDto()
                .id(UUID.fromString("00000000-0000-0000-0000-000000000000"));

        StringWrapper result = api.deleteInvitationLink(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Portal.UsersApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.InvitationLinkDeleteRequestDto

import java.util.UUID
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(UsersApi::class.java)

    val body = InvitationLinkDeleteRequestDto(
        id = UUID.fromString("00000000-0000-0000-0000-000000000000")
    )

    val response = api.deleteInvitationLink(invitationLinkDeleteRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Portal\UsersApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\InvitationLinkDeleteRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new UsersApi(null, $config);

$body = (new InvitationLinkDeleteRequestDto())
    ->setId("00000000-0000-0000-0000-000000000000");

$result = $api->deleteInvitationLink(invitation_link_delete_request_dto: $body);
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

api = DocspaceApiSdk::Portal::UsersApi.new

body = DocspaceApiSdk::InvitationLinkDeleteRequestDto.new(id: '00000000-0000-0000-0000-000000000000')

result = api.delete_invitation_link(invitation_link_delete_request_dto: body)
p result
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import Foundation
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let body = InvitationLinkDeleteRequestDto(
    id: UUID(uuidString: "00000000-0000-0000-0000-000000000000")!
)

let result = try await PortalUsersApi.deleteInvitationLink(
    invitationLinkDeleteRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    InvitationLinkDeleteRequestDto,
    UsersApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new UsersApi(config);

    const body: InvitationLinkDeleteRequestDto = {
        id: "00000000-0000-0000-0000-000000000000",
    };

    const response = await api.deleteInvitationLink({
        invitationLinkDeleteRequestDto: body,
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
| **200** | The invitation link is deleted and its URL no longer lets anyone join the portal | [**StringWrapper**](../../models/string-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `id` | - | - |
| **403** | Inviting members is disabled for the portal, the caller has no right to add users of the link's role, or a non-owner tries to delete the DocSpace administrator link | - | - |
| **404** | No invitation link with this ID exists on the portal | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**StringWrapper**](../../models/string-wrapper.md)

## Authorization

[Basic](../portal.md#basic), [OAuth2](../portal.md#oauth2) (scopes: read, write), [ApiKeyBearer](../portal.md#apikeybearer), [asc_auth_key](../portal.md#asc_auth_key), [Bearer](../portal.md#bearer), [OpenId](../portal.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
