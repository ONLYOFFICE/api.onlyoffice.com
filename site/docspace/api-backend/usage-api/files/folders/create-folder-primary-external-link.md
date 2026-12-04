# createFolderPrimaryExternalLink

> FileShareWrapper createFolderPrimaryExternalLink(id, FolderLinkRequest)

`POST /api/2.0/files/folder/{id}/link`

Create the folder primary external link

Returns the primary external link of a folder or a room, and creates it if it does not exist. The call uses the body only when it creates the link. If the link exists, the call returns it unchanged. Requires the right to manage the links of the folder. Other callers get 403. The room manager has this right, but a content creator does not. The call changes data only when it creates the link. You can repeat it, and later calls return the same link. To change a link, use `PUT api/2.0/files/folder/{id}/links`. If `access` grants nothing, the call creates no link and returns an empty response. Read the address from `sharedTo.shareLink`. The call returns 400 if the title or password is too long, or the password breaks the portal policy. It also returns 400 if `expirationDate` is more than 10 years ahead. It also returns 403 if folder links cannot have this access level. The link limit and a ban on external links outside public rooms also return 403. If the folder does not exist, the call returns 404. If the primary link was revoked, the call creates a new one with a new ID. Until then, `GET api/2.0/files/folder/{id}/link` returns 404. On an item of a private room, a link needs `linkPublicKey`, `linkPrivateKeyEnc`, and `linkProofHash`. It may also carry `linkSecretWraps`, the link's secret wrapped for the room owner and room managers. Such a link reads only and takes `passwordRequired` instead of `password`. A new link without `passwordRequired` asks for a password. Only a file link with `expirationDate` may set `passwordRequired` to false. On other items, the call ignores `passwordRequired`, `linkSecretWraps`, and the key fields. A visitor opens such a link only with its proof, through `POST api/2.0/files/share/{key}/password`. In a private room, only the room owner and room managers create links. Other callers get 403. Such a link without key fields also returns 403. One with other access or with `denyDownload` also returns 403. It also returns 403 if `passwordRequired` is false on any other link. Such links are closed while the portal setting for them or the encrypted rooms app is off. An archived room and a Virtual Data Room that restricts downloading also close them. Then the call returns 403. It returns 400 if `linkPublicKey` or `linkProofHash` is not base64 of 32 bytes. An empty or too long `linkPrivateKeyEnc` also returns 400. A sent `password` also returns 400. A wrap in `linkSecretWraps` for anybody but the room owner and room managers also returns 400.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **id** | path | **Integer** (int32) | The folder or room the link belongs to. | [required] [example: `1`] |
| **FolderLinkRequest** | body | [**FolderLinkRequest**](../../models/folder-link-request.md) | The link and the way it is to be shaped. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/folder/1/link" \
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

fetch("https://yourportal.onlyoffice.com/api/2.0/files/folder/1/link", requestOptions)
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

var body = new FolderLinkRequest();

var result = await api.CreateFolderPrimaryExternalLinkAsync(id: 1, folderLinkRequest: body);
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

	body := docspace_api_sdk.NewFolderLinkRequest()

	result, _, err := client.FilesFoldersAPI.
		CreateFolderPrimaryExternalLink(ctx, 1).
		FolderLinkRequest(*body).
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
from docspace_api_sdk.models import FolderLinkRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = FoldersApi(api_client)

    body = FolderLinkRequest()

    result = api.create_folder_primary_external_link(id=1, folder_link_request=body)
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

        FolderLinkRequest body = new FolderLinkRequest();

        FileShareWrapper result = api.createFolderPrimaryExternalLink(1, body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.FoldersApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.FolderLinkRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(FoldersApi::class.java)

    val body = FolderLinkRequest()

    val response = api.createFolderPrimaryExternalLink(id = 1, folderLinkRequest = body)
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
use OpenAPI\Client\Model\FolderLinkRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new FoldersApi(null, $config);

$body = new FolderLinkRequest();

$result = $api->createFolderPrimaryExternalLink(id: 1, folder_link_request: $body);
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

body = DocspaceApiSdk::FolderLinkRequest.new

result = api.create_folder_primary_external_link(1, body)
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

let body = FolderLinkRequest()

let result = try await FilesFoldersApi.createFolderPrimaryExternalLink(
    id: 1,
    folderLinkRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    FolderLinkRequest,
    FoldersApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FoldersApi(config);

    const body: FolderLinkRequest = {};

    const response = await api.createFolderPrimaryExternalLink({
        id: 1,
        folderLinkRequest: body,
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
| **200** | The primary external link of the folder | [**FileShareWrapper**](../../models/file-share-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The title or password is longer than 255 characters, the password does not meet the portal password policy, or `expirationDate` lies more than 10 years ahead, a key field of a link of a private item is not of its size or not canonical base64, such a link carries `password`, or `linkSecretWraps` names anybody but the room owner and room managers | - | - |
| **403** | The caller may not manage the links of this folder, the access level is not available for links to this folder, the link limit is reached, or the admin restricts external links to public rooms, or a link of a private item lacks key fields, asks for more than reading or for `denyDownload`, or breaks the `passwordRequired` rule, or links of private items are closed by the portal setting, the encrypted rooms app, an archived room, or a Virtual Data Room that restricts downloading | - | - |
| **404** | The folder does not exist | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**FileShareWrapper**](../../models/file-share-wrapper.md)

## Third-party storage

For a file or folder in a connected third-party storage the identifier is a string such as `sbox-42`, and the call differs in these parts only:

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **id** | path | **String** | The folder or room the link belongs to. | [required] [example: `sbox-42`] |


## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
