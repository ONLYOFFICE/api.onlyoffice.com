# MoveCursorToStart

Moves the cursor to the start of the current math equation.

## Syntax

```javascript
expression.MoveCursorToStart();
```

`expression` - A variable that represents an [ApiMath](../ApiMath.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the start of a math equation in a document.

```javascript editor-docx
// The cursor is placed inside the equation, before its first character.

// Add a term at the beginning of the equation.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("Equation: ");
let math = Api.CreateMath("b + c");
paragraph.AddElement(math);
math.MoveCursorToStart();
doc.EnterText("a + ");
```
