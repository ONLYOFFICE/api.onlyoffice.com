# ONLYOFFICE Apps AI API

The browsable version of this reference, with a request builder and code samples, is published at
[https://api.onlyoffice.com/docspace/api-backend/usage-api/](https://api.onlyoffice.com/docspace/api-backend/usage-api/).

All URIs are relative to *https://yourportal.onlyoffice.com*, where the host is the address of your Apps instance.

## AI

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiApproveToolCall**](ai/ai-approve-tool-call.md) | **POST** /api/2.0/ai/ai/approve-tool-call | Approve tool call |
| [**aiDenyToolCall**](ai/ai-deny-tool-call.md) | **POST** /api/2.0/ai/ai/deny-tool-call | Deny tool call |
| [**aiRegenerateStream**](ai/ai-regenerate-stream.md) | **POST** /api/2.0/ai/ai/regenerate-stream | Regenerate stream |
| [**aiSend**](ai/ai-send.md) | **POST** /api/2.0/ai/ai/send | Run an AI action |
| [**aiSendCustom**](ai/ai-send-custom.md) | **POST** /api/2.0/ai/ai/send-custom | Send custom |
| [**aiSendWithStream**](ai/ai-send-with-stream.md) | **POST** /api/2.0/ai/ai/send-with-stream | Send with stream |
| [**aiSendWithStreamOpenAI**](ai/ai-send-with-stream-open-ai.md) | **POST** /api/2.0/ai/ai/send-with-stream-openai | Stream a chat in OpenAI format |

## Assignments

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiAssignmentsAssign**](assignments/ai-assignments-assign.md) | **PUT** /api/2.0/ai/assignments/assign | Bind a profile to an action |
| [**aiAssignmentsBulkAssign**](assignments/ai-assignments-bulk-assign.md) | **PUT** /api/2.0/ai/assignments/bulk-assign | Bulk assign |
| [**aiAssignmentsCascadeProfileDelete**](assignments/ai-assignments-cascade-profile-delete.md) | **DELETE** /api/2.0/ai/assignments/cascade-profile-delete | Cascade profile delete |
| [**aiAssignmentsGetAllAssignments**](assignments/ai-assignments-get-all-assignments.md) | **GET** /api/2.0/ai/assignments/get-all-assignments | Get all assignments |
| [**aiAssignmentsGetAssignment**](assignments/ai-assignments-get-assignment.md) | **GET** /api/2.0/ai/assignments/get-assignment | Get assignment |
| [**aiAssignmentsResolveForAction**](assignments/ai-assignments-resolve-for-action.md) | **GET** /api/2.0/ai/assignments/resolve-for-action | Resolve for action |
| [**aiAssignmentsTryResolveForAction**](assignments/ai-assignments-try-resolve-for-action.md) | **GET** /api/2.0/ai/assignments/try-resolve-for-action | Try resolve for action |
| [**aiAssignmentsUnassign**](assignments/ai-assignments-unassign.md) | **DELETE** /api/2.0/ai/assignments/unassign | Clear an action's profile |

## Attachments

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiAttachmentsDelete**](attachments/ai-attachments-delete.md) | **DELETE** /api/2.0/ai/attachments/delete | Delete one attachment |
| [**aiAttachmentsDeleteMany**](attachments/ai-attachments-delete-many.md) | **DELETE** /api/2.0/ai/attachments/delete-many | Delete many |
| [**aiAttachmentsGet**](attachments/ai-attachments-get.md) | **POST** /api/2.0/ai/attachments/get | Get one attachment |
| [**aiAttachmentsGetMany**](attachments/ai-attachments-get-many.md) | **POST** /api/2.0/ai/attachments/get-many | Get many |
| [**aiAttachmentsGetSuggestedQuestions**](attachments/ai-attachments-get-suggested-questions.md) | **POST** /api/2.0/ai/attachments/suggested-questions | Get suggested questions |
| [**aiAttachmentsLinkToMessage**](attachments/ai-attachments-link-to-message.md) | **POST** /api/2.0/ai/attachments/link-to-message | Link to message |
| [**aiAttachmentsSaveFile**](attachments/ai-attachments-save-file.md) | **POST** /api/2.0/ai/attachments/save-file | Save file |
| [**aiAttachmentsSaveFilesMany**](attachments/ai-attachments-save-files-many.md) | **POST** /api/2.0/ai/attachments/save-files-many | Save files many |

