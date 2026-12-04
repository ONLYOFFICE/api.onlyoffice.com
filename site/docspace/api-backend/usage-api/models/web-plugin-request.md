# WebPluginRequest
The state kept for an installed web plugin: whether it runs, and its own settings blob.

| Name | Type | Description | Notes |
|------------ | ------------- | ------------- | -------------|
| **enabled** | **Boolean** | Whether the plugin runs: for the whole portal, or for its owner alone when it is a personal plugin. | [optional] [example: `true`] |
| **settings** | **String** | The configuration the plugin reads at run time, as a JSON document serialised into a string. Its shape is defined by the plugin and not by the portal. It replaces whatever was stored rather than merging into it, so send `{}` when there is nothing to keep. | [required] [example: `{"theme":"dark","autoSave":true}`] [minLength: 0] [maxLength: 4096] [nullable] |
