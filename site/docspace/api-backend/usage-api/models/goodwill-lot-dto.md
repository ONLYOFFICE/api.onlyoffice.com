# GoodwillLotDto
One bonus credit of the portal not spent in full: how much was credited, how much is left, and until when.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **operationId** | **Long** (int64) | The ID of the accounting operation that credited the bonus; it tells apart two credits of the same amount and date. | [optional] [example: `987654`] |
| **amount** | **Double** (double) | The amount credited, in `currency`. It does not fall as the bonus is spent; `remaining` does. | [optional] [example: `50`] |
| **remaining** | **Double** (double) | The part of `amount` that is left to spend, in `currency`. | [optional] [example: `35.5`] |
| **currency** | **String** | The three-character ISO 4217 currency symbol of `amount` and `remaining`. | [optional] [example: `USD`] [nullable] |
| **date** | [**ApiDateTime**](api-date-time.md) | The date and time the bonus was credited. It carries its own offset. | [optional] |
| **expiresAt** | [**ApiDateTime**](api-date-time.md) | The date and time after which whatever is left of the bonus can no longer be spent. It carries its own offset. Null for a bonus that never expires. | [optional] |
