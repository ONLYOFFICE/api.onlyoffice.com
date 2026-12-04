# checkFillFormDraft

> StringWrapper checkFillFormDraft(fileId, CheckFillFormDraftRequest)

`POST /api/2.0/files/masterform/{fileId}/checkfillformdraft`

Open a form draft for filling

Returns the editor address of a PDF form, or of a personal draft that it creates. To start filling in a form-filling room, use `PUT api/2.0/files/file/{fileId}/manageformfilling` first. Requires read access to the form. Other callers get 403. An external link holder can call it without signing in. Without a sign-in or link key, the call returns 401. With `action` set to `view` or `embedded`, the call returns the address of the form itself. It does the same for a caller who can edit the form, and before filling starts. Otherwise, a caller with fill-forms access gets a personal draft. The first such call changes data. It copies the form to the in-progress folder under the caller's name and clears its new mark. A repeated call returns the same draft. It creates a new one if the draft is deleted, in Trash, or locked by another user. Without a sign-in, each call creates a new draft. For an invalid draft, the call returns its address with a notice to discard it. A draft becomes invalid if the form is deleted or changed, or the caller loses fill-forms access. The next call on the form then creates a new draft. When the call creates or rejects a draft, the address ends with a `#message/` notice for the editor. For the full editor configuration, use `GET api/2.0/files/file/{fileId}/openedit`. The call returns 403 for a form in Trash or in a folder where the caller cannot fill forms. It also returns 403 for a past revision without history access. The call returns 404 for an unknown file or revision. It returns 400 if the body has no `version`. It returns 415 for a format the editors cannot open. It returns 402 if the draft exceeds the storage quota.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **fileId** | path | **Integer** (int32) | The identifier of the PDF form to open, as it is returned by a room listing such as `GET api/2.0/files/{folderId}`. The identifier of an already created draft is accepted here as well. | [required] [example: `1`] |
| **CheckFillFormDraftRequest** | body | [**CheckFillFormDraftRequest**](../../models/check-fill-form-draft-request.md) | The revision of the form to open and what the caller intends to do with it. | [required] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/files/masterform/1/checkfillformdraft" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "version": 0
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "version": 0
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/files/masterform/1/checkfillformdraft", requestOptions)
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

var body = new CheckFillFormDraftRequest(version: 0);

var result = await api.CheckFillFormDraftAsync(fileId: 1, checkFillFormDraftRequest: body);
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

	body := docspace_api_sdk.NewCheckFillFormDraftRequest(0)

	result, _, err := client.FilesFilesAPI.
		CheckFillFormDraft(ctx, 1).
		CheckFillFormDraftRequest(*body).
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
from docspace_api_sdk.models import CheckFillFormDraftRequest

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = FilesApi(api_client)

    body = CheckFillFormDraftRequest(version=0)

    result = api.check_fill_form_draft(file_id=1, check_fill_form_draft_request=body)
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

        CheckFillFormDraftRequest body = new CheckFillFormDraftRequest().version(0);

        StringWrapper result = api.checkFillFormDraft(1, body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Files.FilesApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.CheckFillFormDraftRequest

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(FilesApi::class.java)

    val body = CheckFillFormDraftRequest(version = 0)

    val response = api.checkFillFormDraft(fileId = 1, checkFillFormDraftRequest = body)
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
use OpenAPI\Client\Model\CheckFillFormDraftRequest;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new FilesApi(null, $config);

$body = (new CheckFillFormDraftRequest())->setVersion(0);

$result = $api->checkFillFormDraft(file_id: 1, check_fill_form_draft_request: $body);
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

body = DocspaceApiSdk::CheckFillFormDraftRequest.new(version: 0)

result = api.check_fill_form_draft(1, body)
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

let body = CheckFillFormDraftRequest(version: 0)

let result = try await FilesApi.checkFillFormDraft(
    fileId: 1,
    checkFillFormDraftRequest: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    CheckFillFormDraftRequest,
    Configuration,
    FilesApi,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new FilesApi(config);

    const body: CheckFillFormDraftRequest = { version: 0 };

    const response = await api.checkFillFormDraft({
        fileId: 1,
        checkFillFormDraftRequest: body,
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
| **200** | The editor address to open, with an optional notice fragment | [**StringWrapper**](../../models/string-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `version` | - | - |
| **401** | An anonymous caller has no external link | - | - |
| **402** | The personal draft does not fit into the storage quota of the portal or the room | - | - |
| **403** | The caller cannot open the form, asked for a past revision without history access, the form is in Trash, or the caller may fill the form but not the folder it lies in | - | - |
| **404** | The file id, or the requested version of it, resolves to nothing | - | - |
| **415** | The file is in a format the editors can neither edit nor open for viewing | - | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**StringWrapper**](../../models/string-wrapper.md)

## Third-party storage

For a file or folder in a connected third-party storage the identifier is a string such as `sbox-42`, and the call differs in these parts only:

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **fileId** | path | **String** | The identifier of the PDF form to open, as it is returned by a room listing such as &#x60;GET api/2.0/files/\{folderId\}&#x60;. The identifier of an already created draft is accepted here as well. | [required] [example: `sbox-42-L1JlcG9ydC5kb2N4`] |


## Authorization

[Basic](../files.md#basic), [OAuth2](../files.md#oauth2) (scopes: read, write), [ApiKeyBearer](../files.md#apikeybearer), [asc_auth_key](../files.md#asc_auth_key), [Bearer](../files.md#bearer), [OpenId](../files.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
