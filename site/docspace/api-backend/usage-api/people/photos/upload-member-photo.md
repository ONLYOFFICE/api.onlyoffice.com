# uploadMemberPhoto

> FileUploadResultWrapper uploadMemberPhoto(userId, file, autosave)

`POST /api/2.0/people/{userId}/photo`

Upload a user photo

Uploads an image as the avatar of your own profile, or as a temporary file. With `autosave` set to true, the image immediately becomes the avatar. The call builds all its sizes and returns their URLs in `data`. Each URL has a `hash` parameter that changes with the avatar. So an app can cache these URLs. With `autosave` false, the call only saves a temporary file and returns it in `data`. Pass this value as `tmpFile` to `POST api/2.0/people/{userId}/photo/thumbnails` to choose the crop. The profile does not change until that call succeeds. Any signed-in user can call it for their own profile only. A call for another profile gets 200 with `success` set to false. With `autosave` true, the call changes data. You can repeat it with the same file. The image must be PNG or JPEG and fit the image size limit. The call reports every error in the body, with the status 200. It sets `success` to false and puts the reason in `message`. This covers a missing file, a wrong format, and a too large image. So check `success`, not the status.  Raises the `user.updated` webhook only when `autosave` is true and the image is saved to the profile.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **userId** | path | **String** | The profile whose avatar is uploaded, taken from the route. Either the ID of the account or its user name is accepted, and it has to be the calling account, because a profile photo can only be changed by its owner. | [required] [example: `00000000-0000-0000-0000-000000000000`] |
| **file** | form | **File** (binary) | The image itself, sent as a multipart form field. It has to be a raster format the portal can read and stay within the portal limit on image size; sending no file makes the operation answer with `success` false rather than an error status. | [required] |
| **autosave** | form | **Boolean** | Set it to true to make the uploaded image the avatar right away. With the default false the image is only stored as a temporary file whose name comes back in `data`, and it has to be passed to `POST api/2.0/people/{userId}/photo/thumbnails` to take effect. | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/people/00000000-0000-0000-0000-000000000000/photo" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -F "file=@image.png"
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const fs = require("node:fs");

const myHeaders = new Headers();
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const formdata = new FormData();
formdata.append("file", new Blob([fs.readFileSync("image.png")]), "image.png");

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: formdata,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/people/00000000-0000-0000-0000-000000000000/photo", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.People;
using DocSpace.API.SDK.Client;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new PhotosApi(config);

var result = await api.UploadMemberPhotoAsync(
    userId: "00000000-0000-0000-0000-000000000000",
    file: new FileParameter("image.png", File.OpenRead("image.png")));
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

	file, err := os.Open("image.png")
	if err != nil {
		log.Fatal(err)
	}
	defer file.Close()

	result, _, err := client.PeoplePhotosAPI.
		UploadMemberPhoto(ctx, "00000000-0000-0000-0000-000000000000").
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
from docspace_api_sdk.api.people.photos_api import PhotosApi

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = PhotosApi(api_client)

    result = api.upload_member_photo(
        user_id="00000000-0000-0000-0000-000000000000",
        file="image.png",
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

import java.io.File;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        PhotosApi api = new PhotosApi(apiClient);

        FileUploadResultWrapper result = api.uploadMemberPhoto(
                "00000000-0000-0000-0000-000000000000", // userId
                new File("image.png"), // _file
                null // autosave
        );
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.People.PhotosApi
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

    val api = apiClient.createService(PhotosApi::class.java)

    val response = api.uploadMemberPhoto(
        userId = "00000000-0000-0000-0000-000000000000",
        file = MultipartBody.Part.createFormData("file", "image.png", File("image.png").asRequestBody())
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

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new PhotosApi(null, $config);

$result = $api->uploadMemberPhoto(
    user_id: "00000000-0000-0000-0000-000000000000",
    file: new SplFileObject("image.png")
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

result = api.upload_member_photo(
  '00000000-0000-0000-0000-000000000000',
  File.new('image.png')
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

let result = try await PeoplePhotosApi.uploadMemberPhoto(
    userId: "00000000-0000-0000-0000-000000000000",
    file: URL(fileURLWithPath: "image.png"),
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { Configuration, PhotosApi } from "@onlyoffice/docspace-api-sdk";
import { readFileSync } from "node:fs";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new PhotosApi(config);

    const response = await api.uploadMemberPhoto({
        userId: "00000000-0000-0000-0000-000000000000",
        file: new File([readFileSync("image.png")], "image.png"),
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
| **200** | The upload result: on success the photo URLs or the temporary file name in data, and on failure success set to false with the reason in message | [**FileUploadResultWrapper**](../../models/file-upload-result-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **400** | Bad Request. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**FileUploadResultWrapper**](../../models/file-upload-result-wrapper.md)

## Authorization

[Basic](../people.md#basic), [OAuth2](../people.md#oauth2) (scopes: read, write), [ApiKeyBearer](../people.md#apikeybearer), [asc_auth_key](../people.md#asc_auth_key), [Bearer](../people.md#bearer), [OpenId](../people.md#openid)

## HTTP request headers

- **Content-Type**: multipart/form-data
- **Accept**: application/json
