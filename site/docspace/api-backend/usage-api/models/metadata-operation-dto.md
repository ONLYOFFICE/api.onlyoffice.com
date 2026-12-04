# MetadataOperationDto
The cascade metadata assignment operation status.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **id** | **String** | The operation ID. | [optional] [example: `a1f4c9b2-3d8e-4f77-9b16-2c5de8f0a913`] [nullable] |
| **progress** | **Double** (double) | The operation progress percentage. | [optional] [example: `100`] |
| **isCompleted** | **Boolean** | Specifies if the operation is completed. | [optional] [example: `true`] |
| **error** | **String** | Why the operation failed: the text of a refusal, such as a missing folder or a lack of rights, or a generic text for any other failure, a cancelled pass included. Null while it runs and after it succeeds. | [optional] [example: `Folder not found.`] [nullable] |
| **templateIds** | **List** (int32) | The IDs of the metadata templates the operation propagates to the subtree. Empty when there is no operation to report, so the answer describes nothing in progress. | [optional] [example: `[3]`] [nullable] |
