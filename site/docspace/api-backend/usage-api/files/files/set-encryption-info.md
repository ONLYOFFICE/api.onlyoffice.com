# setEncryptionInfo

> FileKeysWrittenWrapper setEncryptionInfo(fileId, AccessRequestKeyDto)

`PUT /api/2.0/files/{fileId}/access`

Set file encryption information

Stores the file keys that let the named users open a file of an end-to-end encrypted private room. Each entry names the account, the public key, and the key encrypted with it. So the portal never gets the plain key. Before the call, encrypt the key for each recipient with the public key from `GET api/2.0/files/file/{fileId}/publickeys`. The call replaces the keys of the named accounts and keeps all other keys. Requires read access to the file and the right to create content in the room. Other callers get 403. The call changes data. You can repeat it with the same body. A missing file or one outside a private room also returns 403. If `fileId` is neither a number nor the id of a third-party file, the call returns 404. A recipient may also be a working external link that covers the file. Take its id and public key from the `isLink` entries of `GET api/2.0/privacyroom/{roomId}/access`. The call skips other recipients without read access to the file, and links of other items or revoked links. It returns them in `skippedUserIds`. To read the keys, use `GET api/2.0/files/{fileId}/access`.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **fileId** | path | **Integer** (int32) | The file the keys are issued for; it has to lie in a private room. | [required] [example: `12345`] |
| **AccessRequestKeyDto** | body | [**List**](../../models/access-request-key-dto.md) | One key per account that is to open the file. The keys of the accounts named here are replaced and the keys of everybody else are left as they are, so sending no entry for a person does not revoke that person's key. | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/files/12345/access" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '[
    {
      "userId": "00000000-0000-0000-0000-000000000000",
      "publicKeyId": "00000000-0000-0000-0000-000000000000",
      "privateKeyEnc": "encrypted_key_string"
    }
  ]'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify([
  {
    "userId": "00000000-0000-0000-0000-000000000000",
    "publicKeyId": "00000000-0000-0000-0000-000000000000",
    "privateKeyEnc": "encrypted_key_string"
  }
]);

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/12345/access", requestOptions)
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

var body = new List<AccessRequestKeyDto> { new AccessRequestKeyDto(userId: Guid.Parse("00000000-0000-0000-0000-000000000000"), publicKeyId: Guid.Parse("00000000-0000-0000-0000-000000000000"), privateKeyEnc: "encrypted_key_string") };

var result = await api.SetEncryptionInfoAsync(fileId: 12345, accessRequestKeyDto: body);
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

	body := []docspace_api_sdk.AccessRequestKeyDto{{UserId: docspace_api_sdk.PtrString("00000000-0000-0000-0000-000000000000"), PublicKeyId: docspace_api_sdk.PtrString("00000000-0000-0000-0000-000000000000"), PrivateKeyEnc: *docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("encrypted_key_string"))}}

	result, _, err := client.FilesFilesAPI.
		SetEncryptionInfo(ctx, 12345).
		AccessRequestKeyDto(body).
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
from uuid import UUID

from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.files.files_api import FilesApi
from docspace_api_sdk.models import AccessRequestKeyDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = FilesApi(api_client)

    body = [AccessRequestKeyDto(user_id=UUID("00000000-0000-0000-0000-000000000000"), public_key_id=UUID("00000000-0000-0000-0000-000000000000"), private_key_enc="encrypted_key_string")]

    result = api.set_encryption_info(file_id=12345, access_request_key_dto=body)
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

import java.util.Arrays;
import java.util.List;
import java.util.UUID;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        FilesApi api = new FilesApi(apiClient);

        List<AccessRequestKeyDto> body = Arrays.asList(new AccessRequestKeyDto().userId(UUID.fromString("00000000-0000-0000-0000-000000000000")).publicKeyId(UUID.fromString("00000000-0000-0000-0000-000000000000")).privateKeyEnc("encrypted_key_string"));

        FileKeysWrittenWrapper result = api.setEncryptionInfo(12345, body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.FilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.AccessRequestKeyDto

import java.util.UUID
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(FilesApi::class.java)

    val body = listOf(AccessRequestKeyDto(userId = UUID.fromString("00000000-0000-0000-0000-000000000000"), publicKeyId = UUID.fromString("00000000-0000-0000-0000-000000000000"), privateKeyEnc = "encrypted_key_string"))

    val response = api.setEncryptionInfo(fileId = 12345, accessRequestKeyDto = body)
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
use OpenAPI\Client\Model\AccessRequestKeyDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new FilesApi(null, $config);

$body = [(new AccessRequestKeyDto())->setUserId("00000000-0000-0000-0000-000000000000")->setPublicKeyId("00000000-0000-0000-0000-000000000000")->setPrivateKeyEnc("encrypted_key_string")];

$result = $api->setEncryptionInfo(file_id: 12345, access_request_key_dto: $body);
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

body = [DocspaceApiSdk::AccessRequestKeyDto.new(user_id: '00000000-0000-0000-0000-000000000000', public_key_id: '00000000-0000-0000-0000-000000000000', private_key_enc: 'encrypted_key_string')]

result = api.set_encryption_info(12345, access_request_key_dto: body)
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

let body: [AccessRequestKeyDto] = [AccessRequestKeyDto(userId: UUID(uuidString: "00000000-0000-0000-0000-000000000000")!, publicKeyId: UUID(uuidString: "00000000-0000-0000-0000-000000000000")!, privateKeyEnc: "encrypted_key_string")]

let result = try await FilesApi.setEncryptionInfo(
    fileId: 12345,
    accessRequestKeyDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    AccessRequestKeyDto,
    Configuration,
    FilesApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FilesApi(config);

    const body: Array<AccessRequestKeyDto> = [{ userId: "00000000-0000-0000-0000-000000000000", publicKeyId: "00000000-0000-0000-0000-000000000000", privateKeyEnc: "encrypted_key_string" }];

    const response = await api.setEncryptionInfo({
        fileId: 12345,
        accessRequestKeyDto: body,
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
| **200** | The file keys of the recipients who can read the file were stored; the others are listed in `skippedUserIds` | [**FileKeysWrittenWrapper**](../../models/file-keys-written-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **403** | The file does not exist, the caller may not issue keys for it, or the file is not in a private room | - | - |
| **404** | The file id is neither a number nor the id of a file in a known third-party storage | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **400** | Bad Request. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**FileKeysWrittenWrapper**](../../models/file-keys-written-wrapper.md)

## Third-party storage

For a file or folder in a connected third-party storage the identifier is a string such as `sbox-42`, and the call differs in these parts only:

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **fileId** | path | **String** | The file the keys are issued for; it has to lie in a private room. | [required] [example: `sbox-42-L1JlcG9ydC5kb2N4`] |


## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
