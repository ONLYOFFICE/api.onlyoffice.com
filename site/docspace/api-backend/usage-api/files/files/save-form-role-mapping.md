# saveFormRoleMapping

> saveFormRoleMapping(fileId, SaveFormRoleMappingDto)

`POST /api/2.0/files/file/{fileId}/formrolemapping`

Save form role mapping

Assigns the roles of a PDF form to users and starts the filling. The call marks the form as being filled and records the caller as the user who started it. It notifies the users in the roles, except the caller. Members who may only fill forms can then see the form. Each role has a name, an account, and a sequence number that sets the turn. Roles with the same number are filled in parallel, and different numbers make a queue. The call replaces the whole set of roles. In a virtual data room, an empty role list resets a stopped filling and deletes the assignment. Elsewhere, or before a stop, an empty list returns 403. The call reads the form id only from `formId` in the body. Send the same value in the route. The form must be a PDF in a room. Requires the right to start or reset the filling, which a room manager and a content creator have. Other callers get 403. The call changes data. Do not repeat it. In a virtual data room, a repeated call returns 403. In a form-filling room, each call notifies the users in the roles again. If `roles` is missing, the call returns 400. To read the stored roles, use `GET api/2.0/files/file/{fileId}/formroles`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **fileId** | path | **String** | The form the role mapping belongs to. Send the same value as the `formId` of the request body, which is the one the handler reads. | [required] |
| **SaveFormRoleMappingDto** | body | [**SaveFormRoleMappingDto**](../../models/save-form-role-mapping-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/file/YOUR_FILE_ID/formrolemapping" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "formId": 1,
    "roles": [
      {
        "roleName": "Approver",
        "userId": "00000000-0000-0000-0000-000000000000"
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
  "formId": 1,
  "roles": [
    {
      "roleName": "Approver",
      "userId": "00000000-0000-0000-0000-000000000000"
    }
  ]
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/file/YOUR_FILE_ID/formrolemapping", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.Files;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new FilesApi(config);

var body = new SaveFormRoleMappingDto(
    formId: 1,
    roles: new List<FormRoleRequest> { new FormRoleRequest(roleName: "Approver", userId: Guid.Parse("00000000-0000-0000-0000-000000000000")) });

await api.SaveFormRoleMappingAsync(fileId: "YOUR_FILE_ID", saveFormRoleMappingDto: body);
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import (
	"context"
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

	body := docspace_api_sdk.NewSaveFormRoleMappingDto(
		1,
		[]docspace_api_sdk.FormRoleRequest{{RoleName: *docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("Approver")), UserId: docspace_api_sdk.PtrString("00000000-0000-0000-0000-000000000000")}},
	)

	_, err := client.FilesFilesAPI.
		SaveFormRoleMapping(ctx, "YOUR_FILE_ID").
		SaveFormRoleMappingDto(*body).
		Execute()
	if err != nil {
		log.Fatal(err)
	}
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
from uuid import UUID

from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.files.files_api import FilesApi
from docspace_api_sdk.models import FormRoleRequest, SaveFormRoleMappingDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = FilesApi(api_client)

    body = SaveFormRoleMappingDto(
        form_id=1,
        roles=[FormRoleRequest(role_name="Approver", user_id=UUID("00000000-0000-0000-0000-000000000000"))],
    )

    api.save_form_role_mapping(file_id="YOUR_FILE_ID", save_form_role_mapping_dto=body)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Files.FilesApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.Arrays;
import java.util.UUID;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        FilesApi api = new FilesApi(apiClient);

        SaveFormRoleMappingDto body = new SaveFormRoleMappingDto()
                .formId(1)
                .roles(Arrays.asList(new FormRoleRequest().roleName("Approver").userId(UUID.fromString("00000000-0000-0000-0000-000000000000"))));

        api.saveFormRoleMapping("YOUR_FILE_ID", body);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.FilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.FormRoleRequest
import onlyoffice.docspace.api.sdk.models.SaveFormRoleMappingDto

import java.util.UUID
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(FilesApi::class.java)

    val body = SaveFormRoleMappingDto(
        formId = 1,
        roles = listOf(FormRoleRequest(roleName = "Approver", userId = UUID.fromString("00000000-0000-0000-0000-000000000000")))
    )

    val response = api.saveFormRoleMapping(fileId = "YOUR_FILE_ID", saveFormRoleMappingDto = body)
    println(response.code())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Files\FilesApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\FormRoleRequest;
use OpenAPI\Client\Model\SaveFormRoleMappingDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new FilesApi(null, $config);

$body = (new SaveFormRoleMappingDto())
    ->setFormId(1)
    ->setRoles([(new FormRoleRequest())->setRoleName("Approver")->setUserId("00000000-0000-0000-0000-000000000000")]);

$api->saveFormRoleMapping(file_id: "YOUR_FILE_ID", save_form_role_mapping_dto: $body);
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

api = DocspaceApiSdk::Files::FilesApi.new

body = DocspaceApiSdk::SaveFormRoleMappingDto.new(
  form_id: 1,
  roles: [DocspaceApiSdk::FormRoleRequest.new(role_name: 'Approver', user_id: '00000000-0000-0000-0000-000000000000')]
)

api.save_form_role_mapping('YOUR_FILE_ID', save_form_role_mapping_dto: body)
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

let body = SaveFormRoleMappingDto(
    formId: 1,
    roles: [FormRoleRequest(roleName: "Approver", userId: UUID(uuidString: "00000000-0000-0000-0000-000000000000")!)]
)

try await FilesApi.saveFormRoleMapping(
    fileId: "YOUR_FILE_ID",
    saveFormRoleMappingDto: body,
    apiConfiguration: config
)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    FilesApi,
    SaveFormRoleMappingDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FilesApi(config);

    const body: SaveFormRoleMappingDto = {
        formId: 1,
        roles: [{ roleName: "Approver", userId: "00000000-0000-0000-0000-000000000000" }],
    };

    await api.saveFormRoleMapping({
        fileId: "YOUR_FILE_ID",
        saveFormRoleMappingDto: body,
    });
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The roles were stored and the filling was started or reset | - | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `formId` or `roles`, or `roles` is null | - | - |
| **403** | The caller may not start or reset the filling of this form, or the file is not a PDF or lies outside a room | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

null (empty response body)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
