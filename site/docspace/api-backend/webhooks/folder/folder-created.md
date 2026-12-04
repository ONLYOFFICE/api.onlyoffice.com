# folder.created

> FolderDelivery folderCreated

`POST` to the URL of the subscription

Sent on the `folder.created` event. The body is a FolderDelivery, whose `payload` is a FolderPayload. Roles that may subscribe to it: `DocSpaceAdmin`, `RoomAdmin`, `User`.

Raised by these REST API operations:

- [`POST api/2.0/files/folder/{folderId}`](../../usage-api/files/folders/create-folder.md) (Create a folder)
- [`POST api/2.0/migration/migrate`](../../usage-api/migration/start-migration.md) (Start migration), for every folder the queued import creates, including one per imported user for their files
- [`PUT api/2.0/people/delete`](../../usage-api/people/profiles/remove-users.md) (Delete users), for every deleted account that shared files, once the job creates a folder for them
- [`POST api/2.0/people/delete/personal/start`](../../usage-api/people/user-data/start-delete-personal-folder.md) (Delete the personal folder), when the job moves shared files of the caller to a new folder of another member
- [`POST api/2.0/people/reassign/start`](../../usage-api/people/user-data/start-reassign.md) (Start the data reassignment), when the job creates a folder for shared files, but not `room.updated` for moved rooms
- [`POST api/2.0/people/remove/start`](../../usage-api/people/user-data/start-remove.md) (Start the data deletion), when the job moves shared files to a new folder of the caller, but no `user.deleted`
- [`DELETE api/2.0/people/{userId}`](../../usage-api/people/profiles/delete-member.md) (Delete a user), once the data deletion job creates a folder for the files that the account shared

Also raised by the automatic clean-up of a guest's personal folder left unchanged for 30 days, once for the folder it creates in the personal section of the member who takes over the files and folders the guest shared from it.

## Request headers

| Name | Description |
|------------- | -------------|
| **x-docspace-signature-256** | `sha256=` and the uppercase hex HMAC-SHA256 of the raw body under the subscription's secret. The only header that is authenticated; compare it case-insensitively. |
| **x-docspace-event-id** | A copy of `event.id`, for dropping an already-seen delivery without parsing the body. Not covered by the signature. |
| **x-docspace-event-timestamp** | A copy of `event.createOn`, in the same ISO-8601 UTC spelling. Not covered by the signature. |

## Request body

[**FolderDelivery**](../models/folder-delivery.md)

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
BODY='{"event":{"id":1234,"trigger":"folder.created","createOn":"2024-01-15T10:30:00Z"},"webhook":{"id":1,"name":"Room activity"},"payload":{"id":8,"title":"Q3 Reports","parentId":5}}'
SIGNATURE=$(printf '%s' "$BODY" | openssl dgst -sha256 -hmac 'YOUR_WEBHOOK_SECRET' | awk '{print $NF}' | tr a-f A-F)

curl -X POST 'https://example.com/hooks/docspace' \
  -H 'Content-Type: application/json' \
  -H "x-docspace-signature-256: sha256=$SIGNATURE" \
  -H 'x-docspace-event-id: 1234' \
  -H 'x-docspace-event-timestamp: 2024-01-15T10:30:00Z' \
  --data-binary "$BODY"
```

</TabItem>
<TabItem value="javascript" label="JavaScript">

```javascript
import { createHmac, timingSafeEqual } from "node:crypto";

const secret = "YOUR_WEBHOOK_SECRET";
// DocSpace retries a delivery with the same event.id; keep these ids in a database in production
const processed = new Set();

function handleWebhook(body, signature) {
  const digest = createHmac("sha256", secret).update(body).digest("hex");
  const expected = Buffer.from(`sha256=${digest}`);
  const received = Buffer.from(String(signature ?? "").toLowerCase());
  if (
    received.length !== expected.length ||
    !timingSafeEqual(received, expected)
  ) {
    return 401;
  }

  let event, payload;
  try {
    ({ event, payload } = JSON.parse(body));
  } catch {
    return 400;
  }
  if (!event?.trigger || !payload) {
    return 400;
  }
  const id = event.id;
  if (id != null && processed.has(id)) {
    return 200;
  }

  if (event.trigger === "folder.created") {
    try {
      console.log("folder.created:", payload.title ?? "");
    } catch {
      return 500;
    }
  }
  if (id != null) {
    processed.add(id);
  }
  return 200;
}

