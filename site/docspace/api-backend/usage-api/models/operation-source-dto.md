# OperationSourceDto
The part of an amount - of one wallet movement, or of a service's usage total - that fell on one sub-account of the portal: the money paid into the wallet, or the bonuses.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **subAccount** | **Integer** (int32) | The sub-account the part fell on, by its number in the accounting service. To tell bonuses from the money paid into the wallet, read `isBonus` rather than comparing this number. | [optional] [example: `53`] |
| **isBonus** | **Boolean** | Whether the part fell on the bonuses credited to the portal; `false` means it fell on the money paid into the wallet. | [optional] [example: `true`] |
| **amount** | **Double** (double) | The part of the amount on that sub-account, in the `currency` of the movement or of the usage total it belongs to. Always zero or more. On a movement, its `credit` and `debit` tell whether the money came in or went out. A usage total is always money spent. | [optional] [example: `4.5`] |
