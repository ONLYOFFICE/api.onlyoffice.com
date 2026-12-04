# PromoCodeDto
The bonus a redeemed promo code credits to the portal.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **status** | [**PromoCodeStatus**](promo-code-status.md) | Whether the bonus is on the bonus balance already or is credited later. | [optional] [enum: `Completed`, `Pending`] |
| **amount** | **Double** (double) | How much bonus money the code credits, in `currency`. | [optional] [example: `10`] |
| **currency** | **String** | The three-letter ISO 4217 code of `amount`, in upper case. | [optional] [example: `USD`] [nullable] |
| **expiresAt** | [**ApiDateTime**](api-date-time.md) | The moment the bonus expires; whatever is left of it can no longer be spent after that. It carries its own offset. Null for a bonus that never expires. | [optional] |
