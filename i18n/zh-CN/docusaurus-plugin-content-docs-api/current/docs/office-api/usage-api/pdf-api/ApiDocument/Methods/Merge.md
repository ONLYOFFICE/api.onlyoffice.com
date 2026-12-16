# Merge

将 PDF 文件和图像合并到当前文档的指定位置。图像将成为与其尺寸相同的页面：尺寸取自已加载的图像，或在图像加载后更新。

## 语法

```javascript
expression.Merge(position, deleteCount, files);
```

`expression` - 表示 [ApiDocument](../ApiDocument.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| position | 可选 | number |  | 要合并文件的页面索引（如果省略则粘贴到末尾） |
| deleteCount | 可选 | number | 0 | 从该位置开始要替换的现有页数，以剩余页数为限 |
| files | 可选 | ([PdfFile](../../PdfFile/PdfFile.md) \| [Base64](../../Enumeration/Base64.md) \| string)[] |  | PDF 文件（PdfFile 或 Base64）和图像（网络 URL、以 "data:image/" 开头的 Base64 编码图像或本地路径（原生/桌面）） |

## 返回值

boolean
