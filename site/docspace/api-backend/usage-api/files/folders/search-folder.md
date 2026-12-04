# searchFolder

> FolderContentWrapper searchFolder(folderId, FolderMetadataSearch)

`POST /api/2.0/files/{folderId}/search`

Search a folder by metadata

Returns one page of the contents of a folder, filtered by metadata. The response has the same shape as for `GET api/2.0/files/{folderId}`. Requires read access to the folder. Other callers get 403. The call changes data of the caller only. It clears the new-item marks of the folder. It also saves a valid `sortBy` as the default order of the account. The call ignores an unknown `sortBy`. You can repeat it. All conditions of `metadataFilters` must match. Without a template, conditions, and `filterValue`, the call lists the folder unfiltered. By default, the search covers the whole subtree. The AI rooms root lists rooms only. Use `count` and `startIndex` to page through the result. The `total` field counts all matches. Take the template and field IDs from `GET api/2.0/files/metadata/templates`. A folder of a connected storage has no metadata, so a filter there returns an empty page. The call returns 400 for an unknown template or field, or a field outside the named template. It also returns 400 for more than 20 conditions or a filter in the Templates or Private section. If the folder does not exist, the call returns 404. To combine metadata with the user, extension, or form filters, use `GET api/2.0/files/{folderId}`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **folderId** | path | **Integer** (int32) | The folder or room to search in; take the id from a listing such as `GET api/2.0/files/@root`. A numeric id addresses a folder of the portal, a string one a folder in a connected third-party storage. | [required] [example: `1`] |
| **FolderMetadataSearch** | body | [**FolderMetadataSearch**](../../models/folder-metadata-search.md) | The search parameters. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/1/search" \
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
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/1/search", requestOptions)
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

var api = new FoldersApi(config);

var body = new FolderMetadataSearch();

var result = await api.SearchFolderAsync(folderId: 1, folderMetadataSearch: body);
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

	body := docspace_api_sdk.NewFolderMetadataSearch()

	result, _, err := client.FilesFoldersAPI.
		SearchFolder(ctx, 1).
		FolderMetadataSearch(*body).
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
from docspace_api_sdk.models import FolderMetadataSearch

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = FoldersApi(api_client)

    body = FolderMetadataSearch()

    result = api.search_folder(folder_id=1, folder_metadata_search=body)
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

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        FoldersApi api = new FoldersApi(apiClient);

        FolderMetadataSearch body = new FolderMetadataSearch();

        FolderContentWrapper result = api.searchFolder(1, body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.FoldersApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.FolderMetadataSearch

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(FoldersApi::class.java)

    val body = FolderMetadataSearch()

    val response = api.searchFolder(folderId = 1, folderMetadataSearch = body)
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
use OpenAPI\Client\Model\FolderMetadataSearch;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new FoldersApi(null, $config);

$body = new FolderMetadataSearch();

$result = $api->searchFolder(folder_id: 1, folder_metadata_search: $body);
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

body = DocspaceApiSdk::FolderMetadataSearch.new

result = api.search_folder(1, body)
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

let body = FolderMetadataSearch()

let result = try await FilesFoldersApi.searchFolder(
    folderId: 1,
    folderMetadataSearch: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    FolderMetadataSearch,
    FoldersApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FoldersApi(config);

    const body: FolderMetadataSearch = {};

    const response = await api.searchFolder({ folderId: 1, folderMetadataSearch: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | One page of the folder contents that match the filter, with the folder itself and the chain of its parents | [**FolderContentWrapper**](../../models/folder-content-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | Invalid metadata filter, or a metadata filter on a section that cannot apply it | - | - |
| **403** | You don't have enough permission to view the folder content | - | - |
| **404** | The required folder was not found | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**FolderContentWrapper**](../../models/folder-content-wrapper.md)

## Third-party storage

For a file or folder in a connected third-party storage the identifier is a string such as `sbox-42`, and the call differs in these parts only:

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **folderId** | path | **String** | The folder or room to search in; take the id from a listing such as &#x60;GET api/2.0/files/@root&#x60;. A numeric id addresses a folder of the portal, a string one a folder in a connected third-party storage. | [required] [example: `sbox-42`] |

Return type: [**ThirdPartyFolderContentWrapper**](../../models/third-party-folder-content-wrapper.md)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
