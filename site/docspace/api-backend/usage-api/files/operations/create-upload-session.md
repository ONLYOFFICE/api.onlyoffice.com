# createUploadSession

> ChunkedUploadSessionResultWrapper createUploadSession(folderId, SessionRequest)

`POST /api/2.0/files/{folderId}/upload/create_session`

Chunked upload

Opens a chunked upload session for a file in the folder and returns it in a success envelope. This call is deprecated. Use `POST api/2.0/files/{folderId}/session`, which returns the same session without the envelope. No content is stored yet. Send the parts to `POST api/2.0/files/{folderId}/session/{sessionId}/upload`. Each part is at most `chunkUploadSize` from `GET api/2.0/files/settings`. Then store the file with `PUT api/2.0/files/{folderId}/session/{sessionId}/finalize`. Requires the right to create content in the folder. Other callers get 403. In a room, its owner, room managers, and content creators have it. A guest has it there only as a content creator. In My documents, the owner and anyone with read and write access to the folder have it. A section root, an archived room, and an AI agent root also return 403. In an AI project, the right to chat in the project is required instead. The file is stored in the project itself, visible to its uploader only. There, `relativePath` returns 403. A file that is neither a picture nor a document with readable text returns 400. The call changes data. A repeated call opens another session. It creates the folders of `relativePath` that do not exist yet. If the folder has a file with this name, `createNewIfExist` true stores a copy with a numeric suffix. With false, the upload adds a new version to that file if the caller can edit it. A guest never adds a version this way. A session expires 12 hours after it opens or gets its last part. A missing folder returns 404. The call returns 400 for a negative `fileSize`. In a private room, it also returns 400 if the name is not a lowercase UUID with an optional extension. The call returns 402 if `fileSize` is over the limit for chunked uploads or for a knowledge folder. It returns 403 if a private room gets a file without `encrypted`, or a knowledge folder gets an unsupported format. It also returns 403 for a `relativePath` into a knowledge folder or an instructions room. If the installation does not allow uploads with this extension, the call returns 415. If the folder is in a full Google Drive or OneDrive storage, the call returns 400. This holds for a `fileSize` of `chunkUploadSize` or more. Box, Dropbox and WebDAV storages refuse later, when the file is stored. The user has to free up space there first.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **folderId** | path | **Integer** (int32) | The folder that receives the file; take the id from a listing such as `GET api/2.0/files/@root`. A room or an ordinary folder inside one is accepted, a section root is not. | [required] [example: `1`] |
| **SessionRequest** | body | [**SessionRequest**](../../models/session-request.md) | The file the session is opened for, and how a clash with an existing name is settled. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/1/upload/create_session" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "fileName": "My Document.docx"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "fileName": "My Document.docx"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/1/upload/create_session", requestOptions)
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

var api = new OperationsApi(config);

var body = new SessionRequest(fileName: "My Document.docx");

var result = await api.CreateUploadSessionAsync(folderId: 1, sessionRequest: body);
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

	body := docspace_api_sdk.NewSessionRequest(
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("My Document.docx")),
	)

	result, _, err := client.FilesOperationsAPI.
		CreateUploadSession(ctx, 1).
		SessionRequest(*body).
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
from docspace_api_sdk.models import SessionRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = OperationsApi(api_client)

    body = SessionRequest(file_name="My Document.docx")

    result = api.create_upload_session(folder_id=1, session_request=body)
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

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        OperationsApi api = new OperationsApi(apiClient);

        SessionRequest body = new SessionRequest().fileName("My Document.docx");

        ChunkedUploadSessionResultWrapper result = api.createUploadSession(1, body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.OperationsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.SessionRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(OperationsApi::class.java)

    val body = SessionRequest(fileName = "My Document.docx")

    val response = api.createUploadSession(folderId = 1, sessionRequest = body)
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
use OpenAPI\Client\Model\SessionRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new OperationsApi(null, $config);

$body = (new SessionRequest())->setFileName("My Document.docx");

$result = $api->createUploadSession(folder_id: 1, session_request: $body);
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

body = DocspaceApiSdk::SessionRequest.new(file_name: 'My Document.docx')

result = api.create_upload_session(1, body)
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

let body = SessionRequest(fileName: "My Document.docx")

let result = try await FilesOperationsApi.createUploadSession(
    folderId: 1,
    sessionRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    OperationsApi,
    SessionRequest,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new OperationsApi(config);

    const body: SessionRequest = { fileName: "My Document.docx" };

    const response = await api.createUploadSession({ folderId: 1, sessionRequest: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The created session, wrapped in the success envelope | [**ChunkedUploadSessionResultWrapper**](../../models/chunked-upload-session-result-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read, has no `fileName`, `fileSize` is negative, the name of a file in a private room is not a lowercase UUID with an optional lowercase extension, a file going into an AI project is neither a picture nor a document with readable text, or, for a `fileSize` of `chunkUploadSize` or more, the Google Drive or OneDrive storage that holds the target folder has no free space left in its own account; free up space there and repeat the call | - | - |
| **402** | The declared `fileSize` exceeds the portal limit for chunked uploads or the size allowed in a knowledge folder | - | - |
| **403** | The caller cannot add content to the target folder or, for an AI project, cannot chat in it, the folder is a section root, a knowledge folder does not accept this format, a `relativePath` points into a knowledge folder, an instructions room or an AI project, or the file going into a private room is not marked `encrypted` | - | - |
| **404** | No folder with the specified ID | - | - |
| **415** | The installation restricts uploadable formats and the file extension is not among them | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**ChunkedUploadSessionResultWrapper**](../../models/chunked-upload-session-result-wrapper.md)

## Third-party storage

For a file or folder in a connected third-party storage the identifier is a string such as `sbox-42`, and the call differs in these parts only:

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **folderId** | path | **String** | The folder that receives the file; take the id from a listing such as &#x60;GET api/2.0/files/@root&#x60;. A room or an ordinary folder inside one is accepted, a section root is not. | [required] [example: `sbox-42`] |

Return type: [**ThirdPartyChunkedUploadSessionResultWrapper**](../../models/third-party-chunked-upload-session-result-wrapper.md)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
