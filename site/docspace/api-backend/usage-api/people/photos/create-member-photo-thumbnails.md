# createMemberPhotoThumbnails

> ThumbnailsDataWrapper createMemberPhotoThumbnails(userId, ThumbnailsRequest)

`POST /api/2.0/people/{userId}/photo/thumbnails`

Create photo thumbnails

Crops the avatar of your own profile and rebuilds all its thumbnail sizes. This is the second step of changing an avatar by hand. With `tmpFile`, the call crops the temporary image from `POST api/2.0/people/{userId}/photo` with `autosave` off. Then it makes the result the main photo and deletes the temporary file. Without `tmpFile`, the call crops the current photo of the profile again. A `width` and `height` of 0 keep the whole image. Any signed-in user can call it for their own profile only. A call for another profile returns 403, even from a DocSpace admin. The call changes data and replaces the previous crop. You can repeat it without `tmpFile` and with new coordinates. A repeated call with the same `tmpFile` returns 404. The call returns the URLs of every size, as `GET api/2.0/people/{userId}/photo` does. If no user has the ID or no temporary file has the name in `tmpFile`, the call returns 404.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **userId** | path | **String** | The profile whose avatar is cropped, taken from the route. Either the ID of the account or its user name is accepted, and it has to be the calling account, because a profile photo can only be changed by its owner. | [required] [example: `00000000-0000-0000-0000-000000000000`] |
| **ThumbnailsRequest** | body | [**ThumbnailsRequest**](../../models/thumbnails-request.md) | The crop rectangle, and optionally the temporary image to crop. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/people/00000000-0000-0000-0000-000000000000/photo/thumbnails" \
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

fetch("https://yourportal.onlyoffice.com/api/2.0/people/00000000-0000-0000-0000-000000000000/photo/thumbnails", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.People;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new PhotosApi(config);

var body = new ThumbnailsRequest();

var result = await api.CreateMemberPhotoThumbnailsAsync(
    userId: "00000000-0000-0000-0000-000000000000",
    thumbnailsRequest: body);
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

	body := docspace_api_sdk.NewThumbnailsRequest()

	result, _, err := client.PeoplePhotosAPI.
		CreateMemberPhotoThumbnails(ctx, "00000000-0000-0000-0000-000000000000").
		ThumbnailsRequest(*body).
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
from docspace_api_sdk.api.people.photos_api import PhotosApi
from docspace_api_sdk.models import ThumbnailsRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = PhotosApi(api_client)

    body = ThumbnailsRequest()

    result = api.create_member_photo_thumbnails(
        user_id="00000000-0000-0000-0000-000000000000",
        thumbnails_request=body,
    )
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.People.PhotosApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        PhotosApi api = new PhotosApi(apiClient);

        ThumbnailsRequest body = new ThumbnailsRequest();

        ThumbnailsDataWrapper result = api.createMemberPhotoThumbnails("00000000-0000-0000-0000-000000000000", body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.People.PhotosApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.ThumbnailsRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(PhotosApi::class.java)

    val body = ThumbnailsRequest()

    val response = api.createMemberPhotoThumbnails(
        userId = "00000000-0000-0000-0000-000000000000",
        thumbnailsRequest = body
    )
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\People\PhotosApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\ThumbnailsRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new PhotosApi(null, $config);

$body = new ThumbnailsRequest();

$result = $api->createMemberPhotoThumbnails(
    user_id: "00000000-0000-0000-0000-000000000000",
    thumbnails_request: $body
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

api = DocspaceApiSdk::People::PhotosApi.new

body = DocspaceApiSdk::ThumbnailsRequest.new

result = api.create_member_photo_thumbnails('00000000-0000-0000-0000-000000000000', body)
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

let body = ThumbnailsRequest()

let result = try await PeoplePhotosApi.createMemberPhotoThumbnails(
    userId: "00000000-0000-0000-0000-000000000000",
    thumbnailsRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    PhotosApi,
    ThumbnailsRequest,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PhotosApi(config);

    const body: ThumbnailsRequest = {};

    const response = await api.createMemberPhotoThumbnails({
        userId: "00000000-0000-0000-0000-000000000000",
        thumbnailsRequest: body,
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
| **200** | The URLs of the rebuilt photo sizes | [**ThumbnailsDataWrapper**](../../models/thumbnails-data-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **403** | The ID in the route is not the calling account, the account may not edit its own profile, or `x` equals the width of the image or `y` its height | - | - |
| **404** | No user has the specified ID, or no temporary file has the name given in `tmpFile` | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **400** | Bad Request. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**ThumbnailsDataWrapper**](../../models/thumbnails-data-wrapper.md)

## Authorization

[Basic](../people.md#basic), [OAuth2](../people.md#oauth2) (scopes: read, write), [ApiKeyBearer](../people.md#apikeybearer), [asc_auth_key](../people.md#asc_auth_key), [Bearer](../people.md#bearer), [OpenId](../people.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
