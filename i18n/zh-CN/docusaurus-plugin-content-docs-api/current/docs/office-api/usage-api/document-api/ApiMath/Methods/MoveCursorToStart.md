# MoveCursorToStart

将光标移动到当前数学公式的开头。

## 语法

```javascript
expression.MoveCursorToStart();
```

`expression` - 表示 [ApiMath](../ApiMath.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中数学公式的开头。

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
