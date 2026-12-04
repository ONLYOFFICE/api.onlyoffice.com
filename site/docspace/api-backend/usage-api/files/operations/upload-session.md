# uploadSession

> UploadSessionResponseWrapper uploadSession(folderId, sessionId, file)

`POST /api/2.0/files/{folderId}/session/{sessionId}`

Upload the next chunk

Uploads the next part of a file to a chunked upload session. Send the part as the multipart `File` field. The call adds parts in the order they arrive. Do not send two parts to one session at the same time. Only the user who opened the session can call it. Other callers get 403. The call finds the session by its ID and ignores the folder in the path. The call changes data. Do not repeat a part. The session stores a repeated part as the next part. Then the file has that part twice, or the session never stores the file. While bytes are missing, the response has `uploaded` false. When the parts reach the size of the session, the call stores the file. It then returns 201, `uploaded` true, and the file in `file`. A session below `chunkUploadSize` from `GET api/2.0/files/settings` stores the file on the first call. It needs no `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. After the call that stores the file, a repeated call returns 404. The call returns 400 if the request has no `File` part. It returns 402 if the part is over `chunkUploadSize`, or the file is over a quota or size limit. If the session does not exist, is finalized, or has expired, the call returns 404. If the file is not a PDF and the room is a form-filling room, the call returns 403. If the target folder is in a full connected storage other than SharePoint, the call can return 400. The user has to free up space there first.  Raises the `file.uploaded` webhook on the request that completes the upload, without `file.created`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **folderId** | path | **Integer** (int32) | The folder the session was opened against. It is part of the route only and is not matched against the session, which is found by its own id. | [required] [example: `1`] |
| **sessionId** | path | **String** | The session this part belongs to, as returned in `id` when it was created; the parts of one session must be sent one after another, not in parallel. | [required] [example: `9f1c7a2b4d3e4f5a8b6c0d1e2f3a4b5c`] |
| **file** | form | **File** (binary) | The next part of the file, sent as the multipart field of the same name. Parts are appended in the order they arrive, and a part larger than the portal chunk size is refused. | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/1/session/9f1c7a2b4d3e4f5a8b6c0d1e2f3a4b5c" \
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

fetch("https://yourportal.onlyoffice.com/api/2.0/files/1/session/9f1c7a2b4d3e4f5a8b6c0d1e2f3a4b5c", requestOptions)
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

var api = new OperationsApi(config);

var result = await api.UploadSessionAsync(
    folderId: 1,
    sessionId: "9f1c7a2b4d3e4f5a8b6c0d1e2f3a4b5c",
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

	result, _, err := client.FilesOperationsAPI.
		UploadSession(ctx, 1, "9f1c7a2b4d3e4f5a8b6c0d1e2f3a4b5c").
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
from docspace_api_sdk.api.files.operations_api import OperationsApi

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = OperationsApi(api_client)

    result = api.upload_session(
        folder_id=1,
        session_id="9f1c7a2b4d3e4f5a8b6c0d1e2f3a4b5c",
        file="file.docx",
    )
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Files.OperationsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.io.File;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        OperationsApi api = new OperationsApi(apiClient);

        UploadSessionResponseWrapper result = api.uploadSession(1, "9f1c7a2b4d3e4f5a8b6c0d1e2f3a4b5c", new File("file.docx"));
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.OperationsApi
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

    val api = apiClient.createService(OperationsApi::class.java)

    val response = api.uploadSession(
        folderId = 1,
        sessionId = "9f1c7a2b4d3e4f5a8b6c0d1e2f3a4b5c",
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

use OpenAPI\Client\Api\Files\OperationsApi;
use OpenAPI\Client\Configuration;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new OperationsApi(null, $config);

$result = $api->uploadSession(
    folder_id: 1,
    session_id: "9f1c7a2b4d3e4f5a8b6c0d1e2f3a4b5c",
    file: new SplFileObject("file.docx")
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

api = DocspaceApiSdk::Files::OperationsApi.new

result = api.upload_session(
  1,
  '9f1c7a2b4d3e4f5a8b6c0d1e2f3a4b5c',
  file: File.new('file.docx')
)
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

let result = try await FilesOperationsApi.uploadSession(
    folderId: 1,
    sessionId: "9f1c7a2b4d3e4f5a8b6c0d1e2f3a4b5c",
    file: URL(fileURLWithPath: "file.docx"),
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { Configuration, OperationsApi } from "@onlyoffice/docspace-api-sdk";
import { readFileSync } from "node:fs";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new OperationsApi(config);

    const response = await api.uploadSession({
        folderId: 1,
        sessionId: "9f1c7a2b4d3e4f5a8b6c0d1e2f3a4b5c",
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
| **200** | The part is stored and bytes are still missing; `uploaded` is false | [**UploadSessionResponseWrapper**](../../models/upload-session-response-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **201** | The last part has arrived and the file is stored; `uploaded` is true and `file` holds the file | [**UploadSessionResponseWrapper**](../../models/upload-session-response-wrapper.md) | - |
| **400** | The request has no `File` part, or the connected storage other than SharePoint that holds the target folder has no free space left in its own account; free up space there and repeat the call | - | - |
| **402** | The part is larger than `chunkUploadSize`, or storing the file would exceed a storage quota or size limit | - | - |
| **403** | The session was opened by another user, or a file that is not a PDF is stored in a form-filling room | - | - |
| **404** | No open session with the specified ID in this folder: it never existed, was finalized or aborted, has expired, or belongs to another folder | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**UploadSessionResponseWrapper**](../../models/upload-session-response-wrapper.md)

## Third-party storage

For a file or folder in a connected third-party storage the identifier is a string such as `sbox-42`, and the call differs in these parts only:

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **folderId** | path | **String** | The folder the session was opened against. It is part of the route only and is not matched against the session, which is found by its own id. | [required] [example: `sbox-42`] |

Return type: [**ThirdPartyUploadSessionResponseWrapper**](../../models/third-party-upload-session-response-wrapper.md)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: multipart/form-data
- **Accept**: application/json
