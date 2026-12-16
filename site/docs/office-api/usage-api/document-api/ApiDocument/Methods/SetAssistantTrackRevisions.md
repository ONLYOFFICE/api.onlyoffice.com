# SetAssistantTrackRevisions

Enables or disables AI-assisted change tracking in the document. Only the change tracking of the current user is turned on: the document setting is not changed. Calls can be nested: the previous state is restored when every call with isTrack set to true is matched by a call with isTrack set to false. While it is enabled, [ApiDocument#SetTrackRevisions](../../ApiDocument/Methods/SetTrackRevisions.md) does nothing and returns false.

## Syntax

```javascript
expression.SetAssistantTrackRevisions(isTrack, assistantName);
```

`expression` - A variable that represents an [ApiDocument](../ApiDocument.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| isTrack | Required | boolean |  | Specifies whether the change tracking mode is set or not. |
| assistantName | Required | string |  | The AI assistant name used as the author of the tracked changes. Required when isTrack is true; if it is not a non-empty string, "Anonymous" is used. Not used when isTrack is false. Ignored by nested calls. |

## Returns

boolean

## Example

Enable AI-assisted revision tracking with an author name in a document.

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