## BYOK

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiByokKeysDelete**](byok/ai-byok-keys-delete.md) | **DELETE** /api/2.0/ai/byok/\{id\} | Delete a BYOK key |
| [**aiByokKeysList**](byok/ai-byok-keys-list.md) | **GET** /api/2.0/ai/byok | List BYOK keys |
| [**aiByokKeysSet**](byok/ai-byok-keys-set.md) | **PUT** /api/2.0/ai/byok/\{id\} | Set a BYOK key |
| [**aiByokProviders**](byok/ai-byok-providers.md) | **GET** /api/2.0/ai/byok/providers | List BYOK providers |

## Context

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiContextGetContextFolders**](context/ai-context-get-context-folders.md) | **GET** /api/2.0/ai/context/get-context-folders | Get context folders |
| [**aiContextGetKnowledgeFolders**](context/ai-context-get-knowledge-folders.md) | **GET** /api/2.0/ai/context/get-knowledge-folders | Get knowledge folders |
| [**aiContextGetRoomSkill**](context/ai-context-get-room-skill.md) | **GET** /api/2.0/ai/context/get-room-skill | Get room skill |
| [**aiContextGetRoomSkills**](context/ai-context-get-room-skills.md) | **GET** /api/2.0/ai/context/get-room-skills | Get room skills |

## Editor tools

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiEditorToolsCall**](editor-tools/ai-editor-tools-call.md) | **POST** /api/2.0/ai/editor-tools/call | Call an editor tool |
| [**aiEditorToolsList**](editor-tools/ai-editor-tools-list.md) | **GET** /api/2.0/ai/editor-tools/list | List editor tools |

## Export

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiExportTextToDocx**](export/ai-export-text-to-docx.md) | **POST** /api/2.0/ai/text-to-docx | Start markdown export |

## Metadata

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiMetaFill**](metadata/ai-meta-fill.md) | **POST** /api/2.0/ai/meta/fill | Fill metadata values |
| [**aiMetaGenerate**](metadata/ai-meta-generate.md) | **POST** /api/2.0/ai/meta/generate | Generate metadata fields |

## OpenAI passthrough

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiOpenaiChatCompletions**](openai-passthrough/ai-openai-chat-completions.md) | **POST** /api/2.0/ai/openai/\{profileId\}/v1/chat/completions | OpenAI chat completions passthrough |
| [**aiOpenaiImagesGenerations**](openai-passthrough/ai-openai-images-generations.md) | **POST** /api/2.0/ai/openai/\{profileId\}/v1/images/generations | OpenAI image generation passthrough |

## Preferences

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiPreferencesClearDeepMode**](preferences/ai-preferences-clear-deep-mode.md) | **DELETE** /api/2.0/ai/preferences/clear-deep-mode | Clear deep mode |
| [**aiPreferencesGetDeepMode**](preferences/ai-preferences-get-deep-mode.md) | **GET** /api/2.0/ai/preferences/get-deep-mode | Get deep mode |
| [**aiPreferencesGetReasoningLevel**](preferences/ai-preferences-get-reasoning-level.md) | **GET** /api/2.0/ai/preferences/get-reasoning-level | Get reasoning level |
| [**aiPreferencesGetToolPermissionMode**](preferences/ai-preferences-get-tool-permission-mode.md) | **GET** /api/2.0/ai/preferences/get-tool-permission-mode | Get tool permission mode |
| [**aiPreferencesIsDeepModeSet**](preferences/ai-preferences-is-deep-mode-set.md) | **GET** /api/2.0/ai/preferences/is-deep-mode-set | Is deep mode set |
| [**aiPreferencesSetDeepMode**](preferences/ai-preferences-set-deep-mode.md) | **PUT** /api/2.0/ai/preferences/set-deep-mode | Set deep mode |
| [**aiPreferencesSetReasoningLevel**](preferences/ai-preferences-set-reasoning-level.md) | **PUT** /api/2.0/ai/preferences/set-reasoning-level | Set reasoning level |
| [**aiPreferencesSetToolPermissionMode**](preferences/ai-preferences-set-tool-permission-mode.md) | **PUT** /api/2.0/ai/preferences/set-tool-permission-mode | Set tool permission mode |

