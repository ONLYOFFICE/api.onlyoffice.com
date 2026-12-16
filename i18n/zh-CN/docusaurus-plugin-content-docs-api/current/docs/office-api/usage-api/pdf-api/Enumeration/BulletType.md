# BulletType

将添加到段落的编号类型。

## 类型

枚举

## 值

- "None"
- "ArabicPeriod"
- "ArabicParenR"
- "RomanUcPeriod"
- "RomanLcPeriod"
- "AlphaLcParenR"
- "AlphaLcPeriod"
- "AlphaUcParenR"
- "AlphaUcPeriod"

## 示例

创建编号。

```javascript editor-pdf
// The paragraph will be starting with the Arabic numeral which has parenthesis.

// Create a numbered paragraph in Arabic numeral format.

let bullet = Api.CreateNumbering("ArabicParenR");
```
