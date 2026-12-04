# AiConfigDto
The AI settings the editor opens with. They follow the portal-wide AI access setting for signed-in users; an anonymous visitor who opened the document through an external link, and anyone who opens an encrypted file of a private room, always gets AI disabled.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **disabled** | **Boolean** | Whether the editor hides its AI tools. It is set when AI is turned off for the portal, and always for an anonymous visitor of an external link and for an encrypted file. | [optional] [example: `true`] |
