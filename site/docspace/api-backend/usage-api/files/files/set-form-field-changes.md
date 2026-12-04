# setFormFieldChanges

> setFormFieldChanges(fileId, SetFormFieldChangesRequest)

`PUT /api/2.0/files/file/{fileId}/fieldchanges`

Report renamed form fields

Reports which fields of the original PDF form of a form-filling room the user renamed in the editor since it opened `version`, told apart by the field ids the editor keeps. The editor sends it while editing, only when `GET api/2.0/files/file/{fileId}/openedit` returns `trackFormFieldChanges` true. The caller needs the right to edit the form; once its filling is started, a content creator keeps it only for a form they created or started. A report replaces the previous one of the same `sessionId`, even after a forcesave, and one whose `sequence` is not above the last of that session is dropped, so a repeated or late call is harmless; give every editor tab its own `sessionId`. A field left out of `renames` kept its key. When the editor saves the version, a renamed field keeps its earlier answers under its new name in the forms database and the spreadsheet report. Ignored, still with 200: a `version` the form does not have yet, a compared one older than the last earlier version with responses, a new session past 20 of one user on one version, a report past the renames the form can keep. With Document Server Community Edition the call is refused with 403.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **fileId** | path | **Integer** (int32) | The PDF form open in the editor: the original form of a form-filling room. | [required] [example: `35`] |
| **SetFormFieldChangesRequest** | body | [**SetFormFieldChangesRequest**](../../models/set-form-field-changes-request.md) | The changed keys. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X PUT "https://yourportal.onlyoffice.com/api/2.0/files/file/35/fieldchanges" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "renames": [
      {
        "oldKey": "fromWhom",
        "newKey": "applicantName"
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
  "renames": [
    {
      "oldKey": "fromWhom",
      "newKey": "applicantName"
    }
  ]
});

const requestOptions = {
  method: "PUT",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/file/35/fieldchanges", requestOptions)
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

var body = new SetFormFieldChangesRequest(
    renames: new List<FormFieldKeyChangeRequest> { new FormFieldKeyChangeRequest(oldKey: "fromWhom", newKey: "applicantName") });

await api.SetFormFieldChangesAsync(fileId: 35, setFormFieldChangesRequest: body);
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import (
	"context"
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

	body := docspace_api_sdk.NewSetFormFieldChangesRequest(
		[]docspace_api_sdk.FormFieldKeyChangeRequest{*docspace_api_sdk.NewFormFieldKeyChangeRequest("fromWhom", "applicantName")},
	)

	_, err := client.FilesFilesAPI.
		SetFormFieldChanges(ctx, 35).
		SetFormFieldChangesRequest(*body).
		Execute()
	if err != nil {
		log.Fatal(err)
	}
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.files.files_api import FilesApi
from docspace_api_sdk.models import (
    FormFieldKeyChangeRequest,
    SetFormFieldChangesRequest,
)

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = FilesApi(api_client)

    body = SetFormFieldChangesRequest(
        renames=[FormFieldKeyChangeRequest(old_key="fromWhom", new_key="applicantName")],
    )

    api.set_form_field_changes(file_id=35, set_form_field_changes_request=body)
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

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        FilesApi api = new FilesApi(apiClient);

        SetFormFieldChangesRequest body = new SetFormFieldChangesRequest()
                .renames(Arrays.asList(new FormFieldKeyChangeRequest().oldKey("fromWhom").newKey("applicantName")));

        api.setFormFieldChanges(35, body);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.FilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.FormFieldKeyChangeRequest
import onlyoffice.docspace.api.sdk.models.SetFormFieldChangesRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(FilesApi::class.java)

    val body = SetFormFieldChangesRequest(
        renames = listOf(FormFieldKeyChangeRequest(oldKey = "fromWhom", newKey = "applicantName"))
    )

    val response = api.setFormFieldChanges(fileId = 35, setFormFieldChangesRequest = body)
    println(response.code())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Files\FilesApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\FormFieldKeyChangeRequest;
use OpenAPI\Client\Model\SetFormFieldChangesRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new FilesApi(null, $config);

$body = (new SetFormFieldChangesRequest())
    ->setRenames([(new FormFieldKeyChangeRequest())->setOldKey("fromWhom")->setNewKey("applicantName")]);

$api->setFormFieldChanges(file_id: 35, set_form_field_changes_request: $body);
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

body = DocspaceApiSdk::SetFormFieldChangesRequest.new(
  renames: [DocspaceApiSdk::FormFieldKeyChangeRequest.new(old_key: 'fromWhom', new_key: 'applicantName')]
)

api.set_form_field_changes(35, body)
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(
    basePath: "https://yourportal.onlyoffice.com",
    customHeaders: ["Authorization": "Bearer YOUR_API_KEY"]
)

let body = SetFormFieldChangesRequest(
    renames: [FormFieldKeyChangeRequest(oldKey: "fromWhom", newKey: "applicantName")]
)

try await FilesApi.setFormFieldChanges(
    fileId: 35,
    setFormFieldChangesRequest: body,
    apiConfiguration: config
)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    FilesApi,
    SetFormFieldChangesRequest,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FilesApi(config);

    const body: SetFormFieldChangesRequest = {
        renames: [{ oldKey: "fromWhom", newKey: "applicantName" }],
    };

    await api.setFormFieldChanges({ fileId: 35, setFormFieldChangesRequest: body });
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The report was taken; a late, repeated or surplus one is dropped without an error | - | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body is missing, `version` is less than 1, `sequence` is negative, `renames` has more than 500 entries or a null one, a key is empty or longer than 255 characters, or `sessionId` is longer than 64 characters or has other characters than letters, digits, hyphens and underscores | - | - |
| **403** | The file is not a PDF form of a form-filling room, it is a copy of a form, the caller may not edit it, or the document editors are Community Edition, which do not track renamed fields | - | - |
| **404** | No file with this identifier exists | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

null (empty response body)

## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
