# startBackupRestore

> BackupProgressWrapper startBackupRestore(StartBackupRestoreRequestDto)

`POST /api/2.0/backup/startrestore`

Start the restoring process

Starts restoring the portal from a backup and returns the queued job. The restore replaces the current data of the portal. The source is a backup from the history, or a file in `storageParams` if `backupId` is not a GUID. An all-zero `backupId` selects no backup, so the job fails. Requires the EditPortalSettings permission, which the portal owner and DocSpace admins have. Other callers get 403. With `dump`, a caller without the space access permission also gets 403. The call queues work and cannot be undone. While the restore runs, most API calls return 403. To follow the job, poll `GET api/2.0/backup/getrestoreprogress` until `isCompleted` is true. You cannot cancel a restore through the API. A repeated call during the restore returns 403 or the running job. After the restore ends, a repeated call restores the portal again. If the plan does not allow restoring, the call returns 402. The call returns 400 if `backupId` is missing, or it is not a GUID and `storageParams` has no `filePath`. It also returns 400 if an item of `storageParams` has no key or value, or repeats a key. The call returns 404 if the backup, the file, or its folder does not exist. For `Local` storage, a missing uploaded archive also returns 404. It returns 403 if you cannot create files in the folder of the backup file.

## Parameters

|Name | In | Type | Description | Notes |
|------------- | ------------- | ------------- | ------------- | -------------|
| **StartBackupRestoreRequestDto** | body | [**StartBackupRestoreRequestDto**](../models/start-backup-restore-request-dto.md) |  | [optional] |

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X POST "https://yourportal.onlyoffice.com/api/2.0/backup/startrestore" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "backupId": "11111111-1111-1111-1111-111111111111"
  }'
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Authorization", "Bearer YOUR_API_KEY");

const raw = JSON.stringify({
  "backupId": "11111111-1111-1111-1111-111111111111"
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/api/2.0/backup/startrestore", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.Backup;
using DocSpace.API.SDK.Client;
using DocSpace.API.SDK.Model;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com",
    AccessToken = "YOUR_API_KEY"
};

var api = new BackupApi(config);

var body = new StartBackupRestoreRequestDto(backupId: "11111111-1111-1111-1111-111111111111");

var result = await api.StartBackupRestoreAsync(startBackupRestoreRequestDto: body);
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

	body := docspace_api_sdk.NewStartBackupRestoreRequestDto(
		*docspace_api_sdk.NewNullableString(docspace_api_sdk.PtrString("11111111-1111-1111-1111-111111111111")),
	)

	result, _, err := client.BackupAPI.
		StartBackupRestore(ctx).
		StartBackupRestoreRequestDto(*body).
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
from docspace_api_sdk.api.backup.backup_api import BackupApi
from docspace_api_sdk.models import StartBackupRestoreRequestDto

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
    access_token="YOUR_API_KEY",
)

with ApiClient(configuration) as api_client:
    api = BackupApi(api_client)

    body = StartBackupRestoreRequestDto(backup_id="11111111-1111-1111-1111-111111111111")

    result = api.start_backup_restore(start_backup_restore_request_dto=body)
    print(result)
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.Backup.BackupApi;
import org.openapitools.client.auth.HttpBearerAuth;
import org.openapitools.client.model.*;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        HttpBearerAuth bearer = (HttpBearerAuth) apiClient.getAuthentication("Bearer");
        bearer.setBearerToken("YOUR_API_KEY");

        BackupApi api = new BackupApi(apiClient);

        StartBackupRestoreRequestDto body = new StartBackupRestoreRequestDto()
                .backupId("11111111-1111-1111-1111-111111111111");

        BackupProgressWrapper result = api.startBackupRestore(body);
        System.out.println(result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.Backup.BackupApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient
import onlyoffice.docspace.api.sdk.models.StartBackupRestoreRequestDto

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(
        baseUrl = "https://yourportal.onlyoffice.com",
        authName = "Bearer",
        bearerToken = "YOUR_API_KEY"
    )

    val api = apiClient.createService(BackupApi::class.java)

    val body = StartBackupRestoreRequestDto(
        backupId = "11111111-1111-1111-1111-111111111111"
    )

    val response = api.startBackupRestore(startBackupRestoreRequestDto = body)
    println(response.body())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\Backup\BackupApi;
use OpenAPI\Client\Configuration;
use OpenAPI\Client\Model\StartBackupRestoreRequestDto;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");
$config->setAccessToken("YOUR_API_KEY");

$api = new BackupApi(null, $config);

$body = (new StartBackupRestoreRequestDto())
    ->setBackupId("11111111-1111-1111-1111-111111111111");

$result = $api->startBackupRestore(start_backup_restore_request_dto: $body);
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

api = DocspaceApiSdk::Backup::BackupApi.new

body = DocspaceApiSdk::StartBackupRestoreRequestDto.new(backup_id: '11111111-1111-1111-1111-111111111111')

result = api.start_backup_restore(start_backup_restore_request_dto: body)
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

let body = StartBackupRestoreRequestDto(
    backupId: "11111111-1111-1111-1111-111111111111"
)

let result = try await BackupApi.startBackupRestore(
    startBackupRestoreRequestDto: body,
    apiConfiguration: config
)
print(result)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    BackupApi,
    Configuration,
    StartBackupRestoreRequestDto,
} from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({
        basePath: "https://yourportal.onlyoffice.com",
        accessToken: "YOUR_API_KEY",
    });

    const api = new BackupApi(config);

    const body: StartBackupRestoreRequestDto = {
        backupId: "11111111-1111-1111-1111-111111111111",
    };

    const response = await api.startBackupRestore({ startBackupRestoreRequestDto: body });
    console.log(response.data);
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | The state of the queued restoring job | [**BackupProgressWrapper**](../models/backup-progress-wrapper.md) | `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` |
| **400** | The request body cannot be read or has no `backupId`, `backupId` is not a GUID and `storageParams` has no `filePath`, or an item of `storageParams` is null, has no key or no value, or repeats a key | - | - |
| **402** | The pricing plan of this portal does not allow restoring | - | - |
| **403** | No permissions to perform this action | - | - |
| **404** | The backup record was not found, the file given in `filePath` or its folder was not found, or, for `Local` storage, no backup archive has been uploaded to the portal | - | - |
| **401** | Unauthorized | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **429** | Too Many Requests. | [**ErrorApiResponse**](../models/error-api-response.md) | `Retry-After` |
| **500** | Internal Server Error. | [**ErrorApiResponse**](../models/error-api-response.md) | - |
| **502** | Bad Gateway. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |
| **503** | Service Unavailable. Returned by the reverse proxy, response body may be HTML and not JSON. | - | - |

## Return type

[**BackupProgressWrapper**](../models/backup-progress-wrapper.md)

## Authorization

[Basic](backup.md#basic), [OAuth2](backup.md#oauth2) (scopes: read, write), [ApiKeyBearer](backup.md#apikeybearer), [asc_auth_key](backup.md#asc_auth_key), [Bearer](backup.md#bearer), [OpenId](backup.md#openid)

## HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json
