# editorType

插件可用的编辑器：

- **word** - 文本文档编辑器，
- **cell** - 电子表格编辑器，
- **slide** - 演示文稿编辑器，
- **pdf** - PDF 编辑器。

## 类型

枚举

## 值

- "word"
- "cell"
- "slide"
- "pdf"

## 示例

```javascript
var config = {
    "variations": [
        {
            "EditorsSupport": ["word", "cell", "slide"]
        }
    ]
};
```
