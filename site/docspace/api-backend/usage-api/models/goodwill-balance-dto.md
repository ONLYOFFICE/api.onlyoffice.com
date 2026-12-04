# GoodwillBalanceDto
The bonus balance of the portal - the bonus money credited to it, which the accounting service holds on a goodwill account of its own rather than on the wallet - with the bonus credits not spent in full. The amount of a sub-account may still include a credit that has ended, until the accounting service writes it off.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **accountNumber** | **Integer** (int32) | The account number. | [optional] |
| **subAccountNumber** | **Integer** (int32) | The sub-account number. | [optional] |
| **accountName** | **String** | The account name. | [optional] |
| **accountCurrency** | **String** | The account currency. | [optional] |
| **subAccounts** | [**List**](sub-account-dto.md) | A list of sub-accounts. | [optional] |
| **lastCredit** | [**TransactionInfoDto**](transaction-info-dto.md) | The most recent credit transaction applied to the account. | [optional] |
| **lots** | [**List**](goodwill-lot-dto.md) | The bonus credits not spent in full, in the order they are spent. A credit may stay here after its `expiresAt` until the accounting service writes it off, and is no longer spent then. An empty list means no bonus is left; null means the accounting service sent no list of credits, and only the sub-account amounts are known. | [optional] [nullable] |
