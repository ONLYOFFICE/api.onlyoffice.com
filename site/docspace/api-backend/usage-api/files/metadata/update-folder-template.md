# updateFolderTemplate

> MetadataOperationWrapper updateFolderTemplate(folderId, templateId, UpdateFolderMetadataTemplateRequest)

`PUT /api/2.0/files/metadata/folder/{folderId}/templates/{templateId}`

Update a template assignment on a folder

Turns the cascade of a metadata template on a folder or a room on or off. The template stays on the folder. First, assign the template with `PUT api/2.0/files/metadata/folder/{folderId}/templates`, or inherit it from a folder above. Requires the right to create content in the folder, or a room manager for a room itself. Other callers get 403. The root folders of sections also return 403. The call changes data. With `cascade` true, the template cascades with the given `conflictResolveType`. An inherited assignment becomes the folder's own. The call queues a pass, even if the cascade was already on. The response is that pass. Repeat `GET api/2.0/files/metadata/folder/{folderId}/templates/progress` until `isCompleted` is true. With `cascade` false or left out, the call turns the cascade off. The folder then keeps the template and its values. The entries below keep them as their own assignments. New entries no longer inherit the template from this folder. A running pass stops at its next batch. The response is then a completed operation without an ID, and the call ignores `conflictResolveType`. You can repeat the call. With `cascade` true, each call queues a new pass. It runs after the earlier passes in the same room or section. If a pass of this template with the same `conflictResolveType` has not started yet, the call returns it instead. The call returns 404 if the folder or template does not exist, or the template is not on the folder. If the body cannot be read, the call returns 400.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **folderId** | path | **Integer** (int32) | The folder ID. | [required] [example: `1`] |
| **templateId** | path | **Integer** (int32) | The ID of a template the folder already carries. | [required] [example: `1`] |
| **UpdateFolderMetadataTemplateRequest** | body | [**UpdateFolderMetadataTemplateRequest**](../../models/update-folder-metadata-template-request.md) | The new state of the assignment. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/files/metadata/folder/1/templates/1" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{}'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/metadata/folder/1/templates/1", requestOptions)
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

var body = new UpdateFolderMetadataTemplateRequest();

var result = await api.UpdateFolderTemplateAsync(
    folderId: 1,
    templateId: 1,
    updateFolderMetadataTemplateRequest: body);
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

	body := docspace_api_sdk.NewUpdateFolderMetadataTemplateRequest()

	result, _, err := client.FilesMetadataAPI.
		UpdateFolderTemplate(ctx, 1, 1).
		UpdateFolderMetadataTemplateRequest(*body).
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
from docspace_api_sdk.models import UpdateFolderMetadataTemplateRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = MetadataApi(api_client)

    body = UpdateFolderMetadataTemplateRequest()

    result = api.update_folder_template(
        folder_id=1,
        template_id=1,
        update_folder_metadata_template_request=body,
    )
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

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        MetadataApi api = new MetadataApi(apiClient);

        UpdateFolderMetadataTemplateRequest body = new UpdateFolderMetadataTemplateRequest();

        MetadataOperationWrapper result = api.updateFolderTemplate(1, 1, body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.MetadataApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.UpdateFolderMetadataTemplateRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(MetadataApi::class.java)

    val body = UpdateFolderMetadataTemplateRequest()

    val response = api.updateFolderTemplate(
        folderId = 1,
        templateId = 1,
        updateFolderMetadataTemplateRequest = body
    )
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
use OpenAPI\Client\Model\UpdateFolderMetadataTemplateRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new MetadataApi(null, $config);

$body = new UpdateFolderMetadataTemplateRequest();

$result = $api->updateFolderTemplate(
    folder_id: 1,
    template_id: 1,
    update_folder_metadata_template_request: $body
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

api = DocspaceApiSdk::Files::MetadataApi.new

body = DocspaceApiSdk::UpdateFolderMetadataTemplateRequest.new

result = api.update_folder_template(1, 1, body)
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

let body = UpdateFolderMetadataTemplateRequest()

let result = try await FilesMetadataApi.updateFolderTemplate(
    folderId: 1,
    templateId: 1,
    updateFolderMetadataTemplateRequest: body,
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
    UpdateFolderMetadataTemplateRequest,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FilesMetadataApi(config);

    const body: UpdateFolderMetadataTemplateRequest = {};

    const response = await api.updateFolderTemplate({
        folderId: 1,
        templateId: 1,
        updateFolderMetadataTemplateRequest: body,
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
| **200** | Cascade operation status; a completed operation without an ID when the cascade was turned off | [**MetadataOperationWrapper**](../../models/metadata-operation-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read | - | - |
| **403** | The caller cannot create in the folder, or is not the manager of the room | - | - |
| **404** | The folder or the template does not exist, or the template is not assigned to the folder | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**MetadataOperationWrapper**](../../models/metadata-operation-wrapper.md)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
