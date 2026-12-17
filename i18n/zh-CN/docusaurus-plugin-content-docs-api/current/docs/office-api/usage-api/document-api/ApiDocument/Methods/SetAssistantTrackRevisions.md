# SetAssistantTrackRevisions

启用或禁用文档中的 AI 辅助修订跟踪。仅开启当前用户的修订跟踪：文档设置不会更改。调用可以嵌套：当每个 isTrack 设置为 true 的调用都有一个 isTrack 设置为 false 的调用与之匹配时，将恢复之前的状态。启用期间，[ApiDocument#SetTrackRevisions](../../ApiDocument/Methods/SetTrackRevisions.md) 不执行任何操作并返回 false。

## 语法

```javascript
expression.SetAssistantTrackRevisions(isTrack, assistantName);
```

`expression` - 表示 [ApiDocument](../ApiDocument.md) 类的变量。

## 参数

| **名称** | **必需/可选** | **数据类型** | **默认值** | **描述** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| isTrack | 必需 | boolean |  | 指定修订跟踪模式是否已设置。 |
| assistantName | 必需 | string |  | 用作修订作者的 AI 助手名称。当 isTrack 为 true 时必须指定；如果它不是非空字符串，则使用 "Anonymous"。当 isTrack 为 false 时不使用。嵌套调用会忽略此参数。 |

## 返回值

boolean

## 示例

在文档中启用带有作者名称的 AI 辅助修订跟踪。

```javascript editor-docx
// How do I track changes made by an AI assistant in a document?

// Assign a named author to AI-generated edits so reviewers can identify them separately.

const doc = Api.GetDocument();

const paragraph = doc.GetElement(0);
paragraph.AddText('Original document text.');

doc.SetAssistantTrackRevisions(true, 'AI Assistant');

const assistantParagraph = Api.CreateParagraph();
assistantParagraph.AddText('Text added by AI assistant.');
doc.Push(assistantParagraph);

doc.SetAssistantTrackRevisions(false);

const resultParagraph = Api.CreateParagraph();
resultParagraph.AddText('AI-assisted tracking has been enabled and then disabled.');
doc.Push(resultParagraph);
```