## Profiles

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiProfilesCreate**](profiles/ai-profiles-create.md) | **POST** /api/2.0/ai/profiles/create | Create a provider profile |
| [**aiProfilesDelete**](profiles/ai-profiles-delete.md) | **DELETE** /api/2.0/ai/profiles/delete | Delete a provider profile |
| [**aiProfilesGetById**](profiles/ai-profiles-get-by-id.md) | **GET** /api/2.0/ai/profiles/get-by-id | Get a provider profile |
| [**aiProfilesList**](profiles/ai-profiles-list.md) | **GET** /api/2.0/ai/profiles/list | List provider profiles |
| [**aiProfilesListModels**](profiles/ai-profiles-list-models.md) | **GET** /api/2.0/ai/profiles/list-models | List models |
| [**aiProfilesListProviderModels**](profiles/ai-profiles-list-provider-models.md) | **POST** /api/2.0/ai/profiles/list-provider-models | List provider models |
| [**aiProfilesTestConnection**](profiles/ai-profiles-test-connection.md) | **POST** /api/2.0/ai/profiles/test-connection | Test a profile's provider |
| [**aiProfilesUpdate**](profiles/ai-profiles-update.md) | **PUT** /api/2.0/ai/profiles/update | Update a provider profile |

## Prompts

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiPromptsCreate**](prompts/ai-prompts-create.md) | **POST** /api/2.0/ai/prompts/create | Save a prompt |
| [**aiPromptsCreateFolder**](prompts/ai-prompts-create-folder.md) | **POST** /api/2.0/ai/prompts/create-folder | Create folder |
| [**aiPromptsDelete**](prompts/ai-prompts-delete.md) | **DELETE** /api/2.0/ai/prompts/delete | Delete a saved prompt |
| [**aiPromptsDeleteFolder**](prompts/ai-prompts-delete-folder.md) | **DELETE** /api/2.0/ai/prompts/delete-folder | Delete folder |
| [**aiPromptsExport**](prompts/ai-prompts-export.md) | **GET** /api/2.0/ai/prompts/export | Export the prompt library |
| [**aiPromptsGetById**](prompts/ai-prompts-get-by-id.md) | **GET** /api/2.0/ai/prompts/get-by-id | Get a saved prompt |
| [**aiPromptsGetFolderById**](prompts/ai-prompts-get-folder-by-id.md) | **GET** /api/2.0/ai/prompts/get-folder-by-id | Get a prompt folder |
| [**aiPromptsImportBundle**](prompts/ai-prompts-import-bundle.md) | **POST** /api/2.0/ai/prompts/import-bundle | Import bundle |
| [**aiPromptsList**](prompts/ai-prompts-list.md) | **GET** /api/2.0/ai/prompts/list | List saved prompts |
| [**aiPromptsListFolders**](prompts/ai-prompts-list-folders.md) | **GET** /api/2.0/ai/prompts/list-folders | List folders |
| [**aiPromptsMove**](prompts/ai-prompts-move.md) | **PUT** /api/2.0/ai/prompts/move | Move a prompt to a folder |
| [**aiPromptsRenameFolder**](prompts/ai-prompts-rename-folder.md) | **PUT** /api/2.0/ai/prompts/rename-folder | Rename folder |
| [**aiPromptsUpdate**](prompts/ai-prompts-update.md) | **PUT** /api/2.0/ai/prompts/update | Update a saved prompt |

