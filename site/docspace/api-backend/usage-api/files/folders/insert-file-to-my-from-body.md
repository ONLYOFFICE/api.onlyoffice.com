# insertFileToMyFromBody

> FileWrapper insertFileToMyFromBody(file, title, createNewIfExist, keepConvertStatus, stream.canRead, stream.canWrite, stream.canSeek, stream.canTimeout, stream.length, stream.position, stream.readTimeout, stream.writeTimeout)

`POST /api/2.0/files/@my/insert`

Insert a file into My documents

Stores one file in My documents of the caller and returns it. Send the content as a `multipart/form-data` part or as the raw request body. The call names the file by `title`, not by the name of the part. Any signed-in user can call it, except a guest. A guest has no My documents, so the call returns 404. If the account cannot create files there, the call returns 403. The call changes data. By default, a file with the same title gets a new version. If that file is locked or open in the editor, the call stores a second file with the same title. With `createNewIfExist` set to true, the call adds a numeric suffix to the new title. Do not repeat the call. Each call adds a version or a file. The portal queues the conversion of the formats in `extsMustConvert` of `GET api/2.0/files/settings`. The call returns 402 if the file is over the size limit of one request or the storage quota. Send a large file through `POST api/2.0/files/{folderId}/upload/create_session`. If the installation does not allow the file extension, the call returns 415. To store a file in another folder, use `POST api/2.0/files/{folderId}/insert`.  Raises the `file.created` and `file.uploaded` webhooks for a new file and for a new version of an existing file.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **file** | form | **File** (binary) | The content to store, sent as a `multipart/form-data` part. The same content may instead be sent as the raw request body, which is what a client that cannot build a form does; when both are present the form part wins. | [optional] |
| **title** | form | **String** | The name to store the file under, extension included. It wins over the name of the uploaded part, which is the reason to choose this operation over the plain upload, and it is the only name available when the content arrives as a raw body. Characters a title cannot hold are replaced with underscores and the name is cut to 170 characters before the file is stored. | [optional] |
| **createNewIfExist** | form | **Boolean** | Settles the clash with a file already carrying that title: left out, the content is written as the next version of that file; set to true, both survive and the new one gets a numeric suffix in its title. | [optional] |
| **keepConvertStatus** | form | **Boolean** | Decides whether the outcome of the background conversion outlives the conversion itself. True keeps the queue record, so `GET api/2.0/files/file/{fileId}/checkconversion` can still report the result or the error; left out, the record is cleared the moment the conversion ends and that call finds nothing. | [optional] |
| **stream.canRead** | form | **Boolean** |  | [optional] |
| **stream.canWrite** | form | **Boolean** |  | [optional] |
| **stream.canSeek** | form | **Boolean** |  | [optional] |
| **stream.canTimeout** | form | **Boolean** |  | [optional] |
| **stream.length** | form | **Long** (int64) |  | [optional] |
| **stream.position** | form | **Long** (int64) |  | [optional] |
| **stream.readTimeout** | form | **Integer** (int32) |  | [optional] |
| **stream.writeTimeout** | form | **Integer** (int32) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/@my/insert" \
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
  method: "POST",
  headers: myHeaders,
  body: formdata,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/@my/insert", requestOptions)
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

var api = new FoldersApi(config);

var result = await api.InsertFileToMyFromBodyAsync(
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

	result, _, err := client.FilesFoldersAPI.
		InsertFileToMyFromBody(ctx).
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
from docspace_api_sdk.api.files.folders_api import FoldersApi

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = FoldersApi(api_client)

    result = api.insert_file_to_my_from_body(file="file.docx")
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Files.FoldersApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.io.File;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        FoldersApi api = new FoldersApi(apiClient);

        FileWrapper result = api.insertFileToMyFromBody(
                new File("file.docx"), // _file
                null, // title
                null, // createNewIfExist
                null, // keepConvertStatus
                null, // streamCanRead
                null, // streamCanWrite
                null, // streamCanSeek
                null, // streamCanTimeout
                null, // streamLength
                null, // streamPosition
                null, // streamReadTimeout
                null // streamWriteTimeout
        );
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.FoldersApi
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

    val api = apiClient.createService(FoldersApi::class.java)

    val response = api.insertFileToMyFromBody(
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

use OpenAPI\Client\Api\Files\FoldersApi;
use OpenAPI\Client\Configuration;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new FoldersApi(null, $config);

$result = $api->insertFileToMyFromBody(file: new SplFileObject("file.docx"));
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

api = DocspaceApiSdk::Files::FoldersApi.new

result = api.insert_file_to_my_from_body(file: File.new('file.docx'))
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

let result = try await FilesFoldersApi.insertFileToMyFromBody(
    file: URL(fileURLWithPath: "file.docx"),
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { Configuration, FoldersApi } from "@onlyoffice/docspace-api-sdk";
import { readFileSync } from "node:fs";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FoldersApi(config);

    const response = await api.insertFileToMyFromBody({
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
| **200** | The stored file, with the identifier, version and title it was saved under | [**FileWrapper**](../../models/file-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **402** | The file exceeds the single-request upload limit, or storing it would exceed a storage quota or size limit | - | - |
| **403** | Creating a file in the personal section is not allowed for this account | - | - |
| **404** | The caller has no personal section, so there is nothing to store the file in | - | - |
| **415** | The installation restricts uploadable formats and the file extension is not among them | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **400** | Bad Request. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**FileWrapper**](../../models/file-wrapper.md)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: multipart/form-data
- **Accept**: application/json
