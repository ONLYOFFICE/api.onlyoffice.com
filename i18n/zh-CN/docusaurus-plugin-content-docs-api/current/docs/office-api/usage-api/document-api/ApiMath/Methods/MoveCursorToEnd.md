# MoveCursorToEnd

将光标移动到当前数学公式的末尾。

## 语法

```javascript
expression.MoveCursorToEnd();
```

`expression` - 表示 [ApiMath](../ApiMath.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

boolean

## 示例

将光标移动到文档中数学公式的末尾。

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