## Settings

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiSettingsGet**](settings/ai-settings-get.md) | **GET** /api/2.0/ai/config | Get AI settings |
| [**aiSettingsGetDocumentAgent**](settings/ai-settings-get-document-agent.md) | **GET** /api/2.0/ai/document-agent/settings | Get the document agent settings |
| [**aiSettingsGetPluginAgent**](settings/ai-settings-get-plugin-agent.md) | **GET** /api/2.0/ai/plugin-agent | Get the availability of the plugin agent |
| [**aiSettingsGetToolMode**](settings/ai-settings-get-tool-mode.md) | **GET** /api/2.0/ai/config/tool-mode | Get the tool permission mode |
| [**aiSettingsGetUser**](settings/ai-settings-get-user.md) | **GET** /api/2.0/ai/config/user | Get user AI settings |
| [**aiSettingsGetVectorization**](settings/ai-settings-get-vectorization.md) | **GET** /api/2.0/ai/config/vectorization | Get vectorization settings |
| [**aiSettingsSetDocumentAgent**](settings/ai-settings-set-document-agent.md) | **PUT** /api/2.0/ai/document-agent/settings | Set the document agent settings |
| [**aiSettingsSetToolMode**](settings/ai-settings-set-tool-mode.md) | **PUT** /api/2.0/ai/config/tool-mode | Set the tool permission mode |
| [**aiSettingsSetUser**](settings/ai-settings-set-user.md) | **PUT** /api/2.0/ai/config/user | Update user AI settings |
| [**aiSettingsSetVectorization**](settings/ai-settings-set-vectorization.md) | **PUT** /api/2.0/ai/config/vectorization | Update vectorization settings |

## Skills

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiSkillsCreate**](skills/ai-skills-create.md) | **POST** /api/2.0/ai/skills/create | Create a skill from the template |
| [**aiSkillsGenerate**](skills/ai-skills-generate.md) | **POST** /api/2.0/ai/skills/generate | Generate a skill |

## Templates

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiTemplatesInstall**](templates/ai-templates-install.md) | **POST** /api/2.0/ai/templates/install | Install a template |
| [**aiTemplatesList**](templates/ai-templates-list.md) | **GET** /api/2.0/ai/templates | Get the templates |

## Threads

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiThreadsAppendUserMessage**](threads/ai-threads-append-user-message.md) | **POST** /api/2.0/ai/threads/append-user-message | Append user message |
| [**aiThreadsClearMessages**](threads/ai-threads-clear-messages.md) | **DELETE** /api/2.0/ai/threads/clear-messages | Clear messages |
| [**aiThreadsCreate**](threads/ai-threads-create.md) | **POST** /api/2.0/ai/threads/create | Create a chat thread |
| [**aiThreadsDelete**](threads/ai-threads-delete.md) | **DELETE** /api/2.0/ai/threads/delete | Delete a chat thread |
| [**aiThreadsDeleteMessage**](threads/ai-threads-delete-message.md) | **DELETE** /api/2.0/ai/threads/delete-message | Delete message |
| [**aiThreadsGetById**](threads/ai-threads-get-by-id.md) | **GET** /api/2.0/ai/threads/get-by-id | Get a chat thread |
| [**aiThreadsGetMessageById**](threads/ai-threads-get-message-by-id.md) | **GET** /api/2.0/ai/threads/get-message-by-id | Get one chat message |
| [**aiThreadsList**](threads/ai-threads-list.md) | **GET** /api/2.0/ai/threads/list | List chat threads |
| [**aiThreadsOpenOrCreate**](threads/ai-threads-open-or-create.md) | **POST** /api/2.0/ai/threads/open-or-create | Open or create |
| [**aiThreadsReadMessages**](threads/ai-threads-read-messages.md) | **GET** /api/2.0/ai/threads/read-messages | Read messages |
| [**aiThreadsRegenerateTitle**](threads/ai-threads-regenerate-title.md) | **POST** /api/2.0/ai/threads/regenerate-title | Regenerate title |
| [**aiThreadsRename**](threads/ai-threads-rename.md) | **PUT** /api/2.0/ai/threads/rename | Rename a chat thread |
| [**aiThreadsTouch**](threads/ai-threads-touch.md) | **POST** /api/2.0/ai/threads/touch | Bump a thread's activity |
| [**aiThreadsUpdateMessage**](threads/ai-threads-update-message.md) | **PUT** /api/2.0/ai/threads/update-message | Update message |

