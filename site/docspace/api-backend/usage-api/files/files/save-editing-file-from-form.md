# saveEditingFileFromForm

> FileWrapper saveEditingFileFromForm(fileId, downloadUri, fileExtension, file, forcesave)

`PUT /api/2.0/files/file/{fileId}/saveediting`

Save edited file content

Replaces the content of a file with an edited copy and returns the file. Send the content as the `File` part of a `multipart/form-data` body. Without that part, the call saves the raw request body. An empty body then empties the file. The call does not download content from `downloadUri`. It reads only the extension from it, when `fileExtension` is empty. If `fileExtension` differs from the stored format, the portal converts the content. If a third-party storage cannot convert it, the portal saves a renamed copy. Requires editing access to the file. Other callers get 403. The call changes data. Do not repeat it. Each call adds a version. If the last save of the file was an autosave, the call replaces that version instead. With `forcesave` true, the call saves an autosave and keeps the editing session open. Without it, the call closes a session opened with `editingAlone` true. The call returns 403 if the file is locked by another user, is in Trash, or is encrypted. It also returns 403 for a file in a private room. Without `forcesave`, it also returns 403 while the file is open for co-editing. If the file does not exist, the call returns 404. If a string `fileId` points to a storage account that is not connected, the call returns 400. If the content exceeds the storage quota, it returns 402. For large content, use `POST api/2.0/files/file/{fileId}/edit_session`. If the file is in a full connected storage other than SharePoint, the call returns 400. The user has to free up space there first.  Raises the `file.updated` webhook for the saved file, also for a renamed copy in third-party storage, never `file.created`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **fileId** | path | **Integer** (int32) | The file whose content is replaced. The submitted content is written onto this file, so it has to be the file the editing session was opened on rather than a copy of it. | [required] [example: `1`] |
| **downloadUri** | query | **String** | An address the document service saved the document at. This operation does not fetch the content from it - the content always comes from the request body - and reads it only for the extension, when no file extension is given. | [optional] [example: `https://example.com/file.txt`] |
| **fileExtension** | form | **String** | The format the submitted content is in, with the leading dot, as in `.docx`. When it differs from the format the file is stored in, the portal converts the content before saving it. Left empty, the extension is read off the download address, and failing that the stored format is assumed. | [optional] |
| **file** | form | **File** (binary) | The edited content, sent as the `File` part of a `multipart/form-data` body. When the part is missing the raw request body is saved as the content instead, so an empty body empties the file. | [optional] |
| **forcesave** | form | **Boolean** | Records the write as an editor autosave: the file keeps its running editing session and the previous autosave revision is overwritten. Left off, the write closes the solo editing session, is refused while somebody else has the file open, and adds a version to the history. | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/files/file/1/saveediting" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F "file=@file.docx"
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const fs = require("node:fs");

const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const formdata = new FormData();
formdata.append("file", new Blob([fs.readFileSync("file.docx")]), "file.docx");

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: formdata,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/file/1/saveediting", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.Files;
using DocSpace.API.SDK.Client;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new FilesApi(config);

var result = await api.SaveEditingFileFromFormAsync(
    fileId: 1,
    file: new FileParameter("file.docx", File.OpenRead("file.docx")));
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
	"os"

	docspace_api_sdk "github.com/ONLYOFFICE/docspace-api-sdk-go/v4"
)

func main() {
	cfg := docspace_api_sdk.NewConfiguration()
	cfg.Servers = docspace_api_sdk.ServerConfigurations{
		{URL: "https://yourportal.onlyoffice.com"},
	}

	client := docspace_api_sdk.NewAPIClient(cfg)
	ctx := context.WithValue(context.Background(), docspace_api_sdk.ContextAccessToken, "YOUR_API_KEY")

	file, err := os.Open("file.docx")
	if err != nil {
		log.Fatal(err)
	}
	defer file.Close()

	result, _, err := client.FilesFilesAPI.
		SaveEditingFileFromForm(ctx, 1).
		File(file).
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

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = FilesApi(api_client)

    result = api.save_editing_file_from_form(file_id=1, file="file.docx")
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

import java.io.File;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        FilesApi api = new FilesApi(apiClient);

        FileWrapper result = api.saveEditingFileFromForm(
                1, // fileId
                null, // downloadUri
                null, // fileExtension
                new File("file.docx"), // _file
                null // forcesave
        );
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.FilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient

import java.io.File
import kotlinx.coroutines.runBlocking
import okhttp3.MultipartBody
import okhttp3.RequestBody.Companion.asRequestBody

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(FilesApi::class.java)

    val response = api.saveEditingFileFromForm(
        fileId = 1,
        file = MultipartBody.Part.createFormData("file", "file.docx", File("file.docx").asRequestBody())
    )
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

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new FilesApi(null, $config);

$result = $api->saveEditingFileFromForm(file_id: 1, file: new SplFileObject("file.docx"));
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

result = api.save_editing_file_from_form(1, file: File.new('file.docx'))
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

let result = try await FilesApi.saveEditingFileFromForm(
    fileId: 1,
    file: URL(fileURLWithPath: "file.docx"),
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { Configuration, FilesApi } from "@onlyoffice/docspace-api-sdk";
import { readFileSync } from "node:fs";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FilesApi(config);

    const response = await api.saveEditingFileFromForm({
        fileId: 1,
        file: new File([readFileSync("file.docx")], "file.docx"),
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
| **200** | The file is saved and the stored version is returned | [**FileWrapper**](../../models/file-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | A form field has the wrong type, or a third-party file identifier refers to a storage account that is not connected, or the connected storage other than SharePoint that holds the file has no free space left in its own account; free up space there and repeat the call | - | - |
| **402** | The content does not fit into the portal's storage quota, even with the overshoot allowed for editor saves | - | - |
| **403** | The caller cannot edit the file, or it is locked, in Trash, or open in somebody else's editing session | - | - |
| **404** | The file id resolves to nothing | - | - |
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
| **fileId** | path | **String** | The file whose content is replaced. The submitted content is written onto this file, so it has to be the file the editing session was opened on rather than a copy of it. | [required] [example: `sbox-42-L1JlcG9ydC5kb2N4`] |

Return type: [**ThirdPartyFileWrapper**](../../models/third-party-file-wrapper.md)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: multipart/form-data
- **Accept**: application/json
