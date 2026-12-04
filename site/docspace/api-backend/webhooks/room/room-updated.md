# room.updated

> RoomDelivery roomUpdated

`POST` to the URL of the subscription

Sent on the `room.updated` event. The body is a RoomDelivery, whose `payload` is a RoomPayload. Roles that may subscribe to it: `DocSpaceAdmin`, `RoomAdmin`, `User`.

Raised by these REST API operations:

- [`PUT api/2.0/files/folder/{folderId}`](../../usage-api/files/folders/rename-folder.md) (Rename a folder), instead when the folder is a room
- [`POST api/2.0/files/owner`](../../usage-api/files/sharing/change-file-owner.md) (Change the room or file owner), for every listed room whose owner changes
- [`POST api/2.0/files/rooms/fromtemplate`](../../usage-api/rooms/create-room-from-template.md) (Create a room from the template), after it when `quota` is given
- [`PUT api/2.0/files/rooms/resetquota`](../../usage-api/files/quota/reset-room-quota.md) (Reset the room quota limit), for every listed room, even when its quota does not change
- [`PUT api/2.0/files/rooms/roomquota`](../../usage-api/files/quota/update-rooms-quota.md) (Change the room quota limit), for every listed room, even when its quota does not change
- [`PUT api/2.0/files/rooms/{id}`](../../usage-api/rooms/update-room.md) (Update a room), on every successful call, even one that changes nothing
- [`POST api/2.0/files/rooms/{id}/cover`](../../usage-api/rooms/change-room-cover.md) (Change the room cover), when the color or the cover changes
- [`POST api/2.0/files/rooms/{id}/logo`](../../usage-api/rooms/create-room-logo.md) (Set the room logo), when a logo is given in `tmpFile`
- [`DELETE api/2.0/files/rooms/{id}/logo`](../../usage-api/rooms/delete-room-logo.md) (Remove a room logo), when the room had a logo
- [`POST api/2.0/files/roomtemplate`](../../usage-api/rooms/create-room-template.md) (Create a room template), after it when `quota` is given
- [`POST api/2.0/migration/migrate`](../../usage-api/migration/start-migration.md) (Start migration), for every room the queued import moves to its owner, a room admin or DocSpace admin
- [`POST api/2.0/people/type`](../../usage-api/people/user-type/start-user-type-update.md) (Start updating user type), for every room of the account, once the job moves it to the recipient
- `PUT internal/ai/agents/agentquota` (Change the AI agent quota limit), instead for a listed ID that is an ordinary room, which the operation does not refuse
- `PUT internal/ai/agents/resetquota` (Reset the AI agents quota limit), instead for a listed ID that is an ordinary room, which the operation does not refuse

## Request headers

| Name | Description |
|------------- | -------------|
| **x-docspace-signature-256** | `sha256=` and the uppercase hex HMAC-SHA256 of the raw body under the subscription's secret. The only header that is authenticated; compare it case-insensitively. |
| **x-docspace-event-id** | A copy of `event.id`, for dropping an already-seen delivery without parsing the body. Not covered by the signature. |
| **x-docspace-event-timestamp** | A copy of `event.createOn`, in the same ISO-8601 UTC spelling. Not covered by the signature. |

## Request body

[**RoomDelivery**](../models/room-delivery.md)

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
BODY='{"event":{"id":1234,"trigger":"room.updated","createOn":"2024-01-15T10:30:00Z"},"webhook":{"id":1,"name":"Room activity"},"payload":{"id":5,"title":"Marketing","parentId":2}}'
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

  if (event.trigger === "room.updated") {
    try {
      console.log("room.updated:", payload.title ?? "");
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

router.OnRoomUpdated((RoomDelivery delivery, CancellationToken ct) =>
{
    Console.WriteLine("room.updated: {0}", delivery.Payload?.Title);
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

	router.OnRoomUpdated(func(ctx context.Context, delivery *docspace_webhooks_sdk.RoomDelivery) error {
		fmt.Println("room.updated:", delivery.Payload.GetTitle())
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
from docspace_webhooks_sdk.models import RoomDelivery
from docspace_webhooks_sdk.router import InMemoryEventStore, WebhookRouter

# DocSpace retries a delivery with the same event.id;
# keep these ids in a database in production (EventStore)
router = WebhookRouter("YOUR_WEBHOOK_SECRET", store=InMemoryEventStore())


@router.on("room.updated")
def on_delivery(delivery: RoomDelivery, trigger: str) -> None:
    print("room.updated:", delivery.payload.title or "")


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

        router.onRoomUpdated((RoomDelivery delivery) -> {
            System.out.println("room.updated: " + Objects.toString(delivery.getPayload().getTitle(), ""));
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
import onlyoffice.docspace.webhooks.sdk.models.RoomDelivery
import onlyoffice.docspace.webhooks.sdk.onRoomUpdated

fun main() {
    // DocSpace retries a delivery with the same event.id;
    // keep these ids in a database in production (WebhookEventStore)
    val router = WebhookRouter("YOUR_WEBHOOK_SECRET", InMemoryWebhookEventStore())

    router.onRoomUpdated { delivery: RoomDelivery ->
        println("room.updated: " + (delivery.payload?.title ?: ""))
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
use OnlyOffice\DocSpace\Webhooks\Sdk\Model\RoomDelivery;
use OnlyOffice\DocSpace\Webhooks\Sdk\WebhookRouter;

// DocSpace retries a delivery with the same event.id; under PHP-FPM every
// request starts afresh, so keep these ids in a database (WebhookEventStore)
$router = new WebhookRouter('YOUR_WEBHOOK_SECRET', new InMemoryWebhookEventStore());

$router->on('room.updated', static function (RoomDelivery $delivery): void {
    error_log('room.updated: ' . $delivery->getPayload()->getTitle());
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

router.on('room.updated') do |delivery|
  puts "room.updated: #{delivery.payload.title}"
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

router.onRoomUpdated { (delivery: RoomDelivery) in
    print("room.updated: \(delivery.payload?.title ?? "")")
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
    InMemoryWebhookEventStore,
    RoomDelivery,
    WebhookRouter,
} from "@onlyoffice/docspace-webhooks-sdk";

async function main() {
    // DocSpace retries a delivery with the same event.id;
    // keep these ids in a database in production (WebhookEventStore)
    const router = new WebhookRouter({
        secret: "YOUR_WEBHOOK_SECRET",
        store: new InMemoryWebhookEventStore(),
    });

    router.on("room.updated", (delivery: RoomDelivery) => {
        console.log("room.updated:", delivery.payload?.title ?? "");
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
