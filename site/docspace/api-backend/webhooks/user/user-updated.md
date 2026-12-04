# user.updated

> UserDelivery userUpdated

`POST` to the URL of the subscription

Sent on the `user.updated` event. The body is a UserDelivery, whose `payload` is a UserPayload. Roles that may subscribe to it: `DocSpaceAdmin`, `RoomAdmin`, `User`.

Raised by these REST API operations:

- [`DELETE api/2.0/people/@self`](../../usage-api/people/profiles/delete-profile.md) (Close my own profile), and not `user.deleted`
- [`PUT api/2.0/people/activationstatus/{activationStatus}`](../../usage-api/people/user-status/update-user-activation-status.md) (Set my activation status), for the caller's account, even when the status does not change
- [`PUT api/2.0/people/status/{status}`](../../usage-api/people/user-status/update-user-status.md) (Change a user status), for every listed account, changed or not, and for none after a 402
- [`POST api/2.0/people/type`](../../usage-api/people/user-type/start-user-type-update.md) (Start updating user type), once the queued type change succeeds, not when it is cancelled or fails
- [`PUT api/2.0/people/type/{type}`](../../usage-api/people/user-type/update-user-type.md) (Change a user type), for every changed account, one by one
- [`PUT api/2.0/people/{userId}`](../../usage-api/people/profiles/update-member.md) (Update a user), on every call for the caller's own account, even one that changes nothing
- [`PUT api/2.0/people/{userId}`](../../usage-api/people/profiles/update-member.md) (Update a user), for another account when `disable` is sent or `isUser` changes the type
- [`PUT api/2.0/people/{userId}/culture`](../../usage-api/people/profiles/update-member-culture.md) (Update a user culture), even when the culture does not change
- [`POST api/2.0/people/{userId}/photo`](../../usage-api/people/photos/upload-member-photo.md) (Upload a user photo), only when `autosave` is true and the image is saved to the profile
- [`PUT api/2.0/people/{userId}/photo`](../../usage-api/people/photos/update-member-photo.md) (Update a user photo), on every call, even when `files` is the current avatar
- [`DELETE api/2.0/people/{userId}/photo`](../../usage-api/people/photos/delete-member-photo.md) (Delete a user photo), even when the profile had no avatar

Not raised when the groups of a user are changed through the group API - [`PUT api/2.0/group/{id}`](../../usage-api/group/update-group.md), `POST`, `PUT` and [`DELETE api/2.0/group/{id}/members`](../../usage-api/group/remove-members-from.md), [`PUT api/2.0/group/{fromId}/members/{toId}`](../../usage-api/group/move-members-to.md) and [`PUT api/2.0/group/{id}/manager`](../../usage-api/group/set-group-manager.md): those raise `group.updated` of each group concerned instead, and the `groups` of the user's payload are read again from the next `user.*` event. A change of the `department` list through [`PUT api/2.0/people/{userId}`](../../usage-api/people/profiles/update-member.md) is the other way round: it arrives as `user.updated` of that user, and the groups it adds the user to or removes them from raise no `group.updated`; `department` given on creating a profile arrives within its `user.created` only.

## Request headers

| Name | Description |
|------------- | -------------|
| **x-docspace-signature-256** | `sha256=` and the uppercase hex HMAC-SHA256 of the raw body under the subscription's secret. The only header that is authenticated; compare it case-insensitively. |
| **x-docspace-event-id** | A copy of `event.id`, for dropping an already-seen delivery without parsing the body. Not covered by the signature. |
| **x-docspace-event-timestamp** | A copy of `event.createOn`, in the same ISO-8601 UTC spelling. Not covered by the signature. |

## Request body

[**UserDelivery**](../models/user-delivery.md)

## Example

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="api-example" queryString>
<TabItem value="curl" label="cURL">

```bash
BODY='{"event":{"id":1234,"trigger":"user.updated","createOn":"2024-01-15T10:30:00Z"},"webhook":{"id":1,"name":"Room activity"},"payload":{"id":"9924256a-739c-462b-be1a-e1d3a1d6f2d4","displayName":"Mike Zanyatski","email":"mike.zanyatski@example.com"}}'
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

  if (event.trigger === "user.updated") {
    try {
      console.log("user.updated:", payload.email ?? "");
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

router.OnUserUpdated((UserDelivery delivery, CancellationToken ct) =>
{
    Console.WriteLine("user.updated: {0}", delivery.Payload?.Email);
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

	router.OnUserUpdated(func(ctx context.Context, delivery *docspace_webhooks_sdk.UserDelivery) error {
		fmt.Println("user.updated:", delivery.Payload.GetEmail())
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
from docspace_webhooks_sdk.models import UserDelivery
from docspace_webhooks_sdk.router import InMemoryEventStore, WebhookRouter

# DocSpace retries a delivery with the same event.id;
# keep these ids in a database in production (EventStore)
router = WebhookRouter("YOUR_WEBHOOK_SECRET", store=InMemoryEventStore())


@router.on("user.updated")
def on_delivery(delivery: UserDelivery, trigger: str) -> None:
    print("user.updated:", delivery.payload.email or "")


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

        router.onUserUpdated((UserDelivery delivery) -> {
            System.out.println("user.updated: " + Objects.toString(delivery.getPayload().getEmail(), ""));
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
import onlyoffice.docspace.webhooks.sdk.models.UserDelivery
import onlyoffice.docspace.webhooks.sdk.onUserUpdated

fun main() {
    // DocSpace retries a delivery with the same event.id;
    // keep these ids in a database in production (WebhookEventStore)
    val router = WebhookRouter("YOUR_WEBHOOK_SECRET", InMemoryWebhookEventStore())

    router.onUserUpdated { delivery: UserDelivery ->
        println("user.updated: " + (delivery.payload?.email ?: ""))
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
use OnlyOffice\DocSpace\Webhooks\Sdk\Model\UserDelivery;
use OnlyOffice\DocSpace\Webhooks\Sdk\WebhookRouter;

// DocSpace retries a delivery with the same event.id; under PHP-FPM every
// request starts afresh, so keep these ids in a database (WebhookEventStore)
$router = new WebhookRouter('YOUR_WEBHOOK_SECRET', new InMemoryWebhookEventStore());

$router->on('user.updated', static function (UserDelivery $delivery): void {
    error_log('user.updated: ' . $delivery->getPayload()->getEmail());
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

router.on('user.updated') do |delivery|
  puts "user.updated: #{delivery.payload.email}"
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

router.onUserUpdated { (delivery: UserDelivery) in
    print("user.updated: \(delivery.payload?.email ?? "")")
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
    UserDelivery,
    WebhookRouter,
} from "@onlyoffice/docspace-webhooks-sdk";

async function main() {
    // DocSpace retries a delivery with the same event.id;
    // keep these ids in a database in production (WebhookEventStore)
    const router = new WebhookRouter({
        secret: "YOUR_WEBHOOK_SECRET",
        store: new InMemoryWebhookEventStore(),
    });

    router.on("user.updated", (delivery: UserDelivery) => {
        console.log("user.updated:", delivery.payload?.email ?? "");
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
