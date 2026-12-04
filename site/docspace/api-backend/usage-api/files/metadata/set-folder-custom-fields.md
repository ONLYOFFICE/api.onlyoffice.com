# setFolderCustomFields

> CustomFieldValueArrayWrapper setFolderCustomFields(folderId, SetCustomFields)

`PUT /api/2.0/files/metadata/folder/{folderId}/customfields`

Set folder custom fields

Sets the custom text fields of a folder or a room. These are name and value pairs that need no template. Requires the right to create content in the folder, or a room manager for a room itself. Other callers get 403. The root folders of sections also return 403. The call changes data, and you can repeat it with the same body. The call matches names regardless of case. A listed name gets the value, and a null or empty value removes the field. The call leaves the names that are not listed unchanged. A new name creates the field for the whole portal. When no entry has a value for a name, the portal deletes that field. The custom fields never cascade to the content of the folder. The response is the custom fields of the folder after the write. The call returns 400 for an empty list, or a blank or repeated name. It also returns 400 for a name over 255 characters or a value over 8000. It also returns 400 if the folder would have more than 50 custom fields. If no folder or room has this ID, the call returns 404.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **folderId** | path | **Integer** (int32) | The folder ID. | [required] [example: `1`] |
| **SetCustomFields** | body | [**SetCustomFields**](../../models/set-custom-fields.md) | The custom fields to set. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/files/metadata/folder/1/customfields" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "fields": [
      {
        "name": "Project code",
        "value": "A-42"
      },
      {
        "name": "Client",
        "value": null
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
  "fields": [
    {
      "name": "Project code",
      "value": "A-42"
    },
    {
      "name": "Client",
      "value": null
    }
  ]
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/metadata/folder/1/customfields", requestOptions)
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

var api = new MetadataApi(config);

var body = new SetCustomFields(
    fields: new List<CustomFieldRequest> { new CustomFieldRequest(name: "Project code", value: "A-42"), new CustomFieldRequest(name: "Client", value: null) });

var result = await api.SetFolderCustomFieldsAsync(folderId: 1, setCustomFields: body);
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

	body := docspace_api_sdk.NewSetCustomFields(
		[]docspace_api_sdk.CustomFieldRequest{{Name: *docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("Project code")), Value: *docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("A-42"))}, {Name: *docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("Client")), Value: *docspace_api_sdk.NewNullableString(nil)}},
	)

	result, _, err := client.FilesMetadataAPI.
		SetFolderCustomFields(ctx, 1).
		SetCustomFields(*body).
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
from docspace_api_sdk.api.files.metadata_api import MetadataApi
from docspace_api_sdk.models import CustomFieldRequest, SetCustomFields

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = MetadataApi(api_client)

    body = SetCustomFields(
        fields=[CustomFieldRequest(name="Project code", value="A-42"), CustomFieldRequest(name="Client", value=None)],
    )

    result = api.set_folder_custom_fields(folder_id=1, set_custom_fields=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Files.MetadataApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.Arrays;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        MetadataApi api = new MetadataApi(apiClient);

        SetCustomFields body = new SetCustomFields()
                .fields(Arrays.asList(new CustomFieldRequest().name("Project code").value("A-42"), new CustomFieldRequest().name("Client").value(null)));

        CustomFieldValueArrayWrapper result = api.setFolderCustomFields(1, body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.MetadataApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.CustomFieldRequest
import onlyoffice.docspace.api.sdk.models.SetCustomFields

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(MetadataApi::class.java)

    val body = SetCustomFields(
        fields = listOf(CustomFieldRequest(name = "Project code", `value` = "A-42"), CustomFieldRequest(name = "Client", `value` = null))
    )

    val response = api.setFolderCustomFields(folderId = 1, setCustomFields = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Files\MetadataApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\CustomFieldRequest;
use OpenAPI\Client\Model\SetCustomFields;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new MetadataApi(null, $config);

$body = (new SetCustomFields())
    ->setFields([(new CustomFieldRequest())->setName("Project code")->setValue("A-42"), (new CustomFieldRequest())->setName("Client")->setValue(null)]);

$result = $api->setFolderCustomFields(folder_id: 1, set_custom_fields: $body);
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

api = DocspaceApiSdk::Files::MetadataApi.new

body = DocspaceApiSdk::SetCustomFields.new(
  fields: [DocspaceApiSdk::CustomFieldRequest.new(name: 'Project code', value: 'A-42'), DocspaceApiSdk::CustomFieldRequest.new(name: 'Client', value: nil)]
)

result = api.set_folder_custom_fields(1, body)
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

let body = SetCustomFields(
    fields: [CustomFieldRequest(name: "Project code", value: "A-42"), CustomFieldRequest(name: "Client", value: nil)]
)

let result = try await FilesMetadataApi.setFolderCustomFields(
    folderId: 1,
    setCustomFields: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    FilesMetadataApi,
    SetCustomFields,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FilesMetadataApi(config);

    const body: SetCustomFields = {
        fields: [{ name: "Project code", value: "A-42" }, { name: "Client", value: null }],
    };

    const response = await api.setFolderCustomFields({
        folderId: 1,
        setCustomFields: body,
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
| **200** | The custom fields of the folder with their values | [**CustomFieldValueArrayWrapper**](../../models/custom-field-value-array-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | Invalid custom fields or too many of them | - | - |
| **403** | The caller cannot create in the folder, or is not the manager of the room | - | - |
| **404** | No folder or room with this identifier exists | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**CustomFieldValueArrayWrapper**](../../models/custom-field-value-array-wrapper.md)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
