# aiSendWithStream 200 response

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **type** | **String** | Emitted once per `sendWithStream` call, immediately after the user message has been persisted by storage and before the assistant stream starts. Carries the storage-assigned `id` and `createdAt`. The UI uses it to render the user bubble — no client-side optimistic placeholder is needed, which keeps the runtime tree free of phantom nodes from index-fallback ids. | [required] [enum: `user-message-stored`, `message-start`, `message-delta`, `message-end`, `message-incomplete`, `tool-call-pending`, `thread-title`, `context-compacted`, `error`] |
| **message** | **String** | A generic text; it never carries the cause. | [required] |
| **messageId** | **String** | The storage identifier of that message. | [optional] |
| **idx** | **BigDecimal** | The zero-based position of the pending tool call within the message. | [optional] |
| **threadId** | **String** | The thread the event belongs to. | [optional] |
| **autoAllow** | **Boolean** | The tool runs without asking the user, as the user's tool permission mode decides: under `ask` never - the always-allow list, `requireApproval` and the annotations are all ignored; under `auto` a tool on the always-allow list, one with `requireApproval: false`, or one annotated `readOnlyHint: true` or `destructiveHint: false`; under `allow` every tool. | [optional] |
| **serverExecuted** | **Boolean** | The tool is run by the service itself: the client must not run it, only ask for approval (unless `autoAllow`) and approve or deny the call - an approval needs no `result`. | [optional] |
| **title** | **String** | The generated thread title. | [optional] |
| **profileId** | **String** | The profile that generated the title, when one was used. | [optional] |
