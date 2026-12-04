# TransactionInfoDto
Represents information about the transaction applied to an account.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **date** | [**ApiDateTime**](api-date-time.md) | The date and time when the credit transaction occurred. It carries its own offset. | [optional] |
| **currency** | **String** | The three-character ISO 4217 currency symbol. | [optional] [example: `"USD"`] [nullable] |
| **amount** | **Double** (double) | The amount in the specified currency. | [optional] [example: `1500.75`] |
