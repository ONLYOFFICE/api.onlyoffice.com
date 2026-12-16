# MoveCursorToEnd

Moves the cursor to the end of the current math equation.

## Syntax

```javascript
expression.MoveCursorToEnd();
```

`expression` - A variable that represents an [ApiMath](../ApiMath.md) class.

## Parameters

This method doesn't have any parameters.

## Returns

boolean

## Example

Move the cursor to the end of a math equation in a document.

```javascript editor-docx
// The cursor is placed inside the equation, after its last character.

// Add a term at the end of the equation.

let doc = Api.GetDocument();
let paragraph = doc.GetElement(0);
paragraph.AddText("Equation: ");
let math = Api.CreateMath("a + b");
paragraph.AddElement(math);
math.MoveCursorToEnd();
doc.EnterText(" = c");
```
