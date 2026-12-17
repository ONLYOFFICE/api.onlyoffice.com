# BulletType

A numbering type which will be added to the paragraph.

## Type

Enumeration

## Values

- "None"
- "ArabicPeriod"
- "ArabicParenR"
- "RomanUcPeriod"
- "RomanLcPeriod"
- "AlphaLcParenR"
- "AlphaLcPeriod"
- "AlphaUcParenR"
- "AlphaUcPeriod"

## Example

Create a numbering.

```javascript editor-pdf
// The paragraph will be starting with the Arabic numeral which has parenthesis.

// Create a numbered paragraph in Arabic numeral format.

let bullet = Api.CreateNumbering("ArabicParenR");
```