## Tools

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiToolsAddCustomServer**](tools/ai-tools-add-custom-server.md) | **POST** /api/2.0/ai/tools/add-custom-server | Add custom server |
| [**aiToolsGetAllowAlways**](tools/ai-tools-get-allow-always.md) | **GET** /api/2.0/ai/tools/get-allow-always | Get allow always |
| [**aiToolsGetCustomServer**](tools/ai-tools-get-custom-server.md) | **GET** /api/2.0/ai/tools/get-custom-server | Get custom server |
| [**aiToolsGetDisabled**](tools/ai-tools-get-disabled.md) | **GET** /api/2.0/ai/tools/get-disabled | Get disabled |
| [**aiToolsIsAllowAlways**](tools/ai-tools-is-allow-always.md) | **GET** /api/2.0/ai/tools/is-allow-always | Is allow always |
| [**aiToolsIsToolDisabled**](tools/ai-tools-is-tool-disabled.md) | **GET** /api/2.0/ai/tools/is-tool-disabled | Is tool disabled |
| [**aiToolsListCustomServers**](tools/ai-tools-list-custom-servers.md) | **GET** /api/2.0/ai/tools/list-custom-servers | List custom servers |
| [**aiToolsListSystemTools**](tools/ai-tools-list-system-tools.md) | **GET** /api/2.0/ai/tools/list-system-tools | List system tools |
| [**aiToolsRemoveCustomServer**](tools/ai-tools-remove-custom-server.md) | **DELETE** /api/2.0/ai/tools/remove-custom-server | Remove custom server |
| [**aiToolsReplaceAllCustomServers**](tools/ai-tools-replace-all-custom-servers.md) | **PUT** /api/2.0/ai/tools/replace-all-custom-servers | Replace all custom servers |
| [**aiToolsSetAllowAlways**](tools/ai-tools-set-allow-always.md) | **PUT** /api/2.0/ai/tools/set-allow-always | Set allow always |
| [**aiToolsSetDisabled**](tools/ai-tools-set-disabled.md) | **PUT** /api/2.0/ai/tools/set-disabled | Set disabled |
| [**aiToolsUpdateCustomServer**](tools/ai-tools-update-custom-server.md) | **PUT** /api/2.0/ai/tools/update-custom-server | Update custom server |

## Vectorization

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiVectorizationStartTask**](vectorization/ai-vectorization-start-task.md) | **POST** /api/2.0/ai/vectorization/tasks | Start a vectorization task |

## Web search

| Method | HTTP request | Description |
|------------ | ------------- | -------------|
| [**aiWebSearchClear**](web-search/ai-web-search-clear.md) | **DELETE** /api/2.0/ai/web-search/clear | Clear the web-search configuration |
| [**aiWebSearchConfigure**](web-search/ai-web-search-configure.md) | **PUT** /api/2.0/ai/web-search/configure | Configure and verify web search |
| [**aiWebSearchGetActiveConfig**](web-search/ai-web-search-get-active-config.md) | **GET** /api/2.0/ai/web-search/get-active-config | Get active config |
| [**aiWebSearchIsConfigured**](web-search/ai-web-search-is-configured.md) | **GET** /api/2.0/ai/web-search/is-configured | Is configured |
| [**aiWebSearchPassthroughContents**](web-search/ai-web-search-passthrough-contents.md) | **POST** /api/2.0/ai/websearch/v1/contents | Web page contents passthrough |
| [**aiWebSearchPassthroughSearch**](web-search/ai-web-search-passthrough-search.md) | **POST** /api/2.0/ai/websearch/v1/search | Web search passthrough |
| [**aiWebSearchSetActiveConfig**](web-search/ai-web-search-set-active-config.md) | **PUT** /api/2.0/ai/web-search/set-active-config | Set active config |
| [**aiWebSearchTestConnection**](web-search/ai-web-search-test-connection.md) | **POST** /api/2.0/ai/web-search/test-connection | Test a web-search provider |

## Authorization

### cookieAuth
- **Type**: API key
- **API key parameter name**: asc_auth_key
- **Location**: 

### bearerAuth

- **Type**: HTTP Bearer Token authentication

### asc_auth_key
- **Type**: API key
- **API key parameter name**: asc_auth_key
- **Location**: 

### Basic

- **Type**: HTTP basic authentication

### Bearer

- **Type**: HTTP Bearer Token authentication (JWT)

### ApiKeyBearer
- **Type**: API key
- **API key parameter name**: ApiKeyBearer
- **Location**: HTTP header

### OAuth2

- **Type**: OAuth
- **Flow**: accessCode
- **Authorization URL**: 
- **Scopes**: 
  - read: Read access to protected resources
  - write: Write access to protected resources

### OpenId

### x-signature
- **Type**: API key
- **API key parameter name**: x-signature
- **Location**: 

