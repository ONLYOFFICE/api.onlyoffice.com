# version

Requests the current version number of ONLYOFFICE Docs.

## Request example

```json
{
  "c": "version"
}
```

## Request parameters

| Parameter | Type   | Presence | Description               |
| --------- | ------ | -------- | ------------------------- |
| c         | string | required | The command type. |

## Response example

```json
{
  "error": 0,
  "version": "4.3.1.4"
}
```

## Response parameters

| Parameter | Type    | Presence | Description                          |
| --------- | ------- | -------- | ------------------------------------ |
| aiToolsVersion | string | required | The version of the installed AI Tools, or **null** if AI Tools is not installed or turned off. This parameter is available starting from version 10.0.5. |
| error     | integer | required | An error code.               |
| version   | string  | required | The document server version. |
