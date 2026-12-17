# watermark_on_draw

An object containing the watermark properties.

## Type

Object

## Properties

| Name | Type | Description |
| ---- | ---- | ----------- |
| align | number | The vertical text align in the watermark shape: **0** - bottom, **1** - center, **4** - top. The default value is **1**. |
| draw-on | string \| string[] | Where the watermark is drawn: **screen** - in the editor, **print** - when the document is printed, **download** - in the downloaded file. A single string is the same as an array of one value. The empty array [] means that the watermark is not drawn. The default value is **["screen", "print", "download"]**. |
| fill | number[] \| string | The watermark fill color in the RGB format, or the URL to image (base64 support: data:image/png;...). The empty array [] means that the watermark has no fill. |
| height | number | The watermark height measured in millimeters. |
| margins | number[] | The text margins measured in millimeters in the watermark shape, in the order: left, top, right, bottom. Applies only when all four values are specified. |
| paragraphs | object[] | The array with paragraphs from the current watermark with their properties. |
| paragraphs.align | number | The horizontal text align in the current paragraph: **0** - right, **1** - left, **2** - center, **3** - justify. |
| paragraphs.fill | number[] | The paragraph highlight in the RGB format. The empty array [] means that the paragraph is not highlighted. |
| paragraphs.linespacing | number | The line spacing multiplier in the current paragraph: **1** - single, **1.5** - one and a half, **2** - double. |
| paragraphs.runs | object[] | The array with runs from the current paragraph with their properties. Must be specified for every paragraph. |
| paragraphs.runs.bold | boolean | Defines if the current text is displayed bold or not. |
| paragraphs.runs.fill | number[] | The text color in the RGB format. |
| paragraphs.runs.font-family | string | The text font family. The default value is **Arial**. |
| paragraphs.runs.font-size | number | The text font size measured in points (pt). The default value is **50**. |
| paragraphs.runs.italic | boolean | Defines if the current text is displayed italic or not. |
| paragraphs.runs.strikeout | boolean | Defines if the current text is displayed struck through or not. |
| paragraphs.runs.text | string | The run text. |
| paragraphs.runs.underline | boolean | Defines if the current text is displayed underlined or not. |
| rotate | number | The watermark rotation angle measured in degrees. |
| stroke | number[] | The watermark stroke color in the RGB format. The empty array [] means that the watermark has no stroke. If only **stroke-width** is specified, the stroke is black. |
| stroke-width | number | The watermark stroke width measured in millimeters. If only **stroke** is specified, the width is **0.35** mm (1 pt). |
| transparent | number | The watermark opacity, from **0** (invisible) to **1** (opaque). The default value is **0.3**. |
| type | [ShapeType](../Enumeration/ShapeType.md) | The type which specifies the preset shape geometry for the current watermark. The default value is **rect**. |
| width | number | The watermark width measured in millimeters. |

## Example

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
