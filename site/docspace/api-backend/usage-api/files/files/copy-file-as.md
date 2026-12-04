# copyFileAs

> FileEntryBaseWrapper copyFileAs(fileId, CopyAsRequest)

`POST /api/2.0/files/file/{fileId}/copyas`

Copy a file

Copies a file into a folder under a new title and returns the copy. If the new title has another extension, the call converts the content. The extension of `destTitle` decides the action. The same extension as the source copies the content as it is. Another extension makes the document service convert it first. With `toForm=true`, the call converts a document into a PDF form. Requires read access to the file and the right to create files in the destination folder. Other callers get 403. The call changes data. Do not repeat it. Each call adds another copy. If `destFolderId` is neither a number nor a string, the call copies nothing and returns an empty body. It also returns 403 for an encrypted file, and for a file or a destination in a private room. If the file or the folder does not exist, the call returns 404. If the copy exceeds the storage quota or the converted content exceeds the maximum upload size, the call returns 402. If the installation does not accept the format of the new title, the call returns 415. If the new title is empty and the source has no extension, the call returns 400. To copy many items without conversion, use `PUT api/2.0/files/fileops/copy`. If the destination folder is in a full connected storage other than SharePoint, the call returns 400. The user has to free up space there first.  Raises the `file.created` webhook. Raises the `file.uploaded` webhook as well when the copy is converted to another format.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **fileId** | path | **Integer** (int32) | The file to copy. | [required] [example: `1`] |
| **CopyAsRequest** | body | [**CopyAsRequest**](../../models/copy-as-request.md) | The title, the destination and the conversion options of the copy. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/file/1/copyas" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "destTitle": "Document Copy.docx",
    "destFolderId": 1
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "destTitle": "Document Copy.docx",
  "destFolderId": 1
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/file/1/copyas", requestOptions)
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

var body = new CopyAsRequest(
    destTitle: "Document Copy.docx",
    destFolderId: new CopyAsRequestDestFolderId(1));

var result = await api.CopyFileAsAsync(fileId: 1, copyAsRequest: body);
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

	body := docspace_api_sdk.NewCopyAsRequest(
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("Document Copy.docx")),
		docspace_api_sdk.CopyAsRequestDestFolderId{Int32: docspace_api_sdk.PtrInt32(1)},
	)

	result, _, err := client.FilesFilesAPI.
		CopyFileAs(ctx, 1).
		CopyAsRequest(*body).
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
from docspace_api_sdk.models import CopyAsRequest, CopyAsRequestDestFolderId

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = FilesApi(api_client)

    body = CopyAsRequest(
        dest_title="Document Copy.docx",
        dest_folder_id=CopyAsRequestDestFolderId(1),
    )

    result = api.copy_file_as(file_id=1, copy_as_request=body)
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

        CopyAsRequest body = new CopyAsRequest()
                .destTitle("Document Copy.docx")
                .destFolderId(new CopyAsRequestDestFolderId());

        FileEntryBaseWrapper result = api.copyFileAs(1, body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.FilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.CopyAsRequest
import onlyoffice.docspace.api.sdk.models.CopyAsRequestDestFolderId

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(FilesApi::class.java)

    val body = CopyAsRequest(
        destTitle = "Document Copy.docx",
        destFolderId = CopyAsRequestDestFolderId()
    )

    val response = api.copyFileAs(fileId = 1, copyAsRequest = body)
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
use OpenAPI\Client\Model\CopyAsRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new FilesApi(null, $config);

$body = (new CopyAsRequest())
    ->setDestTitle("Document Copy.docx")
    ->setDestFolderId(1);

$result = $api->copyFileAs(file_id: 1, copy_as_request: $body);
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

body = DocspaceApiSdk::CopyAsRequest.new(dest_title: 'Document Copy.docx', dest_folder_id: 1)

result = api.copy_file_as(1, body)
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

let body = CopyAsRequest(
    destTitle: "Document Copy.docx",
    destFolderId: CopyAsRequestDestFolderId.typeInt(1)
)

let result = try await FilesApi.copyFileAs(
    fileId: 1,
    copyAsRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    CopyAsRequest,
    FilesApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FilesApi(config);

    const body: CopyAsRequest = { destTitle: "Document Copy.docx", destFolderId: 1 };

    const response = await api.copyFileAs({ fileId: 1, copyAsRequest: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The copy that was created | [**FileEntryBaseWrapper**](../../models/file-entry-base-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `destTitle` or `destFolderId`, or the new title is empty while the source file has no extension, or the connected storage other than SharePoint that holds the destination folder has no free space left in its own account; free up space there and repeat the call | - | - |
| **402** | The copy does not fit into the storage quota of the portal, the room or the user, or the converted content exceeds the maximum upload size | - | - |
| **403** | The caller may not read the file, the destination folder does not exist, the caller may not create files in it, or the file or the destination lies in a private room | - | - |
| **404** | The file or the destination folder does not exist | - | - |
| **415** | The installation filters uploads and does not accept the format of the new title | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**FileEntryBaseWrapper**](../../models/file-entry-base-wrapper.md)

## Third-party storage

For a file or folder in a connected third-party storage the identifier is a string such as `sbox-42`, and the call differs in these parts only:

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **fileId** | path | **String** | The file to copy. | [required] [example: `sbox-42-L1JlcG9ydC5kb2N4`] |


## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
