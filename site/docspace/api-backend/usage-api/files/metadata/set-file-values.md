# setFileValues

> EntryMetadataWrapper setFileValues(fileId, SetMetadataValues)

`PUT /api/2.0/files/metadata/file/{fileId}/values`

Set file metadata values

Writes the values of metadata fields on a file. Requires editing access to the file. Other callers get 403. An anonymous caller can use an external link that grants editing. Pass the link key in the `Request-Token` header or the `share` query parameter. A link for viewing, commenting, reviewing, or form filling gets 403. Without a session or a link key, the call returns 401. The call changes data, and you can repeat it with the same body. Each field must belong to a template of the file, assigned with `PUT api/2.0/files/metadata/file/{fileId}/templates` or inherited. Fill only the member for the field type: `stringValue`, `numberValue`, `dateValue`, or `optionIds`. A text value has at most 8000 characters. A single-choice field takes one option. An empty value clears the field. The metadata filters of listings find the new values immediately. To set the custom text fields, use `PUT api/2.0/files/metadata/file/{fileId}/customFields`. The response is the whole metadata of the file, as `GET api/2.0/files/metadata/file/{fileId}` returns it. The call returns 400 if a value does not fit the field type or limits. It also returns 400 for a field listed twice, a custom field, or a field of another template. If any value is invalid, the call writes nothing. If the file or a field does not exist, the call returns 404.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **fileId** | path | **Integer** (int32) | The file ID. | [required] [example: `1`] |
| **SetMetadataValues** | body | [**SetMetadataValues**](../../models/set-metadata-values.md) | The parameters for setting values. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/files/metadata/file/1/values" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "values": [
      {
        "fieldId": 1,
        "stringValue": "ACME Corp"
      },
      {
        "fieldId": 2,
        "numberValue": 150000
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
  "values": [
    {
      "fieldId": 1,
      "stringValue": "ACME Corp"
    },
    {
      "fieldId": 2,
      "numberValue": 150000
    }
  ]
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/metadata/file/1/values", requestOptions)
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

var api = new MetadataApi(config);

var body = new SetMetadataValues(
    values: new List<MetadataValueRequest> { new MetadataValueRequest(fieldId: 1, stringValue: "ACME Corp"), new MetadataValueRequest(fieldId: 2, numberValue: 150000) });

var result = await api.SetFileValuesAsync(fileId: 1, setMetadataValues: body);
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

	body := docspace_api_sdk.NewSetMetadataValues(
		[]docspace_api_sdk.MetadataValueRequest{{FieldId: 1, StringValue: *docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("ACME Corp"))}, {FieldId: 2, NumberValue: *docspace_api_sdk.NewNullableInt64(docspace_api_sdk.PtrInt64(150000))}},
	)

	result, _, err := client.FilesMetadataAPI.
		SetFileValues(ctx, 1).
		SetMetadataValues(*body).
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
from docspace_api_sdk.api.files.metadata_api import MetadataApi
from docspace_api_sdk.models import MetadataValueRequest, SetMetadataValues

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = MetadataApi(api_client)

    body = SetMetadataValues(
        values=[MetadataValueRequest(field_id=1, string_value="ACME Corp"), MetadataValueRequest(field_id=2, number_value=150000)],
    )

    result = api.set_file_values(file_id=1, set_metadata_values=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Files.MetadataApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

import java.util.Arrays;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        MetadataApi api = new MetadataApi(apiClient);

        SetMetadataValues body = new SetMetadataValues()
                .values(Arrays.asList(new MetadataValueRequest().fieldId(1).stringValue("ACME Corp"), new MetadataValueRequest().fieldId(2).numberValue(150000L)));

        EntryMetadataWrapper result = api.setFileValues(1, body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.MetadataApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.MetadataValueRequest
import onlyoffice.docspace.api.sdk.models.SetMetadataValues

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(MetadataApi::class.java)

    val body = SetMetadataValues(
        propertyValues = listOf(MetadataValueRequest(fieldId = 1, stringValue = "ACME Corp"), MetadataValueRequest(fieldId = 2, numberValue = 150000L))
    )

    val response = api.setFileValues(fileId = 1, setMetadataValues = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Files\MetadataApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\MetadataValueRequest;
use OpenAPI\Client\Model\SetMetadataValues;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new MetadataApi(null, $config);

$body = (new SetMetadataValues())
    ->setValues([(new MetadataValueRequest())->setFieldId(1)->setStringValue("ACME Corp"), (new MetadataValueRequest())->setFieldId(2)->setNumberValue(150000)]);

$result = $api->setFileValues(file_id: 1, set_metadata_values: $body);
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

api = DocspaceApiSdk::Files::MetadataApi.new

body = DocspaceApiSdk::SetMetadataValues.new(
  values: [DocspaceApiSdk::MetadataValueRequest.new(field_id: 1, string_value: 'ACME Corp'), DocspaceApiSdk::MetadataValueRequest.new(field_id: 2, number_value: 150000)]
)

result = api.set_file_values(1, body)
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

let body = SetMetadataValues(
    values: [MetadataValueRequest(fieldId: 1, stringValue: "ACME Corp"), MetadataValueRequest(fieldId: 2, numberValue: 150000)]
)

let result = try await FilesMetadataApi.setFileValues(
    fileId: 1,
    setMetadataValues: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    FilesMetadataApi,
    SetMetadataValues,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FilesMetadataApi(config);

    const body: SetMetadataValues = {
        values: [{ fieldId: 1, stringValue: "ACME Corp" }, { fieldId: 2, numberValue: 150000 }],
    };

    const response = await api.setFileValues({ fileId: 1, setMetadataValues: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The metadata of the file after the write: the assigned templates with the values of their fields, and the custom fields | [**EntryMetadataWrapper**](../../models/entry-metadata-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | A value does not match the field type or exceeds the number limit, a field is listed twice or is a custom field, or the field belongs to a template the file does not have | - | - |
| **401** | The caller has neither a session nor an external link key | - | - |
| **403** | You don't have enough permission to perform the operation | - | - |
| **404** | The file or a field does not exist | - | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**EntryMetadataWrapper**](../../models/entry-metadata-wrapper.md)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
