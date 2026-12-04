# manageFormFilling

> manageFormFilling(fileId, ManageFormFillingDto)

`PUT /api/2.0/files/file/{fileId}/manageformfilling`

Perform form filling action

Changes the filling state of a PDF form as `action` sets. In a form-filling room, `Start` (2) opens the form for filling to members who may only fill forms. If the form version differs from the one that `Edit` remembered, `Start` also deletes the drafts of the previous round. The action `Stop` (0) stops the filling. In a virtual data room, it records who stopped it and at which role. It also notifies the users of the other roles. In a form-filling room, `Stop` closes the form for filling. The action `Resume` (1) continues a stopped filling and clears that record. The action `Edit` (3) returns the form to editing, closes it for filling, and remembers the version. The call reads the form id only from `formId` in the body. Send the same value in the route. The form must be a PDF in a room. The action `Start` requires the right to start the filling, which a room manager and a content creator have. Other callers get 403. Only a room manager can stop a filling that another user started. A content creator gets 403 there. In a form-filling room, `Edit` requires editing access to the form. The call changes data. You can repeat `Resume` and `Edit` with the same body. A repeated `Stop` returns 403 in a virtual data room and changes nothing in a form-filling room. Do not repeat `Start` in a form-filling room. A repeat can delete the drafts that users started after the first call. If the body has no `formId`, the call returns 400. If `action` is not a known value, the call returns 403. To read the resulting state, use `GET api/2.0/files/file/{fileId}/formroles`.  Raises the `form.stopped` webhook for every `Stop`, even a repeated one, and for `Edit` that ends a started filling.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **fileId** | path | **String** | The form the action applies to. Send the same value as the `formId` of the request body, which is the one the handler reads. | [required] |
| **ManageFormFillingDto** | body | [**ManageFormFillingDto**](../../models/manage-form-filling-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/files/file/YOUR_FILE_ID/manageformfilling" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "formId": 1
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "formId": 1
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/file/YOUR_FILE_ID/manageformfilling", requestOptions)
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

var body = new ManageFormFillingDto(formId: 1);

await api.ManageFormFillingAsync(fileId: "YOUR_FILE_ID", manageFormFillingDto: body);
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

	body := docspace_api_sdk.NewManageFormFillingDto(1)

	_, err := client.FilesFilesAPI.
		ManageFormFilling(ctx, "YOUR_FILE_ID").
		ManageFormFillingDto(*body).
		Execute()
	if err != nil {
		log.Fatal(err)
	}
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.files.files_api import FilesApi
from docspace_api_sdk.models import ManageFormFillingDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = FilesApi(api_client)

    body = ManageFormFillingDto(form_id=1)

    api.manage_form_filling(file_id="YOUR_FILE_ID", manage_form_filling_dto=body)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Files.FilesApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        FilesApi api = new FilesApi(apiClient);

        ManageFormFillingDto body = new ManageFormFillingDto().formId(1);

        api.manageFormFilling("YOUR_FILE_ID", body);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.FilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.ManageFormFillingDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(FilesApi::class.java)

    val body = ManageFormFillingDto(formId = 1)

    val response = api.manageFormFilling(fileId = "YOUR_FILE_ID", manageFormFillingDto = body)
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
use OpenAPI\Client\Model\ManageFormFillingDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new FilesApi(null, $config);

$body = (new ManageFormFillingDto())->setFormId(1);

$api->manageFormFilling(file_id: "YOUR_FILE_ID", manage_form_filling_dto: $body);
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

body = DocspaceApiSdk::ManageFormFillingDto.new(form_id: 1)

api.manage_form_filling('YOUR_FILE_ID', manage_form_filling_dto: body)
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let body = ManageFormFillingDto(formId: 1)

try await FilesApi.manageFormFilling(
    fileId: "YOUR_FILE_ID",
    manageFormFillingDto: body,
    apiConfiguration: config
)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    FilesApi,
    ManageFormFillingDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FilesApi(config);

    const body: ManageFormFillingDto = { formId: 1 };

    await api.manageFormFilling({ fileId: "YOUR_FILE_ID", manageFormFillingDto: body });
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The action was applied to the form | - | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `formId` | - | - |
| **403** | The form does not exist, is not a PDF or lies outside a room, the caller may not start or stop its filling or, in a form-filling room, put it back into editing, or `action` is not one of the known values | - | - |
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