// In your HTTP handler: the raw body and the x-docspace-signature-256 header of the request
const status = handleWebhook(body, signature);
// Answer DocSpace with this status
```

</TabItem>
<TabItem value="csharp" label="C#">

```csharp
using DocSpace.Webhooks.SDK;
using DocSpace.Webhooks.SDK.Model;

// DocSpace retries a delivery with the same event.id;
// keep these ids in a database in production (IWebhookEventStore)
var router = new WebhookRouter("YOUR_WEBHOOK_SECRET", new InMemoryWebhookEventStore());

router.OnFolderCreated((FolderDelivery delivery, CancellationToken ct) =>
{
    Console.WriteLine("folder.created: {0}", delivery.Payload?.Title);
    return Task.CompletedTask;
});

// In your HTTP handler: the raw body and the x-docspace-signature-256
// and x-docspace-event-id headers of the request
var result = await router.HandleAsync(body, signature, eventId);
// Answer DocSpace with result.StatusCode
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import (
	"context"
	"fmt"
	"log"

	docspace_webhooks_sdk "github.com/ONLYOFFICE/docspace-api-sdk-go/webhooks"
)

func main() {
	// DocSpace retries a delivery with the same event.id;
	// keep these ids in a database in production (WebhookEventStore)
	router, err := docspace_webhooks_sdk.NewWebhookRouter("YOUR_WEBHOOK_SECRET",
		docspace_webhooks_sdk.NewInMemoryWebhookEventStore())
	if err != nil {
		log.Fatal(err)
	}

	router.OnFolderCreated(func(ctx context.Context, delivery *docspace_webhooks_sdk.FolderDelivery) error {
		fmt.Println("folder.created:", delivery.Payload.GetTitle())
		return nil
	})

	// In your HTTP handler: the raw body and the x-docspace-signature-256
	// and x-docspace-event-id headers of the request; w is its ResponseWriter
	result := router.Handle(context.Background(), body, signature, eventID)
	w.WriteHeader(result.StatusCode)
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
from docspace_webhooks_sdk.models import FolderDelivery
from docspace_webhooks_sdk.router import InMemoryEventStore, WebhookRouter

# DocSpace retries a delivery with the same event.id;
# keep these ids in a database in production (EventStore)
router = WebhookRouter("YOUR_WEBHOOK_SECRET", store=InMemoryEventStore())


@router.on("folder.created")
def on_delivery(delivery: FolderDelivery, trigger: str) -> None:
    print("folder.created:", delivery.payload.title or "")


# In your HTTP handler: the raw body and the x-docspace-signature-256
# and x-docspace-event-id headers of the request
result = router.handle(body, signature, event_id)
# Answer DocSpace with result.status_code
```

</TabItem>
<TabItem value="java" label="Java">

```java
import com.onlyoffice.docspace.webhooks.sdk.InMemoryWebhookEventStore;
import com.onlyoffice.docspace.webhooks.sdk.WebhookHandleResult;
import com.onlyoffice.docspace.webhooks.sdk.WebhookRouter;
import com.onlyoffice.docspace.webhooks.sdk.model.*;
import java.util.Objects;

public class Example {
    public static void main(String[] args) {
        // DocSpace retries a delivery with the same event.id;
        // keep these ids in a database in production (WebhookEventStore)
        WebhookRouter router = new WebhookRouter("YOUR_WEBHOOK_SECRET",
                new InMemoryWebhookEventStore());

        router.onFolderCreated((FolderDelivery delivery) -> {
            System.out.println("folder.created: " + Objects.toString(delivery.getPayload().getTitle(), ""));
        });

        // In your HTTP handler: the raw body and the x-docspace-signature-256
        // and x-docspace-event-id headers of the request
        WebhookHandleResult result = router.handle(body, signature, eventId);
        // Answer DocSpace with result.statusCode()
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import onlyoffice.docspace.webhooks.sdk.InMemoryWebhookEventStore
import onlyoffice.docspace.webhooks.sdk.WebhookRouter
import onlyoffice.docspace.webhooks.sdk.models.FolderDelivery
import onlyoffice.docspace.webhooks.sdk.onFolderCreated

fun main() {
    // DocSpace retries a delivery with the same event.id;
    // keep these ids in a database in production (WebhookEventStore)
    val router = WebhookRouter("YOUR_WEBHOOK_SECRET", InMemoryWebhookEventStore())

    router.onFolderCreated { delivery: FolderDelivery ->
        println("folder.created: " + (delivery.payload?.title ?: ""))
    }

    // In your HTTP handler: the raw body and the x-docspace-signature-256
    // and x-docspace-event-id headers of the request
    val result = router.handle(body, signature, eventId)
    // Answer DocSpace with result.statusCode
}
```

</TabItem>
<TabItem value="php" label="PHP">

```php
<?php

require_once __DIR__ . '/vendor/autoload.php';

use OnlyOffice\DocSpace\Webhooks\Sdk\InMemoryWebhookEventStore;
use OnlyOffice\DocSpace\Webhooks\Sdk\Model\FolderDelivery;
use OnlyOffice\DocSpace\Webhooks\Sdk\WebhookRouter;

// DocSpace retries a delivery with the same event.id; under PHP-FPM every
// request starts afresh, so keep these ids in a database (WebhookEventStore)
$router = new WebhookRouter('YOUR_WEBHOOK_SECRET', new InMemoryWebhookEventStore());

$router->on('folder.created', static function (FolderDelivery $delivery): void {
    error_log('folder.created: ' . $delivery->getPayload()->getTitle());
});

// The raw body and the x-docspace-signature-256
// and x-docspace-event-id headers of the request
$result = $router->handle(
    file_get_contents('php://input'),
    $_SERVER['HTTP_X_DOCSPACE_SIGNATURE_256'] ?? null,
    $_SERVER['HTTP_X_DOCSPACE_EVENT_ID'] ?? null
);
http_response_code($result->statusCode);
```

</TabItem>
<TabItem value="ruby" label="Ruby">

```ruby
require 'docspace-webhooks-sdk'

# DocSpace retries a delivery with the same event.id;
# keep these ids in a database in production (a store with processed? and mark_processed)
router = DocspaceWebhooksSdk::WebhookRouter.new(
  'YOUR_WEBHOOK_SECRET', store: DocspaceWebhooksSdk::InMemoryEventStore.new
)

router.on('folder.created') do |delivery|
  puts "folder.created: #{delivery.payload.title}"
end

# In your HTTP handler: the raw body and the x-docspace-signature-256
# and x-docspace-event-id headers of the request
result = router.handle(body, signature, event_id)
# Answer DocSpace with result.status_code
```

</TabItem>
<TabItem value="swift" label="Swift">

```swift
import DocSpaceWebhooksSDK

// DocSpace retries a delivery with the same event.id;
// keep these ids in a database in production (WebhookEventStore)
let router = try WebhookRouter(secret: "YOUR_WEBHOOK_SECRET", store: InMemoryWebhookEventStore())

router.onFolderCreated { (delivery: FolderDelivery) in
    print("folder.created: \(delivery.payload?.title ?? "")")
}

// In your HTTP handler: the raw body and the x-docspace-signature-256
// and x-docspace-event-id headers of the request
let result = await router.handle(body: body, signature: signature, eventIdHeader: eventId)
// Answer DocSpace with result.statusCode
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import {
    FolderDelivery,
    InMemoryWebhookEventStore,
    WebhookRouter,
} from "@onlyoffice/docspace-webhooks-sdk";

async function main() {
    // DocSpace retries a delivery with the same event.id;
    // keep these ids in a database in production (WebhookEventStore)
    const router = new WebhookRouter({
        secret: "YOUR_WEBHOOK_SECRET",
        store: new InMemoryWebhookEventStore(),
    });

    router.on("folder.created", (delivery: FolderDelivery) => {
        console.log("folder.created:", delivery.payload?.title ?? "");
    });

    // In your HTTP handler: the raw body and the x-docspace-signature-256
    // and x-docspace-event-id headers of the request
    const result = await router.handle(body, signature, eventId);
    // Answer DocSpace with result.statusCode
}

main();
```

</TabItem>
</Tabs>

## Responses

| Status code | Description |
|------------- | -------------|
| **2XX** | Acknowledges the delivery. The answer's body is kept in the delivery log, not interpreted. |
| **410** | Deletes the subscription at once; nothing is retried or sent to it any more. |
| **default** | Any other status, a redirect, a timeout or a network error fails the attempt, which is retried on the schedule the description of this document gives. |

## HTTP request headers

- **Content-Type**: application/json
