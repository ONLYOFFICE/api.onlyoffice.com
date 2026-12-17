# BreakLink

断开与指定工作簿的链接：引用该工作簿的公式（包括通过定义名称引用的公式）将替换为其当前值，引用该工作簿的定义名称将变为 #REF!，并从工作簿中移除该链接。

## 语法

```javascript
expression.BreakLink(name);
```

`expression` - 表示 [ApiWorkbook](../ApiWorkbook.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | 必需 | string |  | 由 [ApiWorkbook#GetLinkSources](../../ApiWorkbook/Methods/GetLinkSources.md) 方法返回的链接工作簿路径，或其文件名。 |

## 返回值

boolean

## 示例

断开与其他工作簿的链接，并将使用这些链接的公式替换为其值。

```javascript editor-xlsx
// How do I remove external workbook links before sending a spreadsheet?

// Break every link and report the ones a defined name still uses.

let workbook = Api.GetActiveWorkbook();
let worksheet = Api.GetActiveSheet();
let sources = workbook.GetLinkSources();
let kept = [];
for (let i = 0; i < sources.length; i++) {
    if (!workbook.BreakLink(sources[i])) {
        kept.push(sources[i]);
    }
}
worksheet.GetRange("A1").SetValue("Links broken: " + (sources.length - kept.length));
worksheet.GetRange("A2").SetValue("Links kept: " + kept.join(", "));
```
