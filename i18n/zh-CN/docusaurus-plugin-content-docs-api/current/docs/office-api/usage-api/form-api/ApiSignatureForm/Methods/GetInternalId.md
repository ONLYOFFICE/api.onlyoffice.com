# GetInternalId

返回当前表单的内部 ID。内部 ID 仅在当前编辑会话中有效：在文档打开期间保持不变，但不会保存到文件中，重新打开文档后可能会不同。要获取保存到文件中的 ID，请使用 [ApiFormBase#GetId](../../ApiFormBase/Methods/GetId.md) 方法。

继承自 [ApiFormBase.GetInternalId](../../ApiFormBase/Methods/GetInternalId.md)。

## 语法

```javascript
expression.GetInternalId();
```

`expression` - 表示 [ApiSignatureForm](../ApiSignatureForm.md) 类的变量。

## 参数

此方法没有任何参数。

## 返回值

string

## 示例

读取文档中签名表单的内部标识符。

```javascript editor-forms
// How do I find the unique internal identifier of a signature form in a document?

// Capture the system-assigned identifier of a signature form in a document.

let doc = Api.GetDocument();
let signatureForm = Api.CreateSignatureForm({"key": "Signature", "tip": "Please sign here", "placeholder": "Signature"});
let paragraph = doc.GetElement(0);
paragraph.AddElement(signatureForm);
let internalId = signatureForm.GetInternalId();
paragraph = Api.CreateParagraph();
paragraph.AddText("Internal id: " + internalId);
doc.Push(paragraph);
```
