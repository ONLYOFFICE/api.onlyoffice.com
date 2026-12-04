# createFile

> FileWrapper createFile(folderId, CreateFileRequest)

`POST /api/2.0/files/{folderId}/file`

Create a file

Creates a file in a folder and returns the stored file. The extension in `title` decides the format. The call changes a known text, spreadsheet, or presentation extension to DOCX, XLSX, or PPTX. It adds DOCX to a title without an extension. It keeps an unknown extension and the few formats that the portal stores as they are. With `enableExternalExt=true`, the call keeps the extension of `title` in lower case and does not change the format. If `templateId` is set, the call copies that file, which the caller must be able to read. A numeric `templateId` is set even when it is 0. Otherwise, `formId` copies a template from the template gallery. Without both, the call uses the blank template of the format in the caller's language. Requires the right to create files in the folder. Other callers get 403. The call changes data. Do not repeat it. Each call creates another file. The call returns 403 in the Rooms root, the archive, and the template sections, even for a DocSpace admin. It also returns 403 for a missing or unreadable `templateId` file. The call returns 404 for an unknown `formId` or a gallery template without a file of this format. With a `formId`, it also returns 404 when no template gallery is configured. A string `templateId` that matches no third-party file also returns 404. The call returns 502 if the template gallery is unreachable, takes over 30 seconds, or answers with an error. It also returns 502 if the gallery sends no template list or a list over 1 MB. A gallery or file address the server cannot request also returns 502. A file over 50 MB also returns 502. A PDF without a PDF header in its first 1024 bytes also returns 502. A DOCX, XLSX, or PPTX without a ZIP signature also returns 502. A failed creation can make up to 3 list requests and 3 file requests. The server counts download requests per gallery host over 30 seconds. A request fails if it cannot connect or times out. It also fails on a server error, Request Timeout, or Too Many Requests. A template file's error status is not a failure. The server stops asking that host for 30 seconds after a failed request. This happens when at least half of 5 or more requests failed. Meanwhile, requests to that host fail immediately, and the call returns 502. This holds for all portals of the server process. The gallery availability check can still return `true` then. If the new file exceeds the storage quota, the call returns 402. The call returns 400 if `title` is missing, empty, or too long. To create the file in your own section, use `POST api/2.0/files/@my/file`. If the folder is in a full connected storage other than SharePoint, the call returns 400. The user has to free up space there first.  Raises the `file.created` webhook.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **folderId** | path | **Integer** (int32) | The folder the file is created in. | [required] [example: `1`] |
| **CreateFileRequest** | body | [**CreateFileRequest**](../../models/create-file-request.md) | The title of the new file and the source of its content. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/1/file" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Document.docx"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "title": "New Document.docx"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/1/file", requestOptions)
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

var body = new CreateFileRequest(title: "New Document.docx");

var result = await api.CreateFileAsync(folderId: 1, createFileRequest: body);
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

	body := docspace_api_sdk.NewCreateFileRequest(
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("New Document.docx")),
	)

	result, _, err := client.FilesFilesAPI.
		CreateFile(ctx, 1).
		CreateFileRequest(*body).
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
from docspace_api_sdk.models import CreateFileRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = FilesApi(api_client)

    body = CreateFileRequest(title="New Document.docx")

    result = api.create_file(folder_id=1, create_file_request=body)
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

        CreateFileRequest body = new CreateFileRequest().title("New Document.docx");

        FileWrapper result = api.createFile(1, body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.FilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.CreateFileRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(FilesApi::class.java)

    val body = CreateFileRequest(title = "New Document.docx")

    val response = api.createFile(folderId = 1, createFileRequest = body)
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
use OpenAPI\Client\Model\CreateFileRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new FilesApi(null, $config);

$body = (new CreateFileRequest())->setTitle("New Document.docx");

$result = $api->createFile(folder_id: 1, create_file_request: $body);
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

body = DocspaceApiSdk::CreateFileRequest.new(title: 'New Document.docx')

result = api.create_file(1, body)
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

let body = CreateFileRequest(title: "New Document.docx")

let result = try await FilesApi.createFile(
    folderId: 1,
    createFileRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    CreateFileRequest,
    FilesApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FilesApi(config);

    const body: CreateFileRequest = { title: "New Document.docx" };

    const response = await api.createFile({ folderId: 1, createFileRequest: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The file created in the folder: its id and the title the portal actually stored, whose extension may differ from the requested one; `thumbnailStatus` says whether the preview is already built | [**FileWrapper**](../../models/file-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `title`, or the title is empty or longer than 165 characters, or the connected storage other than SharePoint that holds the folder has no free space left in its own account; free up space there and repeat the call | - | - |
| **402** | The new file does not fit into the storage quota of the portal, the room or the user | - | - |
| **403** | The caller may not create files in the folder, the folder does not exist or is a section where files cannot be created, the `templateId` file does not exist or cannot be read, or the file is not a PDF and the folder lies in a form-filling room | - | - |
| **404** | The folder id or `templateId` is a string that is not the id of an item in a known third-party storage, or the template gallery has no template with this `formId` or no file of the title's format for it, or a `formId` is given and no template gallery is configured | - | - |
| **502** | The template gallery that `formId` refers to cannot be reached, took more than 30 seconds, answered with an error, without its template list or with a list over 1 MB, named a file at an address the server cannot request, or returned a file over 50 MB, a PDF without a PDF header in its first 1024 bytes, or a DOCX, XLSX, or PPTX without a ZIP signature; or the configured gallery address is not an http or https address; or a failed download request left at least half of 5 or more requests to the gallery host within 30 seconds failed (could not connect, timed out, or got a server error, Request Timeout or Too Many Requests), so the server stops asking it for 30 seconds | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**FileWrapper**](../../models/file-wrapper.md)

## Third-party storage

For a file or folder in a connected third-party storage the identifier is a string such as `sbox-42`, and the call differs in these parts only:

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **folderId** | path | **String** | The folder the file is created in. | [required] [example: `sbox-42`] |

Return type: [**ThirdPartyFileWrapper**](../../models/third-party-file-wrapper.md)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
