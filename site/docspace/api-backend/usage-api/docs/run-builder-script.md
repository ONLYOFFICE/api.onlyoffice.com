# runBuilderScript

> FileOperationWrapper runBuilderScript(RunBuilderScriptRequestDto)

`POST /api/2.0/docs/builder`

Run a document builder script

Queues a document builder script to run in the background. The script can open only portal files, by id. Requires edit and copy access to every file the script opens. Other callers get 403. Each file `outputs` replaces needs edit access. Each target folder needs the right to create files. Without these rights, the call also returns 403. It also returns 403 if a replaced file is locked, open in an editor, or in the trash. A file or folder in a private room or a room with a watermark also returns 403. The call queues work and returns the started operation. Do not repeat it. A caller can run one script at a time. A new call while an earlier script is queued or running returns 403. After a run ends, each call runs the script again. It saves new files under free names. In a room, the portal notifies the room members about each new file. It adds a new version to each replaced file. To track the run, poll `GET api/2.0/files/fileops` with the returned `id` until `finished` is true. Then `files` lists the saved files, including those saved before a failure. A replaced file appears with its new version. On a failure, `error` gives the reason. The portal stops a build after 10 minutes and reports it as failed. The portal saves files missing from `outputs` in `folderId` or the folder of the opened file. A script can call SaveFile in a loop and build the name in code. Such a file cannot be listed in `outputs`. Give each file a name of its own, or only one file keeps it. A loop cannot create or close a document. So create one before the loop and clear it with `Api.GetDocument().RemoveAllElements()`. A run that saves more than 20 files fails and stores none. To only change the format of a file, use `POST api/2.0/docs/converter`. The call returns 400 if the script has more than 20 OpenFile or SaveFile calls. It also returns 400 for an `outputs` key that the script never saves. It also returns 400 if an `outputs` entry has both `fileId` and `folderId`, or neither. A replaced file keeps its title, so an entry with `fileId` and `title` returns 400. It also returns 400 if the saved name has another extension than the file at `fileId`. A malformed script or argument also returns 400, and so does a saved file with nowhere to go. The call returns 404 if an opened or replaced file, or a target folder, does not exist. The call returns these codes before it queues the script.  Raises the `file.created` webhook for each new file the queued script saves. Raises the `file.updated` webhook for each existing file the queued script replaces.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **RunBuilderScriptRequestDto** | body | [**RunBuilderScriptRequestDto**](../models/run-builder-script-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/docs/builder" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "script": "builder.OpenFile(\"1234\"); Api.GetDocument().GetElement(0).AddText(Argument.title); builder.SaveFile(\"docx\", \"result.docx\"); builder.SaveFile(\"pdf\", \"result.pdf\"); builder.CloseFile();"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "script": "builder.OpenFile(\"1234\"); Api.GetDocument().GetElement(0).AddText(Argument.title); builder.SaveFile(\"docx\", \"result.docx\"); builder.SaveFile(\"pdf\", \"result.pdf\"); builder.CloseFile();"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/docs/builder", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.Docs;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new DocsApi(config);

var body = new RunBuilderScriptRequestDto(
    script: "builder.OpenFile(\"1234\"); Api.GetDocument().GetElement(0).AddText(Argument.title); builder.SaveFile(\"docx\", \"result.docx\"); builder.SaveFile(\"pdf\", \"result.pdf\"); builder.CloseFile();");

var result = await api.RunBuilderScriptAsync(runBuilderScriptRequestDto: body);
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

	body := docspace_api_sdk.NewRunBuilderScriptRequestDto(
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("builder.OpenFile(\"1234\"); Api.GetDocument().GetElement(0).AddText(Argument.title); builder.SaveFile(\"docx\", \"result.docx\"); builder.SaveFile(\"pdf\", \"result.pdf\"); builder.CloseFile();")),
	)

	result, _, err := client.DocsAPI.
		RunBuilderScript(ctx).
		RunBuilderScriptRequestDto(*body).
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
from docspace_api_sdk.api.docs.docs_api import DocsApi
from docspace_api_sdk.models import RunBuilderScriptRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = DocsApi(api_client)

    body = RunBuilderScriptRequestDto(
        script="builder.OpenFile(\"1234\"); Api.GetDocument().GetElement(0).AddText(Argument.title); builder.SaveFile(\"docx\", \"result.docx\"); builder.SaveFile(\"pdf\", \"result.pdf\"); builder.CloseFile();",
    )

    result = api.run_builder_script(run_builder_script_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Docs.DocsApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        DocsApi api = new DocsApi(apiClient);

        RunBuilderScriptRequestDto body = new RunBuilderScriptRequestDto()
                .script("builder.OpenFile(\"1234\"); Api.GetDocument().GetElement(0).AddText(Argument.title); builder.SaveFile(\"docx\", \"result.docx\"); builder.SaveFile(\"pdf\", \"result.pdf\"); builder.CloseFile();");

        FileOperationWrapper result = api.runBuilderScript(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Docs.DocsApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.RunBuilderScriptRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(DocsApi::class.java)

    val body = RunBuilderScriptRequestDto(
        script = "builder.OpenFile(\"1234\"); Api.GetDocument().GetElement(0).AddText(Argument.title); builder.SaveFile(\"docx\", \"result.docx\"); builder.SaveFile(\"pdf\", \"result.pdf\"); builder.CloseFile();"
    )

    val response = api.runBuilderScript(runBuilderScriptRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Docs\DocsApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\RunBuilderScriptRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new DocsApi(null, $config);

$body = (new RunBuilderScriptRequestDto())
    ->setScript("builder.OpenFile(\"1234\"); Api.GetDocument().GetElement(0).AddText(Argument.title); builder.SaveFile(\"docx\", \"result.docx\"); builder.SaveFile(\"pdf\", \"result.pdf\"); builder.CloseFile();");

$result = $api->runBuilderScript(run_builder_script_request_dto: $body);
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

api = DocspaceApiSdk::Docs::DocsApi.new

body = DocspaceApiSdk::RunBuilderScriptRequestDto.new(
  script: 'builder.OpenFile("1234"); Api.GetDocument().GetElement(0).AddText(Argument.title); builder.SaveFile("docx", "result.docx"); builder.SaveFile("pdf", "result.pdf"); builder.CloseFile();'
)

result = api.run_builder_script(run_builder_script_request_dto: body)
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

let body = RunBuilderScriptRequestDto(
    script: "builder.OpenFile(\"1234\"); Api.GetDocument().GetElement(0).AddText(Argument.title); builder.SaveFile(\"docx\", \"result.docx\"); builder.SaveFile(\"pdf\", \"result.pdf\"); builder.CloseFile();"
)

let result = try await DocsApi.runBuilderScript(
    runBuilderScriptRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    Configuration,
    DocsApi,
    RunBuilderScriptRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new DocsApi(config);

    const body: RunBuilderScriptRequestDto = {
        script: "builder.OpenFile(\"1234\"); Api.GetDocument().GetElement(0).AddText(Argument.title); builder.SaveFile(\"docx\", \"result.docx\"); builder.SaveFile(\"pdf\", \"result.pdf\"); builder.CloseFile();",
    };

    const response = await api.runBuilderScript({ runBuilderScriptRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The queued document builder operation to poll | [**FileOperationWrapper**](../models/file-operation-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The script or the argument is malformed or too long, the script calls OpenFile or SaveFile too often, a file is addressed by an address, an `outputs` entry breaks the rules above, or a saved file has nowhere to go | - | - |
| **403** | You cannot edit or copy a file the script opens or write a result, a file the script opens lies in a private room or in a room with a watermark, the file to replace or a target folder lies in a private room or in a room with a watermark, the file to replace is locked, being edited or in the trash, or another script of yours is still queued or running | - | - |
| **404** | A file the script opens or replaces, or a target folder, does not exist | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**FileOperationWrapper**](../models/file-operation-wrapper.md)

## Authorization

[Basic](docs.md#basic), [OAuth2](docs.md#oauth2) (scopes: read, write), [ApiKeyBearer](docs.md#apikeybearer), [asc_auth_key](docs.md#asc_auth_key), [Bearer](docs.md#bearer), [OpenId](docs.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
