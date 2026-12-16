# Push

向当前段落添加元素。

## 语法

```javascript
expression.Push(oElement);
```

`expression` - 表示 [ApiParagraph](../ApiParagraph.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| oElement | 必需 | [ParagraphContent](../../Enumeration/ParagraphContent.md) \| string |  | 将添加到当前位置的文档元素。字符串将作为新的文本块添加，并使用最后一个包含文本的文本块的文本属性。 |

## 返回值

boolean
