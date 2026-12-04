# inviteUsers

> EmployeeArrayWrapper inviteUsers(InviteUsersRequestDto)

`POST /api/2.0/people/invite`

Invite users

Invites people to the portal by email. For each new address, the call creates a pending account and emails it an invitation link. Requires a room admin or a DocSpace admin. Other callers get 403. Only a DocSpace admin can invite a room admin, and only the portal owner can invite a DocSpace admin. The `Guest` type and a portal that does not allow inviting members also return 403. For an address that already has an account, the call sends no email. It links that account to the caller and raises its type if needed. The call changes data. A repeated call sends no new emails, since the accounts then exist. Its seat check still counts each room admin and DocSpace admin in the body. So a repeat can return 402. If the pending account was deleted, a new invitation to its address soon after the first sends no email. The first link still works. If the invitations need more paid seats than the tariff has left, the call returns 402 and sends nothing. It also returns 402 if the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows. The call returns 400 for a malformed or punycode address, or for the address of a disabled account. The call handles the addresses in order. So a 400 or 403 in the middle leaves the earlier invitations sent. The call returns every pending account that the caller can see, not only the new ones. The portal limits the rate of these calls. To send an invitation again, use `PUT api/2.0/people/invite`.  Raises the `user.invited` webhook for every address without an account, not for an existing account whose type it raises.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **InviteUsersRequestDto** | body | [**InviteUsersRequestDto**](../../models/invite-users-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/people/invite" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "invitations": [
      {
        "email": "user@example.com",
        "type": "All"
      }
    ]
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "invitations": [
    {
      "email": "user@example.com",
      "type": "All"
    }
  ]
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/people/invite", requestOptions)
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

var body = new InviteUsersRequestDto(
    invitations: new List<UserInvitationRequestDto> { new UserInvitationRequestDto(type: EmployeeType.All) { Email = "user@example.com" } });

var result = await api.InviteUsersAsync(inviteUsersRequestDto: body);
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

	body := docspace_api_sdk.NewInviteUsersRequestDto(
		[]docspace_api_sdk.UserInvitationRequestDto{{Email: docspace_api_sdk.PtrString("user@example.com"), Type: docspace_api_sdk.EMPLOYEETYPE_ALL.Ptr()}},
	)

	result, _, err := client.PeopleProfilesAPI.
		InviteUsers(ctx).
		InviteUsersRequestDto(*body).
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
from docspace_api_sdk.models import (
    EmployeeType,
    InviteUsersRequestDto,
    UserInvitationRequestDto,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = ProfilesApi(api_client)

    body = InviteUsersRequestDto(
        invitations=[UserInvitationRequestDto(email="user@example.com", type=EmployeeType.ALL)],
    )

    result = api.invite_users(invite_users_request_dto=body)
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

import java.util.Arrays;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        ProfilesApi api = new ProfilesApi(apiClient);

        InviteUsersRequestDto body = new InviteUsersRequestDto()
                .invitations(Arrays.asList(new UserInvitationRequestDto().email("user@example.com").type(EmployeeType.ALL)));

        EmployeeArrayWrapper result = api.inviteUsers(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.People.ProfilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.EmployeeType
import onlyoffice.docspace.api.sdk.models.InviteUsersRequestDto
import onlyoffice.docspace.api.sdk.models.UserInvitationRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(ProfilesApi::class.java)

    val body = InviteUsersRequestDto(
        invitations = listOf(UserInvitationRequestDto(email = "user@example.com", type = EmployeeType.All))
    )

    val response = api.inviteUsers(inviteUsersRequestDto = body)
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
use OpenAPI\Client\Model\EmployeeType;
use OpenAPI\Client\Model\InviteUsersRequestDto;
use OpenAPI\Client\Model\UserInvitationRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new ProfilesApi(null, $config);

$body = (new InviteUsersRequestDto())
    ->setInvitations([(new UserInvitationRequestDto())->setEmail("user@example.com")->setType(EmployeeType::ALL)]);

$result = $api->inviteUsers(invite_users_request_dto: $body);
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

body = DocspaceApiSdk::InviteUsersRequestDto.new(
  invitations: [DocspaceApiSdk::UserInvitationRequestDto.new(email: 'user@example.com', type: DocspaceApiSdk::EmployeeType::ALL)]
)

result = api.invite_users(invite_users_request_dto: body)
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

let body = InviteUsersRequestDto(
    invitations: [UserInvitationRequestDto(email: "user@example.com", type: EmployeeType.all)]
)

let result = try await PeopleProfilesApi.inviteUsers(
    inviteUsersRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    EmployeeType,
    InviteUsersRequestDto,
    PeopleProfilesApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PeopleProfilesApi(config);

    const body: InviteUsersRequestDto = {
        invitations: [{ email: "user@example.com", type: EmployeeType.All }],
    };

    const response = await api.inviteUsers({ inviteUsersRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Every pending profile the caller may see, not only the ones just invited | [**EmployeeArrayWrapper**](../../models/employee-array-wrapper.md) | - |
| **400** | An address is malformed or written in punycode, or it belongs to a disabled account | - | - |
| **402** | The invitations would need more paid seats than the tariff has left, or the tariff is restricted, as `restricted` of `GET api/2.0/portal/tariff` shows | - | - |
| **403** | No permissions to perform this action | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**EmployeeArrayWrapper**](../../models/employee-array-wrapper.md)

## Authorization

[Basic](../people.md#basic), [OAuth2](../people.md#oauth2) (scopes: read, write), [ApiKeyBearer](../people.md#apikeybearer), [asc_auth_key](../people.md#asc_auth_key), [Bearer](../people.md#bearer), [OpenId](../people.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
