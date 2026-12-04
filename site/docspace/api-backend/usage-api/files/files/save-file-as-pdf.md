# saveFileAsPdf

> FileWrapper saveFileAsPdf(id, SaveAsPdfRequest)

`POST /api/2.0/files/file/{id}/saveaspdf`

Save a file as PDF

Converts a file to PDF and saves the PDF as a new file in the folder from the body. It returns the created file, and the source stays as it is. The call adds `.pdf` to `title`. An empty `title` uses the name of the source. The document service converts the file within the request, so the call takes as long as the conversion. Requires read access to the source file and the right to create files in the destination folder. Other callers get 403. The call changes data. Do not repeat it. Each call adds another PDF with the same title. In a third-party storage, each PDF gets a unique title instead. The call marks the result as new in the room. It saves the result as a PDF form if the portal recognizes the source as a form. If the body has no `folderId` or `title`, the call returns 400. If the file or the folder does not exist, the call returns 404. If the PDF exceeds the storage quota, the call returns 402. To convert the file itself, use `PUT api/2.0/files/file/{fileId}/checkconversion`. If the destination folder is in a full connected storage other than SharePoint, the call returns 400. The user has to free up space there first.  Raises the `file.created` webhook.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **id** | path | **Integer** (int32) | The file to convert; it is left untouched. | [required] [example: `1`] |
| **SaveAsPdfRequest** | body | [**SaveAsPdfRequest**](../../models/save-as-pdf-request.md) | The destination folder and the name of the PDF. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/file/1/saveaspdf" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "folderId": 1,
    "title": "My Document"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "folderId": 1,
  "title": "My Document"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/file/1/saveaspdf", requestOptions)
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

var body = new SaveAsPdfRequest(folderId: 1, title: "My Document");

var result = await api.SaveFileAsPdfAsync(id: 1, saveAsPdfRequest: body);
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

	body := docspace_api_sdk.NewSaveAsPdfRequest(
		1,
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("My Document")),
	)

	result, _, err := client.FilesFilesAPI.
		SaveFileAsPdf(ctx, 1).
		SaveAsPdfRequest(*body).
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
from docspace_api_sdk.api.files.files_api import FilesApi
from docspace_api_sdk.models import SaveAsPdfRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = FilesApi(api_client)

    body = SaveAsPdfRequest(folder_id=1, title="My Document")

    result = api.save_file_as_pdf(id=1, save_as_pdf_request=body)
    print(result)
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

        SaveAsPdfRequest body = new SaveAsPdfRequest().folderId(1).title("My Document");

        FileWrapper result = api.saveFileAsPdf(1, body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.FilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.SaveAsPdfRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(FilesApi::class.java)

    val body = SaveAsPdfRequest(folderId = 1, title = "My Document")

    val response = api.saveFileAsPdf(id = 1, saveAsPdfRequest = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Files\FilesApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\SaveAsPdfRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new FilesApi(null, $config);

$body = (new SaveAsPdfRequest())
    ->setFolderId(1)
    ->setTitle("My Document");

$result = $api->saveFileAsPdf(id: 1, save_as_pdf_request: $body);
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

api = DocspaceApiSdk::Files::FilesApi.new

body = DocspaceApiSdk::SaveAsPdfRequest.new(folder_id: 1, title: 'My Document')

result = api.save_file_as_pdf(1, body)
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

let body = SaveAsPdfRequest(folderId: 1, title: "My Document")

let result = try await FilesApi.saveFileAsPdf(
    id: 1,
    saveAsPdfRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    FilesApi,
    SaveAsPdfRequest,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FilesApi(config);

    const body: SaveAsPdfRequest = { folderId: 1, title: "My Document" };

    const response = await api.saveFileAsPdf({ id: 1, saveAsPdfRequest: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The PDF file that was created | [**FileWrapper**](../../models/file-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `folderId` or `title`, or the connected storage other than SharePoint that holds the destination folder has no free space left in its own account; free up space there and repeat the call | - | - |
| **402** | The PDF does not fit into the storage quota of the portal, the room or the user | - | - |
| **403** | The caller cannot read the source file or may not create files in the destination folder | - | - |
| **404** | The source file or the destination folder does not exist | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**FileWrapper**](../../models/file-wrapper.md)

## Third-party storage

For a file or folder in a connected third-party storage the identifier is a string such as `sbox-42`, and the call differs in these parts only:

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **id** | path | **String** | The file to convert; it is left untouched. | [required] [example: `sbox-42-L1JlcG9ydC5kb2N4`] |
| **ThirdPartySaveAsPdfRequest** | body | [**ThirdPartySaveAsPdfRequest**](../../models/third-party-save-as-pdf-request.md) | The destination folder and the name of the PDF. | [required] |

Return type: [**ThirdPartyFileWrapper**](../../models/third-party-file-wrapper.md)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
