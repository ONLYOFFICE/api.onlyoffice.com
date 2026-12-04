# setFilesOrder

> FileEntryArrayWrapper setFilesOrder(OrdersRequestDto)

`PUT /api/2.0/files/order`

Set order of files

Moves several files and folders to new positions and returns the moved entries with their positions. Each item of `items` names an entry, its type, and its position from 1. In a dotted path such as `1.2.3`, the call reads only the last part. The call applies the items one by one in the sent order, and each item shifts its neighbors. So the result depends on the order of `items`. Requires the right to manage the room of every entry, which a room manager has. Other callers get 403. An entry outside a room also returns 403. The call changes data, and you can repeat it with the same body. The request is not one transaction. If an item fails, the items before it stay moved. The order matters only in rooms with indexed contents. If an entry does not exist or has the wrong `entryType`, the call returns 404. If an `order` is below 1 or is not a number, the call returns 400. For one file, use `PUT api/2.0/files/{fileId}/order`.  Raises the `folder.updated` webhook for every folder in the list whose order changes. Raises the `file.updated` webhook for every file in the list whose order changes.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **OrdersRequestDto** | body | [**OrdersRequestDto**](../../models/orders-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/files/order" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "entryId": 1,
        "entryType": 2,
        "order": 1
      },
      {
        "entryId": 4,
        "entryType": 1,
        "order": 2
      }
    ]
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "items": [
    {
      "entryId": 1,
      "entryType": 2,
      "order": 1
    },
    {
      "entryId": 4,
      "entryType": 1,
      "order": 2
    }
  ]
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/order", requestOptions)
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

var body = new OrdersRequestDto(
    items: new List<OrdersItemRequestDto> { new OrdersItemRequestDto(entryId: 1, entryType: FileEntryType.File, order: 1), new OrdersItemRequestDto(entryId: 4, entryType: FileEntryType.Folder, order: 2) });

var result = await api.SetFilesOrderAsync(ordersRequestDto: body);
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

	body := docspace_api_sdk.NewOrdersRequestDto(
		[]docspace_api_sdk.OrdersItemRequestDto{*docspace_api_sdk.NewOrdersItemRequestDto(1, docspace_api_sdk.FILEENTRYTYPE_File, 1), *docspace_api_sdk.NewOrdersItemRequestDto(4, docspace_api_sdk.FILEENTRYTYPE_Folder, 2)},
	)

	result, _, err := client.FilesFilesAPI.
		SetFilesOrder(ctx).
		OrdersRequestDto(*body).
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
from docspace_api_sdk.models import (
    FileEntryType,
    OrdersItemRequestDto,
    OrdersRequestDto,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = FilesApi(api_client)

    body = OrdersRequestDto(
        items=[OrdersItemRequestDto(entry_id=1, entry_type=FileEntryType.File, order=1), OrdersItemRequestDto(entry_id=4, entry_type=FileEntryType.Folder, order=2)],
    )

    result = api.set_files_order(orders_request_dto=body)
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
import java.util.Arrays;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        FilesApi api = new FilesApi(apiClient);

        OrdersRequestDto body = new OrdersRequestDto()
                .items(Arrays.asList(new OrdersItemRequestDto().entryId(1).entryType(FileEntryType.File).order(1), new OrdersItemRequestDto().entryId(4).entryType(FileEntryType.Folder).order(2)));

        FileEntryArrayWrapper result = api.setFilesOrder(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.FilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.FileEntryType
import onlyoffice.docspace.api.sdk.models.OrdersItemRequestDto
import onlyoffice.docspace.api.sdk.models.OrdersRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(FilesApi::class.java)

    val body = OrdersRequestDto(
        items = listOf(OrdersItemRequestDto(entryId = 1, entryType = FileEntryType.File, order = 1), OrdersItemRequestDto(entryId = 4, entryType = FileEntryType.Folder, order = 2))
    )

    val response = api.setFilesOrder(ordersRequestDto = body)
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
use OpenAPI\Client\Model\FileEntryType;
use OpenAPI\Client\Model\OrdersItemRequestDto;
use OpenAPI\Client\Model\OrdersRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new FilesApi(null, $config);

$body = (new OrdersRequestDto())
    ->setItems([(new OrdersItemRequestDto())->setEntryId(1)->setEntryType(FileEntryType::FILE)->setOrder(1), (new OrdersItemRequestDto())->setEntryId(4)->setEntryType(FileEntryType::FOLDER)->setOrder(2)]);

$result = $api->setFilesOrder(orders_request_dto: $body);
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

body = DocspaceApiSdk::OrdersRequestDto.new(
  items: [DocspaceApiSdk::OrdersItemRequestDto.new(entry_id: 1, entry_type: DocspaceApiSdk::FileEntryType::File, order: 1), DocspaceApiSdk::OrdersItemRequestDto.new(entry_id: 4, entry_type: DocspaceApiSdk::FileEntryType::Folder, order: 2)]
)

result = api.set_files_order(orders_request_dto: body)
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

let body = OrdersRequestDto(
    items: [OrdersItemRequestDto(entryId: 1, entryType: FileEntryType.File, order: 1), OrdersItemRequestDto(entryId: 4, entryType: FileEntryType.Folder, order: 2)]
)

let result = try await FilesApi.setFilesOrder(
    ordersRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    FileEntryType,
    FilesApi,
    OrdersRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FilesApi(config);

    const body: OrdersRequestDto = {
        items: [{ entryId: 1, entryType: FileEntryType.File, order: 1 }, { entryId: 4, entryType: FileEntryType.Folder, order: 2 }],
    };

    const response = await api.setFilesOrder({ ordersRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The files and folders that were moved, with the positions they now hold | [**FileEntryArrayWrapper**](../../models/file-entry-array-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `items`, an item has no `entryId` or `entryType`, or an `order` is below 1 or is neither a number nor a dotted path ending in one | - | - |
| **403** | The caller may not administer the room of an entry, or an entry lies outside any room | - | - |
| **404** | An entry does not exist or is sent with the wrong `entryType` | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**FileEntryArrayWrapper**](../../models/file-entry-array-wrapper.md)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
