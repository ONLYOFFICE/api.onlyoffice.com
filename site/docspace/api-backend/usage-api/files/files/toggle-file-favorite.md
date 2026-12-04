# toggleFileFavorite

> BooleanWrapper toggleFileFavorite(fileId, favorite)

`GET /api/2.0/files/favorites/{fileId}`

Set the file favorite status

Adds one file to the favorites of the calling account, or deletes it from them. If `favorite` is `true`, the call adds the mark. If it is `false` or missing, the call deletes the mark. Other users do not see the mark, and the file stays where it is. Any signed-in user can call it. Although this is a GET, the call changes data. You can repeat it with the same value. The call skips an unknown file and a file without read access. It never marks an encrypted file of a private room. It returns the value of `favorite` even when it changes nothing. To see the result, use `GET api/2.0/files/@favorites`. A marked file in the trash is not listed there until it is restored. To change the marks of several files and folders, use `POST api/2.0/files/favorites` or `DELETE api/2.0/files/favorites`. If a string id points to a storage account that is not connected, the call returns 400. It also returns 400 if `favorite` is not a boolean. If a string id names an unknown storage type, the call returns 404.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **fileId** | path | **Integer** (int32) | The file the operation addresses. Take the identifier from a listing such as `GET api/2.0/files/{folderId}`: a file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque string. | [required] [example: `10`] |
| **favorite** | query | **Boolean** | Which state to put the mark in: `true` adds the file to the favorites of the calling account, `false` removes it from them. Leaving the field out of the request removes the mark rather than setting it. | [optional] [example: `true`] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl "https://yourportal.onlyoffice.com/api/2.0/files/favorites/10" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const requestOptions = {
  method: "GET",
  headers: myHeaders,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/favorites/10", requestOptions)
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

var result = await api.ToggleFileFavoriteAsync(fileId: 10);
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

	result, _, err := client.FilesFilesAPI.ToggleFileFavorite(ctx, 10).Execute()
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

    result = api.toggle_file_favorite(file_id=10)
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

        BooleanWrapper result = api.toggleFileFavorite(
                10, // fileId
                null // favorite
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

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(FilesApi::class.java)

    val response = api.toggleFileFavorite(fileId = 10)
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

$result = $api->toggleFileFavorite(file_id: 10);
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

result = api.toggle_file_favorite(10)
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

let result = try await FilesApi.toggleFileFavorite(fileId: 10, apiConfiguration: config)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { Configuration, FilesApi } from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FilesApi(config);

    const response = await api.toggleFileFavorite({ fileId: 10 });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Echo of the requested state, which does not prove that the mark was changed | [**BooleanWrapper**](../../models/boolean-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | A parameter has the wrong type, or a third-party file identifier refers to a storage account that is not connected | - | - |
| **404** | A third-party file identifier names a storage type the portal does not know | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**BooleanWrapper**](../../models/boolean-wrapper.md)

## Third-party storage

For a file or folder in a connected third-party storage the identifier is a string such as `sbox-42`, and the call differs in these parts only:

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **fileId** | path | **String** | The file the operation addresses. Take the identifier from a listing such as &#x60;GET api/2.0/files/\{folderId\}&#x60;: a file stored on the portal is numbered, while a file in a connected third-party account is named by an opaque string. | [required] [example: `sbox-42-L1JlcG9ydC5kb2N4`] |


## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json
