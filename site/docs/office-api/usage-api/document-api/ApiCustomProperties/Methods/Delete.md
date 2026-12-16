# Delete

Deletes a custom property by its name.

## Syntax

```javascript
expression.Delete(name);
```

`expression` - A variable that represents an [ApiCustomProperties](../ApiCustomProperties.md) class.

## Parameters

| **Name** | **Required/Optional** | **Data type** | **Default** | **Description** |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| name | Required | string |  | The custom property name. |

## Returns

boolean

## Example

Delete a custom property by its name from a document.

```javascript editor-docx
// The other custom properties stay unchanged, and false is returned when no property has the given name.

// Add two custom properties, delete one of them and write the results into the document.

const doc = Api.GetDocument();
const customProps = doc.GetCustomProperties();
customProps.Add("Client", "ONLYOFFICE");
customProps.Add("Status", "Draft");

const isStatusDeleted = customProps.Delete("Status");
const isReviewerDeleted = customProps.Delete("Reviewer");

const paragraph = doc.GetElement(0);
paragraph.AddText("Status deleted: " + isStatusDeleted);
paragraph.AddText("\nReviewer deleted: " + isReviewerDeleted);
paragraph.AddText("\nStatus: " + customProps.Get("Status"));
paragraph.AddText("\nClient: " + customProps.Get("Client"));
```
