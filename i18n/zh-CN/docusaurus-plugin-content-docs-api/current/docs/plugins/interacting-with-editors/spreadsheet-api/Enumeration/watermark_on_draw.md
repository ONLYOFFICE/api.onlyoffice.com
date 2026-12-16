# watermark_on_draw

包含水印属性的对象。

## 类型

Object

## 属性

| 名称 | 类型 | 描述 |
| ---- | ---- | ----------- |
| align | number | 水印形状中的垂直文本对齐方式：**0** - 底部，**1** - 居中，**4** - 顶部。默认值为 **1**。 |
| draw-on | string \| string[] | 水印的绘制位置：**screen** - 在编辑器中，**print** - 打印文档时，**download** - 在下载的文件中。单个字符串等同于包含一个值的数组。空数组 [] 表示不绘制水印。默认值为 **["screen", "print", "download"]**。 |
| fill | number[] \| string | RGB 格式的水印填充颜色，或图像的 URL（支持 base64：data:image/png;...）。空数组 [] 表示水印没有填充。 |
| height | number | 水印的高度，以毫米为单位。 |
| margins | number[] | 水印形状中的文本边距，以毫米为单位，顺序为：左、上、右、下。仅在指定全部四个值时生效。 |
| paragraphs | object[] | 包含当前水印中段落及其属性的数组。 |
| paragraphs.align | number | 当前段落中的水平文本对齐方式：**0** - 右对齐，**1** - 左对齐，**2** - 居中，**3** - 两端对齐。 |
| paragraphs.fill | number[] | RGB 格式的段落高亮。空数组 [] 表示段落没有高亮。 |
| paragraphs.linespacing | number | 当前段落的行距倍数：**1** - 单倍，**1.5** - 1.5 倍，**2** - 双倍。 |
| paragraphs.runs | object[] | 包含当前段落中文本块及其属性的数组。必须为每个段落指定。 |
| paragraphs.runs.bold | boolean | 定义当前文本是否显示为粗体。 |
| paragraphs.runs.fill | number[] | RGB 格式的文本颜色。 |
| paragraphs.runs.font-family | string | 文本字体系列。默认值为 **Arial**。 |
| paragraphs.runs.font-size | number | 文本字体大小，以磅（pt）为单位。默认值为 **50**。 |
| paragraphs.runs.italic | boolean | 定义当前文本是否显示为斜体。 |
| paragraphs.runs.strikeout | boolean | 定义当前文本是否显示为删除线。 |
| paragraphs.runs.text | string | 文本块内容。 |
| paragraphs.runs.underline | boolean | 定义当前文本是否显示为下划线。 |
| rotate | number | 水印的旋转角度，以度为单位。 |
| stroke | number[] | RGB 格式的水印描边颜色。空数组 [] 表示水印没有描边。如果仅指定了 **stroke-width**，则描边为黑色。 |
| stroke-width | number | 水印描边宽度，以毫米为单位。如果仅指定了 **stroke**，则宽度为 **0.35** 毫米（1 磅）。 |
| transparent | number | 水印不透明度，从 **0**（不可见）到 **1**（不透明）。默认值为 **0.3**。 |
| type | [ShapeType](../Enumeration/ShapeType.md) | 指定当前水印预设形状几何图形的类型。默认值为 **rect**。 |
| width | number | 水印的宽度，以毫米为单位。 |

## 示例

```javascript
var initSettings = {
    "copyoutenabled" : false,
    "hideContentControlTrack" : false,
    "watermark_on_draw" : JSON.stringify({
        "transparent" : 0.3,
        "type" : "rect",
        "width" : 100,
        "height" : 100,
        "rotate" : -45,
        "margins" : [ 10, 10, 10, 10 ],
        "fill" : [255, 0, 0],
        "stroke-width" : 1,
        "stroke" : [0, 0, 255],
        "align" : 1,

        "paragraphs" : [ {
            "align" : 2,
            "fill" : [255, 0, 0],
            "linespacing" : 1,

            "runs" : [
                        {
                            "text" : "Do not steal, %user_name%!",
                            "fill" : [0, 0, 0],
                            "font-family" : "Arial",
                            "font-size" : 40,
                            "bold" : true,
                            "italic" : false,
                            "strikeout" : false,
                            "underline" : false
                        },
                        {
                            "text" : "<%br%>"
                        }
                    ]
            }
        ]
    }),
    "disableAutostartMacros" : true,
    "fillForms" : JSON.stringify({
        "tags" : {
            "111" : {
                "text" : "Text in form with tag 111",
                "checkBox" : "true",
                "picture" : "https://static.onlyoffice.com/assets/docs/samples/img/onlyoffice_logo.png",
                "comboBox" : "item1"
            },
            "222" : {
                "text" : "Text in form with tag 222",
                "checkBox" : "false",
                "comboBox" : "item2"
            },
            "333" : {
                "text" : "ONLYOFFICE"
            }
        }
    })
};
window.Asc.plugin.executeMethod("SetProperties", [initSettings]);
```
