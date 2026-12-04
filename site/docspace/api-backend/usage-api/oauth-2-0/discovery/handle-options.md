# handleOptions

> handleOptions()

`OPTIONS /.well-known/oauth-authorization-server`

Probe the discovery endpoint

Answers the CORS preflight for the OAuth 2.0 Authorization Server metadata endpoint. The endpoint needs no authentication and reads nothing from the request: it always answers 200 with an empty body, and the CORS headers are added by the surrounding filter chain rather than by this handler. It changes no state, and it does not return the authorization server metadata document - issue a GET against the same path for that.

## Parameters
This endpoint does not need any parameter.

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
curl -X OPTIONS "https://yourportal.onlyoffice.com/.well-known/oauth-authorization-server"
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
const requestOptions = {
  method: "OPTIONS",
  redirect: "follow"
};

fetch("https://yourportal.onlyoffice.com/.well-known/oauth-authorization-server", requestOptions)
  .then((response) => response.text())
  .then((result) => console.log(result))
  .catch((error) => console.error(error));
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.API.SDK.Api.OAuth20;
using DocSpace.API.SDK.Client;

var config = new Configuration
{
    BasePath = "https://yourportal.onlyoffice.com"
};

var api = new DiscoveryApi(config);

await api.HandleOptionsAsync();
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
	ctx := context.Background()

	_, err := client.OAuth20DiscoveryAPI.HandleOptions(ctx).Execute()
	if err != nil {
		log.Fatal(err)
	}
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
from docspace_api_sdk import ApiClient, Configuration
from docspace_api_sdk.api.o_auth20.discovery_api import DiscoveryApi

configuration = Configuration(
    host="https://yourportal.onlyoffice.com",
)

with ApiClient(configuration) as api_client:
    api = DiscoveryApi(api_client)

    api.handle_options()
```

</TabItem>
<TabItem value="java" label="Java">

```java
import org.openapitools.client.ApiClient;
import org.openapitools.client.Configuration;
import org.openapitools.client.api.OAuth20.DiscoveryApi;

public class Example {
    public static void main(String[] args) throws Exception {
        ApiClient apiClient = Configuration.getDefaultApiClient();
        apiClient.setBasePath("https://yourportal.onlyoffice.com");

        DiscoveryApi api = new DiscoveryApi(apiClient);

        api.handleOptions();
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.api.sdk.apis.OAuth20.DiscoveryApi
import onlyoffice.docspace.api.sdk.infrastructure.ApiClient

import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val apiClient = ApiClient(baseUrl = "https://yourportal.onlyoffice.com")

    val api = apiClient.createService(DiscoveryApi::class.java)

    val response = api.handleOptions()
    println(response.code())
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OpenAPI\Client\Api\OAuth20\DiscoveryApi;
use OpenAPI\Client\Configuration;

$config = Configuration::getDefaultConfiguration();
$config->setHost("https://yourportal.onlyoffice.com");

$api = new DiscoveryApi(null, $config);

$api->handleOptions();
```

</TabItem>
<TabItem value="ruby" label="Ruby">

```ruby
require 'docspace-api-sdk'

DocspaceApiSdk.configure do |config|
  config.scheme = 'https'
  config.host = 'yourportal.onlyoffice.com'
end

api = DocspaceApiSdk::OAuth20::DiscoveryApi.new

api.handle_options
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import OpenAPIClient

let config = OpenAPIClientAPIConfiguration(basePath: "https://yourportal.onlyoffice.com")

try await OAuth20DiscoveryApi.handleOptions(apiConfiguration: config)
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { Configuration, DiscoveryApi } from "@onlyoffice/docspace-api-sdk";

async function main() {
    const config = new Configuration({ basePath: "https://yourportal.onlyoffice.com" });

    const api = new DiscoveryApi(config);

    await api.handleOptions();
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description | Type | Response headers |
|------------- | ------------- | ------------- | -------------|
| **200** | Preflight accepted; the response carries no body | - | - |

## Return type

null (empty response body)

## Authorization

No authorization required

## HTTP request headers

- **Content-Type**: Not defined
- **Accept**: Not defined
