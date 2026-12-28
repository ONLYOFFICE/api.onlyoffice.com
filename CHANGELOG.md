# Change log

## 10.4.2

### New features

#### Common

* Added an Integration guides link to the footer, shown to visitors with a US time zone

### Improvements

#### Common

* Limited Google Analytics to the production build, so visits to the testing and development sites are no longer counted

## 10.4.1

### New features

#### Docs API

* Added the `pdfLayout` conversion parameter, conversion to and from `tsv` with its default delimiter, and `tsv` to the spreadsheet file types
* Added the `aiToolsVersion` parameter to the `version` command response
* Added the `newext` discovery attribute, the `X-WOPI-CorrelationId` and `X-WOPI-SessionId` request headers, and the port in IP filter rules to the WOPI pages
* Added the `wopi.diagramView` and `wopi.diagramEdit` settings to the WOPI configuration
* Added the `services.CoAuthoring.socketio.connection.transports` parameter to the server configuration
* Added the 9.3 section to the Docs API changelog, the `/hosting/convert-to` endpoint, `aiToolsVersion`, the watermark `draw-on` rule and the IP filter port to its 10.0.5 section, the `newext` attribute to its 9.4 section, and the `X-WOPI-CorrelationId` and `X-WOPI-SessionId` headers to its 9.1 section

### Improvements

#### Docs API

* Described the `/hosting/convert-to` WOPI conversion endpoint and the `wopi.convertTo.allowedAddresses` restriction, listed as a breaking change in the 10.0.5 changelog
* Explained when the `operation` token field is required, and that the `token` and `params` parts must come before the `file` part in the from-file requests
* Noted that the conversion watermark is inserted only when its `draw-on` field contains `download`, and that the from-file response is sent as an `application/octet-stream` attachment
* Updated the WOPI file type lists, which are empty by default starting from version 9.3 and taken from `onlyoffice-docs-formats.json`
* Noted that the Socket.IO connection parameters are passed directly to the Socket.IO server
* Formatted the WOPI endpoints, file names, paths and `X-WOPI-*` header names as inline code

#### Plugins and macros

* Documented the `EditorsSupport` window setting, which the window needs to open, the `close` method, and closing a window with its buttons: the × button only calls `window.Asc.plugin.button`, and without it closes the whole plugin

### Fixes

* Fixed the `formsubmit` WOPI action description: form filling requires write permission
* Removed the outdated 20-connection live viewer limit for the open source version
* Replaced the link to the deprecated `request` library in the server configuration default request section
* Fixed the `ShowWindow`, `ActivateWindow`, `CloseWindow`, `SendToWindow`, `ResizeWindow`, `MouseMoveWindow` and `MouseUpWindow` plugin examples and parameter descriptions to use the `PluginWindow` ID instead of a frame ID, and the `ResizeWindow` parameter types: `size`, `minSize` and `maxSize` are `[width, height]` arrays (`number[]`), not `number`
* Fixed the WOPI conversion API page: `/cool/convert-to` and `/lool/convert-to` are aliases of `/hosting/convert-to`, the curl examples attach the file, and `lang` is sent as a form field
* Fixed the × button of the Playground plugin windows, which did not close the window

## 10.4.0

### New features

#### Office API

* Added the 10.0.5 changelog with 237 new methods, classes and types, and the removal of `ApiShd` from Spreadsheet API
* Added form roles to PDF API: the `ApiFormRoles` class, `ApiDocument.GetFormRoles`, and `GetRole`/`SetRole` for every field type
* Added `MoveCursorToStart`/`MoveCursorToEnd` to the Document API content classes and `ApiDocument.MoveCursorToElement`
* Added the document and presentation visitor callbacks, `FitText` and `GetContentFit` for shapes, `ResetEmbeddedFonts` for PDF text, persistent form IDs (`GetId`/`SetId`), `ApiWorksheet.Copy`, `ApiChart.GetSeriesFormulas`, and comment lookup methods in Presentation and Spreadsheet API

#### Plugins and macros

* Added the 10.0.5 changelog
* Added the review outline: the `onReviewOutlineUpdate` event and the `MoveToReviewChange`, `AcceptReviewChange`, `RejectReviewChange` and `ResolveComments` methods
* Added `GetToolbarDisableReasons` and the `onChangeToolbarDisableReasons` event, with the list of reasons, and `GetSelectionInfo` for Spreadsheet API and Presentation API

#### Docs API

* Added the `imagepreview` WOPI action, which returns the first page of a document as a JPEG image for SharePoint search previews, and the 10.0.5 changelog
* Added the `editorConfig.customization.symbols` parameter, which adds symbols to the Symbol menu on the Insert tab
* Added the `sign` parameter to the Document Builder API, which signs the output PDF file with the server certificate, with an example and the `-7` error code
* Marked the parameters on the server configuration page that can be overridden per tenant or work only in the commercial editions, with a legend in Table markers
* Added the `wopi.convertTo` settings for the `/hosting/convert-to` conversion endpoint, the `FileConverter.converter.downloadGateway` setting and the `services.CoAuthoring.sql.mysqlExtraOptions.allowPublicKeyRetrieval` parameter to the server configuration
* Added the `pdf.version` parameter to the Conversion API, which sets the PDF/A version of the output file: PDF/A-1a or PDF/A-2a

### Improvements

#### Office API

* Updated the Document, Spreadsheet, Presentation, PDF and Form API references for 10.0.5
* Removed the Spreadsheet API `ApiShd`, `Api.CreateShd` and `ShdType` pages, which Spreadsheet API does not support, and redirected them

#### Plugins and macros

* Updated the plugin API references for 10.0.5: the `isSelect` parameter of `MoveToComment`, the `SearchAndReplace` return value and the `watermark_on_draw` defaults and `draw-on` field

#### Docs API

* Reworked the Working with review changes Automation API sample: it lists the review changes and comments in document order from the `onReviewOutlineUpdate` event, and accepts, rejects or resolves each item with the new methods
* Added `DownloadUrl` and `ClientUrl` to the default value of `wopi.fileInfoBlockList`. Removed the `services.CoAuthoring.secret.browser` and `services.CoAuthoring.token.browser` settings from the server configuration and the signature page: browser requests are signed with the `inbox` secret
* Listed the PDF/A versions that the `PDFVer` parameter of the WOPI conversion API supports, and added the missing `-F` to its curl sample

#### Localization

* Used ONLYOFFICE 文档, full-width brackets and `：` between values and descriptions in the zh-CN Office API and plugin references

### Fixes

* Fixed the floating Ask AI button showing above the search modal
* Fixed the links to versions in the zh-CN Docs API changelog: its headings had no `version-X.Y.Z` anchors

## 10.3.2

### Improvements

#### Docs API

* Updated the Nuxeo connector page for version 3.x of the package: which package version fits which Nuxeo version, the ONLYOFFICE Settings page, the current `nuxeo.conf` keys and format lists, OpenJDK 21 and Maven 3.8.6 for the build, editable PDF files, and the custom JWT header that version 3.0.0 needs
* Explained the optional internal address settings on the Nuxeo page, with their `nuxeo.conf` keys
* Described the Redmine connector's advanced server and security settings: the internal addresses, the 30-day demo server and the fields it locks, the JWT header and certificate verification
* Replaced ONLYOFFICE Cloud with Docs Connect on the Nuxeo and Odoo pages
* Separated the Odoo attachments module from the Documents module, which only Odoo Enterprise has, and removed DOCXF and OFORM from the Odoo viewing formats
* Updated the HumHub supported formats and added the 32-character minimum JWT secret length that HumHub 1.18.7 and 1.19 need
* Updated the WordPress page: the ONLYOFFICE Docs menu, who can open the Files page and edit files, and how a post shows a file
* Used the current action, app and page names on the Confluence, Liferay and SharePoint pages, and noted the Confluence Data Center 11.0.0 workarounds for the app search and the Upload app button

### Fixes

* Fixed Ask AI failing with a 422 error after the agent's search tool calls by moving search to the DocSearch Docusaurus adapter 5.3.0
* Fixed the path to the ONLYOFFICE settings page on the ownCloud page

## 10.3.1

### Improvements

#### Docs API

* Updated the Embedding FAQ: the embedded type is view-only and ignores `editorConfig.mode`, and a new example embeds an editor for editing with the desktop type

#### Common

* Sped up the S3 sync in the publish workflow with s5cmd

#### Document Builder

* Changed the Python library install to use a virtual environment with pip, which current Ubuntu, Debian and Homebrew Python accept, and removed the 3.12 upper limit: the page now asks for Python 3.10 or later. On Debian and Ubuntu, the page now says to install `python3-venv` first, and on Windows, to run the commands in Command Prompt
* Wrote the JDK and GCC minimums as "X or later" instead of "≥ X" and listed the Linux GCC versions by architecture

#### ONLYOFFICE Apps

* Updated the UI Kit Agent skills page: the skill is now `apps-ui-kit` in the `onlyoffice-devtools` plugin, installed from the `ONLYOFFICE/agent-plugins` marketplace, with install steps for Codex and GitHub Copilot CLI
* Moved the `llms.txt` links on the UI Kit API page from api.teamlab.info to api.onlyoffice.com, and changed how to get a page as Markdown: add `.md` to its URL
* Updated the UI Kit screenshots, and pointed the templates link in the QuickActions example at templates.onlyoffice.com

### Fixes

* Fixed `generate-schema` failing with a type check error by pinning ts-json-schema-generator 2.9.0

## 10.3.0

### New features

#### Docs API

* Added the `document.options.watermark` and `document.options.watermark_on_draw` parameters: the watermark object, the `%user_name%` placeholder, opacity, watermarks in PDF and image downloads, and why a watermark is not access control
* Added the Data retention page: what ONLYOFFICE Docs keeps while documents are edited, where and for how long, who can access the cache, and how to delete it
* Added the Server components section to How it works: the DocService, FileConverter and Metrics processes, the external services they use, and the Node.js runtime bundled into the executables
* Added an FAQ entry on what to do when ONLYOFFICE Docs cannot download files from a server with a self-signed certificate, in any integration
* Added the Working with watermark Automation API sample, which changes the on-screen watermark from an external panel
* Added the Opening the editor in a dialog sample: the editor in a dialog the user moves, resizes and closes with the editor's own button

#### Common

* Added an llms.txt link to the footer and named `/llms.txt` in the production robots.txt
* Added a megaphone icon to the announcement bar

### Improvements

#### Docs API

* Restructured the ownCloud and Nextcloud known issues: self-signed certificates and the background connection check now sit under Checking the connection, file conversion has its own section, and each remaining issue has a heading
* Covered the ONLYOFFICE Docs side of self-signed certificates (`rejectUnauthorized`) and files shared without download permission on the ownCloud and Nextcloud pages, and file locking on the Nextcloud page
* Used the connectors' current UI names on the ownCloud and Nextcloud pages
* Removed the duplicated `watermark.*` rows from the conversion request table, which already links to the watermark object

#### Localization

* Synced the zh-CN ownCloud, Nextcloud, FAQ, document config, conversion request and How it works pages with English, and gave the zh-CN ownCloud, Nextcloud and How it works headings English anchors
* Translated the Data retention page and the Working with watermark and Opening the editor in a dialog samples

### Fixes

* Fixed the "ownClowd" typo in the FAQ
* Fixed the old help center `.aspx` links in the Docs API pages, connector guides, ONLYOFFICE Apps API backend pages and the plugin on-premises installation page
* Fixed editor samples that never opened when they mounted while the Docs API script was still loading
* Fixed the zh-CN help center links on the self-hosted, connector, FAQ, font sample and events pages, which led to the English help center instead of `/zh/docs/` and `/zh/integration/`
* Fixed the broken link text on the zh-CN customizing FAQ
* Fixed the missing description and tags on zh-CN Docs API sample pages

## 10.2.0

### New features

#### Docs API

* Added the Create App integration example, which generates a Next.js integration for ONLYOFFICE Docs with `@onlyoffice/create-app`

#### Office API

* Added the Working with tables guide, which shows how to create tables, move through their rows and cells, read cell text and change the table structure
* Added the Converting table to text sample, which turns table rows into formatted text paragraphs
* Added the Copying cell style sample, which copies the formatting of one cell to other cells with `Copy` and `PasteSpecial`

#### Common

* Published `robots.txt` with separate rules for each site mode

### Improvements

#### Docs API

* Described the Share & collect button for PDF forms, the `filler` operation type in `onRequestUsers` and `setUsers`, and when `onStartFilling` receives the roles
* Explained that `onRequestStartFilling` receives the form roles in `data`, that the handler calls `startFilling` to lock editing, and that Share & collect needs it only when the page handles the click itself
* Linked the ONLYOFFICE support contact form as the default for `feedback.url`
* Updated the How it works, Usage API, Troubleshooting and Standard branding screenshots and UI names for 10.0
* Allowed string version numbers such as `"1.2"` in `refreshHistory`, `setHistoryData`, `onRequestHistoryData` and `onRequestRestore`, and made `currentVersion` optional in `refreshHistory`

#### AI

* Removed the custom AI tools guide, the AI tools quick start and the AI tool samples, as AI Tools no longer supports adding custom tools
* Removed the unlisted AI plugin sample page and redirected it to the AI Tools guide
* Rewrote the AI overview around setting up and using AI Tools
* Documented the current custom provider file format, based on the template from the editor
* Updated the AI Tools guides and screenshots for the new name and current editor UI
* Renamed the AI plugin to AI Tools on the macro pages, in the VBA conversion guide and in `customization.ai`, and unified the AI Chat and inline agent terms
* Noted that the old AI plugin is no longer supported and can be installed only in 9.4
* Linked the Plugins API instead of the AI Tools API on the AI playground page

#### ONLYOFFICE Apps

* Switched the Plugins SDK samples from the deprecated item `onClick` handler to `onItemClick`, which takes `string | number` ids
* Retook the plugin logo screenshots on the plugin structure page as a matching light and dark pair

#### Common

* Wrapped long paths and URLs in inline code across all API table cells
* Renamed the Support contact form footer link to Contact support and removed the Legacy version link
* Removed the unused OpenAPI theme, plugin and `openapi/` folder
* Pointed the onlyoffice.com links that now redirect straight at the pages they lead to
* Replaced fixed-width `<img>` tags with Markdown images, and cropped the plugin and macro diagram and gave it a descriptive alt text

#### Localization

* Translated the Create App integration example
* Synced the zh-CN AI and plugin pages with English and used the zh-CN UI strings on the AI and Docs API pages
* Linked zh-CN pages to the Chinese onlyoffice.com pages
* Translated "document key" as 标识符 rather than 密钥, plus the image alt texts and the Stop button in the AI guides
* Fixed the spacing, UI names and punctuation on the external data pages and in the plugin sample lines
* Pointed the zh-CN cloud installation signup link at the onlyoffice.com signup page, as on the English page

### Fixes

* Fixed the slug of the `ApiWorksheetFunction` INDEX method page
* Fixed the build failing on a clean install because `glob` was missing
* Fixed the translation of 提交 issue on the zh-CN plugin versioning page
* Fixed which `options.c` fields are optional and what they default to in `insertImage`, `setUsers` and `setRequestedDocument`
* Fixed `setUsers` to require a user ID for the `filler` operation
* Fixed the property anchors in the Plugins SDK samples and on the plugin structure page, which pointed at `#onClick?` and `#fileRowIcon?` instead of `#onClick` and `#fileRowIcon`
* Fixed the Paragraphs to table macro, which passed the column and row counts to `CreateTable` in the wrong order and copied list numbering into the cells
* Fixed the Sort tables macro to compare cell text without the trailing cell and row separators or list numbering
* Fixed the Remove empty tables macro deleting tables whose cells hold only images or other drawings
* Fixed the Office API document and PDF editor samples that passed RGB values straight to `SetColor`, `SetBackgroundColor` and `SetBorderColor` instead of an `ApiColor` from `Api.RGB`
* Fixed the playground plugin not being available in the PDF editor

## 10.1.0

### New features

#### Docs API

* Added an FAQ entry on reading form field values from a document that is open in the editor

#### Samples

* Search now covers every Docs, DocSpace and AI sample, whatever category is selected
* Added a clear button to the samples search

#### ONLYOFFICE Apps

* Added the Chat, Personal, Public room and Forms mode pages to the Embed SDK
* Added the Customization (locale, theming, UI elements) and Events and callbacks sections to the Embed SDK
* Documented OAuth authentication in the Embed SDK, including token refresh, session guards and sign-out
* Documented custom actions and the expanded Manager mode methods in the Embed SDK
* Added the Embed SDK changelog page

### Improvements

#### Docs API

* Documented the `wopi.requireIpFilterRule` setting and the explicit IP filter rule that the WOPI host requires from 10.0
* Listed the WOPI request checks that always apply and explained how the Request Filtering Agent lists interact with the IP filter

#### ONLYOFFICE Apps

* Renamed DocSpace to ONLYOFFICE Apps in site labels, page copy, samples, SDK pages and code comments
* Updated the API backend get-started screenshots and texts for v4.0.0, including the API keys, OAuth 2.0 and Developer Tools menu paths
* Clarified which OAuth app settings can be changed after creation
* Synced the MCP server docs with the `docspace-mcp` repository, refreshed the quickstart screenshots and described the tool confirmation dialog
* Polished the MCP server getting started, tutorials and troubleshooting pages
* Moved Troubleshooting & FAQ into More information in the Embed SDK
* Linked the Desktop Editors MCP setup steps from the MCP server clients page instead of duplicating them
* Showed the build script in its `package.json` context in the Plugins SDK migration guide
* Used plugin package names as shown in the plugins list on the Plugins SDK sample pages

#### AI

* Renamed the AI tab to AI Tools across the AI guides
* Clarified the setup steps on the server-wide AI providers page

#### Desktop

* Updated screenshots and UI steps for 10.0
* Renamed the MCP chat to AI Chat, clarified the MCP version history and noted which setup steps predate 10.0
* Dropped DocSpace from the placeholder URL in the MCP server samples

#### Localization

* Replaced 协作空间 with ONLYOFFICE Apps and spaced product names, Latin text and numbers from adjacent Chinese text
* Switched zh-CN pages to full-width quotes, brackets and `——` dashes, `：` between terms and descriptions, and `、` between list items
* Translated remaining English UI labels, menu names and image alt text in plugin samples, MCP and AI guides, and the WOPI overview

### Fixes

* Fixed the WOPI IP filter example address not matching the step that describes it
* Fixed inaccuracies in the Embed SDK authentication, events, customization and forms pages
* Fixed broken API doc links and switched to case-sensitive `APITable` anchors in the Embed SDK
* Fixed installation anchors in the MCP server use cases and removed leftover generator markers
* Fixed spacing around bold text next to Chinese characters in zh-CN pages

## 10.0.0

### New features

#### Docs API

* Added the Comparing documents sample
* Added the File upload request page for `/converter/from-file` and documented `/docbuilder/from-file`
* Documented the `customization.ai` parameter
* Added the Configuring AI providers for all users guide for the Admin Panel
* Documented the `interactivepreview` WOPI discovery action
* Documented the `requestRoles` method, the `disconnect` parameter of `startFilling` and the `sendEvent` method of the Connector class
* Added the `ofd` format and `xls` as a spreadsheet conversion target
* Added the 10.0 changelog covering server, Admin Panel and API changes

#### Office API

* Added the 10.0 changelog with breaking changes, changed methods, and new methods and classes

#### Plugins and macros

* Documented the `Editor` object for calling editor methods and `Editor.RunMacro` as the replacement for `callCommand`
* Added the 10.0 changelog

#### Desktop

* Documented the `--prefer-alternate-url` flag and added the 10.0 changelog

#### Document Builder

* Documented opening PDF files in `OpenFile` and creating PDF forms with the `form` file type in `CreateFile`, and added the 10.0 changelog

#### DocSpace

* Added the UI Kit section to the DocSpace menu and landing page

### Improvements

#### Docs API

* Documented the `operation` field in incoming and outgoing request tokens and `purposeCheck` for incoming ones
* Documented the `convertServiceEnable` and `docbuilderEnable` settings and the WOPI IP filter requirement
* Documented the `purposeCheck` and `wopi.requireIpFilterRule` settings and the new default `User-Agent` of outgoing requests in the 10.0 changelog
* Removed the deprecated `reviewDisplay`, `showReviewChanges` and `trackChanges` customization parameters
* Rewrote the integration examples overview and the Node.js, Go, Java, Java Spring, .NET, PHP, PHP Laravel, Python and Ruby examples
* Formatted parameters, status values and identifiers as inline code in the FAQ and the changelog
* Added ellipsis comments to partial config examples in the FAQ

#### Office API

* Updated the Document, Spreadsheet, Presentation, PDF and Form API references for 10.0
* Linked the PDF API overview classes

#### Plugins and macros

* Updated the plugin API references for 10.0
* Described the `executeMethod` signature and callback in How to call methods

#### AI

* Reordered the AI guides sidebar so the setup pages come first

#### DocSpace

* Built the API backend reference from DocSpace-server instead of the OpenAPI spec
* Updated the API backend, JavaScript SDK, Plugins SDK and UI Kit references

#### Common

* Gave each deployment target its own site URL

#### Playground

* Updated the plugin template to use the built-in `Editor` object

#### Localization

* Synced the zh-CN pages with all of the above changes
* Kept the per-editor API names (Document API, Form API and others) in English on zh-CN pages
* Translated the missing customizing FAQ sections and the 9.3 section of the plugins changelog

### Fixes

* Fixed `serverVersion` in `refreshHistory` and the callback handler sample to be a version string rather than a number
* Fixed the `ipfilter` example to nest under `services.CoAuthoring`
* Fixed Office API changelog links to renamed and removed methods
* Fixed the form widgets listed in the PDF API overview
* Fixed DocSpace API backend links to point at the generated pages
* Fixed the AI service reference to point at `aichat`
* Fixed the UI Kit sidebar to open on its first generated page
* Fixed the form builder sample in the Playground to create and save a PDF form
* Fixed the PDF builder sample in the Playground to open a PDF file
* Fixed the upload/download direction, the "Access denied" heading and the formatting on the troubleshooting page
* Fixed the `fillForms` typo in the sharing FAQ
* Fixed full-width punctuation and spacing on zh-CN pages and in the zh-CN announcement bar

## 9.3.1

### Improvements

#### Common

* Updated the announcement bar to announce ONLYOFFICE Docs 10.0
* Pointed the forum links in the footer, landing pages, and plugin, macro and AI get-started guides to community.onlyoffice.com

## 9.3.0

### New features

#### Common

* Added llms.txt generation: a root index with an Optional section, one file per section, and separate Office API and plugin API indexes for each editor

### Improvements

#### Docs API

* Reworked the React, Angular, and Vue guides around a signed configuration
* Documented `callCommand` and the document key in the frontend framework guides
* Highlighted the callback and key notes in the frontend framework guides
* Scaffolded the Vue demo with the `--ts` flag
* Showed the full nesting of the `angular.json` and `package.json` snippets in the Angular guide
* Wrapped the Angular method snippets in the `App` class and highlighted commented JSON as `json5`
* Moved the `otherWindow` definition out of the WOPI `targetOrigin` row and inlined the `CopyPasteRestrictions` values
* Replaced hard `<br/>` line breaks in the WOPI config table
* Clarified that `setRequestedDocument` can also be called directly once `onDocumentReady` has fired, not only from the `onRequestSelectDocument` handler

#### Office API

* Added Automation API and PDF API to the Get started overview
* Expanded the main `Api` class descriptions in the editor API references
* Added Syntax, Parameters and Returns sections to inherited method pages, and shortened method table descriptions to their first sentence

#### Plugins and macros

* Expanded the custom functions guide to cover the `this` context, async return values, sheet-qualified addresses and the required JSDoc comment, and changed the example to return a value
* Replaced the custom functions note with an intro paragraph and made the sample link text descriptive
* Documented the `*` icon fallback and dropped the duplicated selection steps from the scale row
* Linked each plugin API overview to its Office API counterpart and clarified the `SetProperties` watermark parameter
* Rewrote the plugins overview intro, troubleshooting and resources sections, and dropped the development time estimates
* Linked the overview's distribution line to the marketplace submission and private distribution pages
* Clarified the framework support row in the overview comparison table
* Moved colons outside bold labels on the overview, common errors, and plugins, macros and AI get started pages

#### Desktop

* Described `uiTheme` in `login` as the cloud tab color, accepting a string or an object
* Promoted the login and logout example headings to h3

#### Workspace

* Rewrote the Community Server and Hosted Solutions API references as Markdown pages

#### Common

* Site URLs no longer end with a trailing slash
* Page Markdown is now served from the build instead of GitHub
* Sharpened the Document Builder, Embed SDK and Plugins SDK descriptions
* Moved the colon outside bold property labels (`**type**:` instead of `**type:**`)

#### Localization

* Synced the zh-CN frontend framework guides with the English version
* Added dark mode icon variants to the zh-CN custom functions guide
* Removed the UTF-8 BOM from zh-CN pages
* Used full-width colons after bold labels in zh-CN pages
* Added `hml` to the zh-CN text document conversion table
* Dropped the duplicated `meta.title` description from the zh-CN `meta` row
* Translated the zh-CN Office API overview page
* Translated table headers and the Parameters/Example labels on the zh-CN methods, events and conversion API pages
* Translated English image alt text on the zh-CN customization, embedded, events, external data, plugin configuration and macros pages

### Fixes

* Fixed the description of what `this.args` holds in custom functions
* Fixed `APITable` row anchors to use the property name's exact casing
* Fixed broken cross-page links and pointed links at the new per-editor API index pages
* Fixed the Automation API sample cards linking to the wrong pages
* Fixed the font and text size units of chart, paragraph, range and PDF widget methods: they take half-points (`hps`), not points (`pt`)
* Fixed a stray asterisk before `otherWindow` in the WOPI postMessage `targetOrigin` description
* Fixed Python sample indentation in the DocSpace basic samples
* Fixed DocSpace samples that use `await` inside callbacks not marked `async`
* Fixed a Cyrillic "с" in the `const` keyword in the DocSpace move file sample
* Fixed the `isViewer` key casing in the plugin button examples
* Fixed trailing slashes in Playground and editor links
* Fixed the missing `:::note` admonition keyword on the zh-CN conversion tables page
* Fixed zh-CN keyword search, windows and panels code examples that were out of sync with the English pages
* Fixed stray spaces after full-width punctuation on zh-CN pages

## 9.2.0

### New features

#### Docs API

* Added Searching in PDF automation API sample
* Added Changing text in PDF automation API sample
* Added Redacting in PDF automation API sample
* Documented the `title` config parameter

#### Plugins and macros

* Added Wrap characters with dashes macro sample for the spreadsheet editor
* Added Adding custom providers guide to the AI section

#### DocSpace

* Added Styling plugin page to the Plugins SDK

### Improvements

#### Docs API

* Reworked React, Angular, and Vue component pages and reordered the frontend frameworks section
* Added Automation API section to the Angular component page
* Described configuration signing on frontend framework pages
* Documented connector lifecycle in the Automation API
* Clarified behavior of commands sent to a destroyed editor
* Synced the Nextcloud integration article with upstream README changes
* Documented Angular 22 support and replaced the removed `IConfig` type with `Config`
* Explained iframe rendering and styling in the DocEditor
* Updated the `uiTheme` parameter description with the `theme-system` and `theme-gray` themes, corrected the default light and dark theme IDs, and documented the theme priority order
* Added a preview image for the Changing text in PDF automation API sample

#### Office API

* Added Breaking changes section to the 9.4 changelog

#### Plugins and macros

* Replaced section index pages with overview pages in plugins, macros, and AI sections
* Marked the Check spelling AI sample as a draft
* Added a FAQ entry on empty model lists for custom providers

#### DocSpace

* Promoted Migration to a top-level heading in the plugin template page
* Switched Plugins SDK build instructions from yarn to npm
* Refreshed CLI, folder, and Adding plugin screenshots and added dark theme variants
* Removed outdated version notes from the Adding plugin page
* Structured the Plugins SDK sidebar into Get started, SDK usage, Samples, and More information
* Synced generated Plugins SDK docs and repointed links to the typedoc structure
* Added a dark theme variant for the plugin structure image on the Coding plugin page

#### Common

* Updated Docusaurus to 3.10.2 and upgraded search/UI dependencies
* Replaced deprecated `:::caution` admonitions with `:::warning`
* Moved site redirects to Terraform management and enabled production deploy
* Added docspace-plugin-sdk rebuild workflow and pinned Node 22 in SDK rebuilds
* Updated `@onlyoffice/doceditor-types` to 9.4.1
* Added a `/docs/document-builder/` redirect to the Get started overview
* Added section root redirects to the Get started pages

#### Localization

* Synced the zh-CN `uiTheme` description with the English version

### Fixes

#### Docs API

* Corrected onRequestHistory and onRequestHistoryData version history notes
* Fixed sidebar position of the Searching in PDF sample

#### Plugins and macros

* Improved the Ollama CORS configuration guide

#### DocSpace

* Fixed inaccuracies and grammar in the Plugins SDK usage docs
* Restored Plugins SDK content lost in the typedoc link repoint
* Restored Plugins SDK screenshots
* Fixed wording, heading levels, and a broken link on the MCP server installation page
* Removed tabs that broke navigation on the MCP server installation page

#### Playground

* Disconnected the connector before editor teardown

#### Common

* Fixed broken redirect targets and repointed legacy Office API, Document Builder, plugin, filters, and apisystem redirects
* Fixed the 9.1.0 changelog file name
* Fixed broken plugins Get started links in earlier changelog entries

#### Localization

* Fixed mistranslation of "editor" and a missing space on zh-CN frontend framework pages
* Added zh-CN translation for the Searching in PDF sample
* Fixed half-width punctuation, ASCII double hyphens, and product name spacing on zh-CN pages

## 9.1.0

### Improvements

#### DocSpace

* Unified plugin installation paths in ready-to-use samples

### Fixes

#### Common

* Updated download-docs URLs to new /download path
* Removed .aspx extensions and added ?from=api tracking to onlyoffice.com URLs
* Fixed text jump in ConfigEditor form inputs
* Added batch language support to Docusaurus code block highlighting

#### Docs API

* Fixed typos, grammar, and identifier formatting in the self-hosted installation page
* Fixed code block language identifier in iOS integration page

#### Plugins and macros

* Updated marketplace name, URLs, and CSS filename across plugin documentation
* Normalized front matter in AI sample pages
* Fixed invalid environment variables and CORS configuration in the Ollama guide
* Fixed skipped heading levels in for-web-editors debugging page
* Fixed code block language identifiers in Ollama and localization pages
* Fixed code block identifiers and headings in custom-providers page

#### Desktop

* Fixed plugin references and heading in the adding-plugins page
* Fixed code block language identifiers in command-line-flags page

#### DocSpace

* Fixed code errors, formatting, typos, and navigation paths across plugins-sdk samples
* Fixed code block language identifier in global-configuration page

#### Playground

* Fixed window.connector cleanup on PlaygroundPreview unmount

## 9.0.0

### New features

#### Desktop

* Added command-line flags page for Desktop editors

#### DocSpace

* Added Uploader embedding mode documentation for Embed SDK
* Added Authentication & Security page to Embed SDK

#### Homepage

* Added icons to navbar dropdowns and split Plugins/Macros/AI sections
* Added separators between Docs dropdown groups

#### Plugins and macros

* Added Asc.plugin reference page with consolidated API documentation
* Added step-by-step plugin tutorial pages
* Added quick-start pages for macros and AI sections

### Improvements

#### Desktop

* Restructured debugging documentation into per-platform pages

#### DocSpace

* Renamed JavaScript SDK to Embed SDK throughout documentation
* Updated Embed SDK version to 2.2.0 for DocSpace v3.7.0
* Restructured Get Started section with quickstart, overview, and authentication guides
* Improved embedding mode pages with use cases and reduced duplication
* Improved Basic Concepts and authentication overview pages

#### Office API

* Updated office-js-api reference documentation

#### Plugins and macros

* Restructured plugin documentation by dissolving legacy sections and promoting content to top level
* Consolidated API reference into the Asc.plugin page

### Fixes

#### Desktop

* Fixed broken links to the moved debugging page

#### DocSpace

* Fixed broken links and formatting issues in Embed SDK documentation

#### Plugins and macros

* Fixed broken links, anchor references, and code examples across plugin, macro, and AI docs
* Fixed broken links to consolidated debugging page in macros and plugin docs

#### Localization

* Fixed broken links in zh-CN translations for plugins, macros, and AI sections
* Fixed broken custom functions guide link in zh-CN weighted average sample

## 8.8.0

### New features

#### Common

* Added row permalink anchors to API tables

### Improvements

#### Docs API

* Consolidated server configuration documentation into a single page

#### DocSpace

* Updated MCP server documentation with improved formatting and restructured reference section

#### Homepage

* Redesigned homepage with system fonts, design tokens, and theme-aware icons

### Fixes

#### Common

* Fixed PageActions visibility on doc pages

#### Docs API

* Fixed broken references after server configuration page consolidation

#### DocSpace

* Fixed version in MCP server configuration documentation

#### Playground

* Fixed Monaco API library loading to use GitHub raw instead of document server

## 8.7.0

### New features

#### Docs API

* Added `editorConfig.plugins.disable` parameter documentation
* Added Croatian language to version 9.4 changelog
* Removed deprecated `editorConfig.customization.commentAuthorOnly` parameter
* Added `roles` parameter to `onStartFilling` event and `destroyEditor` memory leak fix for v9.4

#### Office API

* Updated office-js-api reference documentation for version 9.4
* Added version 9.4 changelog with MergeDocuments and Color methods

#### Plugins and macros

* Updated plugins API reference documentation for version 9.4 (text annotations, form methods, comment events)
* Added version 9.4 changelog
* Improved `callCommand` documentation and added `asc_plugin_commands_log` debugging guide
* Added warning against calling API methods in `onTranslate` handler

#### Document Builder

* Published document comparison documentation and fixed CompareDocuments signature
* Added ability to select a specific sample via link

#### Common

* Added Video component and migrated all raw video tags

### Improvements

#### Office API

* Updated office-js-api reference documentation
* Fixed `CreateTable` argument order to match new (rows, cols) signature in samples

#### Docs API

* Updated screenshots with dark theme support across editor, customization, events, permissions, co-editing, reviewing, and other pages
* Added onRequestStartFilling screenshot to events page

#### Plugins and macros

* Normalized formatting to use backtick references across plugin configuration and customization pages
* Moved default values to header format on plugin configuration page
* Replaced static images with webm videos in macro samples
* Replaced generic "here" links with descriptive anchor text

#### Playground

* Replaced custom URL utilities with native URLSearchParams
* Loaded Monaco type libraries from Document Server

#### Localization

* Added dark theme support for zh-CN documentation screenshots

### Fixes

#### Docs API

* Fixed `onMakeActionLink` action.type to use string literal union
* Restructured `event.data` parameter tables on events page

#### Plugins and macros

* Fixed `doc` variable usage in `callCommand` error handling example
* Aligned `callCommand` parameter table column widths

#### Playground

* Fixed developer plugin installation to only apply for plugin script type
* Fixed null URL parameters coalesced to undefined
* Disabled Run button until editor is ready
* Fixed word type library loading for form editor
* Removed `installDeveloperPlugin` shim for v9.3.1

#### Localization

* Fixed stray Latin letters in zh-CN changelog
* Added missing Video import and frontmatter to zh-CN plugin pages
* Fixed ASCII quotes and spacing in zh-CN pages

#### Common

* Fixed broken anchor link to command logging in changelog

## 8.6.0

### New features

#### Docs API

* Added custom theme customization guide

#### Desktop

* Added custom theme customization guide

### Improvements

#### Docs API

* Removed "Defines"/"Specifies" prefix from parameter descriptions across config, editor, customization, document, methods, callback, connector, command service, additional API, and WOPI pages
* Renamed "Parameters" headings to "Request/Response parameters" in command service and additional API pages
* Redesigned API vs WOPI comparison table to feature-per-row format
* Renamed DocEditor constructor parameter from `placeholder` to `id`
* Improved license command response parameter table
* Updated connector window class introduction and removed italic parameter names
* Added `@onlyoffice/doceditor-types` package tip to DocEditor page

#### Plugins and macros

* Removed "Defines" prefix from plugin customization parameter descriptions

#### Desktop

* Removed "Defines" prefix from desktop editors usage API parameter descriptions

#### Common

* Replaced local config.d.ts with `@onlyoffice/doceditor-types` npm package

### Fixes

#### Docs API

* Fixed WOPI config and conversion API page errors
* Corrected broken relative links in editor config docs

## 8.5.0

### New features

#### Docs API

* Added DocEditor class with typed method signatures to TypeScript definition file
* Added mobile.disableForceDesktop customization parameter
* Added editorConfig.wopi section documentation
* Added user.roles parameter for PDF form filling
* Added reviewPermissions customization parameter
* Added startFillingForm customization parameter
* Added onSaveDocument event documentation
* Added onRequestFillingStatus event documentation
* Added onStartFilling event documentation
* Added roles parameter to onRequestStartFilling event

#### Playground

* Added auto-generated JSON schema from TypeScript types for Config Editor
* Added tri-state toggle (unset/true/false) and dimmed labels for unset controls in Config Editor
* Added Config section grouping for root-level primitive fields
* Added event handler checkboxes to Config Editor

### Improvements

#### Docs API

* Rewrote config reference pages with standardized formatting, backtick identifiers, and improved examples across document, editor, customization, permissions, embedded, plugins, and events sections
* Improved usage API method documentation with parameter headers, examples, and error descriptions
* Removed deprecated parameters: changeHistory, rename, author, created, onReady, user.firstname, user.lastname, plugins.url
* Standardized array type notation to TypeName[] format across all config pages
* Added missing document, editorConfig, and events sections to config overview page
* Updated images for the events page
* Documented removal of deprecated params in changelog entries for v6.1 and v6.3
* Used literal union types for mode, macrosMode, pointerMode, reviewDisplay, unit, tabStyle, and tabBackground config parameters
* Added supported language codes to lang parameter and regional settings to region parameter
* Documented actionLink sub-properties and insert/layout toolbar sub-properties in white label config
* Improved onMakeActionLink event documentation and extracted onRequestInsertImage undeclared note into callout
* Used danger admonitions for deprecated mailmerge and spellcheck.change events
* Rewrote editor, embedded, plugins, and white label config parameter descriptions for clarity
* Added JSDoc descriptions to all types and interfaces in TypeScript definition file
* Removed dead permissions.reader, canCoAuthoring, and embedded onBack event properties from config type definitions

#### Playground

* Unified form/JSON dirty tracking with bidirectional sync on tab switch
* Improved config schema types with per-document-type FileType unions and PlatformType alias
* Cleaned up playground editor config defaults and reduced re-renders
* Moved Run and Copy buttons from floating overlay to config editor header tab bar
* Added Reset button to config editor header tab bar
* Added toggleable sections for optional object and array properties in Config Editor

#### Common

* Added boolean token color to code syntax highlighting

### Fixes

#### Docs API

* Added missing autostart, isLink, and hml properties to config documentation
* Removed hardcoded permission values from sharingSettings.permissions
* Fixed broken anchors, links, and incorrect examples across config reference pages
* Corrected isForm type, commentGroups.view example, and grammar inconsistencies
* Removed .ashx extension and trailing slash from example URLs
* Fixed MCP documentation formatting issues
* Added deprecated fileChoiceUrl, mergeFolderUrl, saveAsUrl, and sharingSettingsUrl parameters to editor config documentation
* Restructured event sections with consistent description flow, typed parameters, and improved cross-references
* Simplified config section descriptions and updated JSDoc comments
* Cleaned up code examples in customization docs
* Used backtick formatting for types in methods parameter tables
* Used info admonitions for licensing notes in methods page
* Synced config descriptions across TypeScript definitions, docs, and zh-CN translations
* Added interface-level JSDoc to RecentDocument and DocumentTemplate types

#### Playground

* Fixed JSON editor changes not syncing to config on Run
* Fixed editor re-initialization and script replacement prompts
* Fixed enum deduplication and fileType grouping by documentType
* Fixed button style scoping and ArrayControl schema resolution
* Fixed anonymous mode, dark mode compatibility, and PDF form document names
* Fixed config editor section content padding and removed short descriptions from object section headers
* Fixed form state sync when applying config from code tab
* Fixed event handler function signatures in Config Editor
* Replaced inline descriptions with tooltips in config editor section headers
* Fixed bold and code formatting in config editor tooltips
* Fixed tooltip display for array-type properties in Config Editor
* Added italic markdown support in Config Editor tooltips

#### Homepage

* Linked home page Try buttons directly to playgrounds

#### Plugins and macros

* Updated macro code samples and synced Chinese localization
* Fixed method links and table formatting in custom AI tool samples
* Removed trailing slash before anchor in Asc.scope object link

#### Localization

* Fixed zh-CN product name spacing and synced translations for config pages

## 8.4.1

### Fixes

#### Playground

* Fixed editor re-initialization when script value changes in playground
* Fixed prompt before replacing modified script on script type change

## 8.4.0

### New features

#### DocSpace

* Added MCP server documentation section with getting started guides, client connection instructions, tutorials, use cases, troubleshooting, distribution guides, configuration reference, tools reference, and glossary
* Added MCP server homepage card and sidebar navigation

#### Playground

* Added Config Playground for the Docs API with interactive JSON Forms editor, live document preview, and split-pane layout
* Added screenshots for Config Playground cards

#### Docs API

* Added new entry-point page for the DocsAPI.DocEditor class

### Improvements

#### Playground

* Merged Config Playground into unified playground page
* Renamed toolbar labels for clarity (Preview→Mode, Document→File, Connector→Automation API)
* Replaced tooltip with popover for click-based interaction in Config Playground
* Unified playground card components into a single shared module
* Removed redundant Builder card from playground cards

#### Docs API

* Rewrote over 25 integration guides for improved integrator clarity, including how-it-works, saving-file, co-editing, document-history, security, JWT signature samples, and more
* Renamed Advanced parameters to Configuration overview and connected with DocEditor and Config pages
* Added cross-links to the DocEditor page from methods, preload, and installation pages
* Updated images for the commenting page

#### Office API

* Updated office-js-api documentation

#### Plugins and macros

* Removed broken PDF API method links from plugin changelog

#### DocSpace

* Consolidated MCP server distribution into a combined page
* Revised MCP server tutorial titles for clarity
* Refactored MCP server connection instructions

#### Localization

* Added Chinese translation for the Config Playground page
* Synced zh-CN config pages with English source
* Fixed Chinese localization for macro code snippets and paths

#### Common

* Consolidated Window type augmentations into global.d.ts

### Fixes

#### Playground

* Fixed Config Playground styling: improved color tokens, tooltips, focus indicators, section spacing, and SEO metadata
* Fixed Config Playground performance: optimized rendering with memoization, lazy serialization, and debounced updates
* Fixed Config Playground UI: consolidated action buttons into floating panel, corrected heading hierarchy, and hidden Ask AI button
* Fixed playground document key generation to use crypto.randomUUID
* Fixed File dropdown to show Sample before Blank
* Fixed Config Playground to use PDF format for form document type
* Fixed Config Playground info icon style and color

#### Docs API

* Fixed Try page PDF using blank instead of demo document
* Fixed opening-file and saving-file overview step lists
* Fixed action-link semicolon consistency
* Added missing onMakeActionLink event to complete config example
* Sorted word file extensions alphabetically

#### DocSpace

* Fixed grammar, punctuation, and broken links across MCP server docs
* Fixed sidebar labels and configuration category structure in MCP server docs
* Fixed capitalization issues in MCP server documentation
* Fixed broken links in MCP server use-cases sections
* Fixed troubleshooting pages order

## 8.3.1

### Fixes

#### Docs API

* Fixed Try page documents not opening due to placeholder URLs overriding actual document URLs in editor configuration

## 8.3.0

### New features

#### DocSpace

* Added live Public room embed example to the SDK get-started page
* Added embedding modes comparison table to the DocSpace SDK get-started page
* Added DocSpace SDK playground page with interactive editor and live preview

#### Playground

* Added Document Server settings dialog to playground toolbar

### Improvements

#### DocSpace

* Updated main page button to link to playground instead of cloud registration
* Replaced upload-and-summarize-document use case with a refocused chat-summary text flow
* Updated DocSpace playground to new portal

#### Office API

* Updated office-js-api documentation

#### Plugins and macros

* Updated Freeze panes macro sample code snippet
* Updated complete-address-information macro sample code snippet

#### Localization

* Added missing Chinese localization and frontmatter to macro samples
* Removed zh-CN DocSpace and workspace translations

### Fixes

#### Playground

* Fixed playground settings button: updated icon, colors, and click feedback
* Fixed DocSpace playground: added notice about Safari and incognito mode limitations
* Fixed DocSpace playground: removed undocumented buttonWithLogo from selector snippets
* Fixed DocSpace playground: added permission comments to Manager config params
* Fixed DocSpace playground: prevented iframe from overlapping resize handle
* Fixed DocSpace playground: re-run script on theme change to update preview
* Fixed DocSpace playground: allowed user-specified src to override default portal URL
* Fixed playground pages: moved JSX imports to top level instead of mdx-code-block fence
* Fixed playground builder mode: stripped single-line comments before collapsing newlines

#### DocSpace

* Fixed DocSpace auth: use SDK iframe login with hash instead of cross-origin fetch

#### Docs API

* Fixed Document API overview: wrong method prefix, fragile line refs, stray "spreadsheet"

#### Common

* Fixed button being required in Features type for Workspace and Samples pages
* Replaced console.log with visible actions in Playground connector examples
* Renamed "Word" to "Text Document" in Playground editor selector
* Fixed inconsistent admonition types for definitional and prerequisite notes
* Removed redundant "Please note" prefixes from admonitions, fixed "extrenal" typo
* Fixed blockquotes formatting across documentation

## 8.2.0

### New features

#### DocSpace

* Added SDK documentation with quick-start guides for C#, Java, PHP, Python, TypeScript, and Postman
* Added MCP server use-case samples to the Samples page

#### Common

* Added a new Samples page with filterable sample cards across all documentation sections
* Added search input with optimized filtering to the Samples page
* Added ?doctype= URL parameter support to the Samples page
* Added pagination and tag-based filtering to the Samples page
* Added Document Builder samples to the Samples page
* Added Document Connectors samples to the Samples page

### Improvements

#### Common

* Upgraded React to 19.2.0
* Upgraded Docusaurus to 3.10.0 and openapi-docs to 5.0.0
* Added description metadata to all sample pages across documentation
* Added tags and descriptions to sample pages across all documentation sections
* Shortened sample filenames and headers for better readability and URL consistency
* Added clickable tag filtering on the Samples page
* Renamed "Favorite/Recommended" to "Favorites/Frequently used" on the Samples page
* Renamed "AI" to "AI Tools" tag
* Renamed "Documents Editors" to "Document Editors"
* Removed tag display limit on the Samples page
* Translated the playground to Chinese (zh-CN)
* Moved generate-samples-data script to .github/scripts
* Cleaned up unused CSS styles, variables, comments, and normalized hex values

#### Homepage

* Updated tag labels in favorites samples

#### Docs API

* Removed unnecessary backslash escaping from fragment links in WOPI docs

#### Plugins and macros

* Fixed heading level for localeTranslate in plugin configuration docs
* Updated AI plugin and converting VBA macros documentation
* Renamed custom AI tools files to kebab-case and headers to sentence case

#### Playground

* Updated form inputs on template fill and restyled radio buttons
* Fixed redundant onChangeContentControl updates
* Restored playground plugin config.json

### Fixes

* Fixed homepage sample card links and cleaned up descriptions
* Fixed flash of favorites on first load with doctype parameter on the Samples page
* Fixed Samples page loading speed
* Removed unnecessary min-height from description and tags row on the Samples page
* Fixed curly quotes replaced with straight quotes in import statements
* Fixed pipe character alignment with table headers across EN and zh-CN docs
* Fixed missing table cell and closing pipe in zh-CN WOPI config
* Fixed extra space inside bold marker in content controls navigation
* Fixed extra indentation for list items in managing-versions FAQ
* Fixed missing blank lines before code blocks, tables, and lists
* Fixed heading levels: use H2 instead of H3 for top-level sections
* Fixed typos across documentation (raws → rows, standart → standard, exabled → enabled, DocSpaace → DocSpace)
* Fixed punctuation: use Chinese period in zh-CN working-with-content-controls
* Fixed links to renamed custom AI tools pages
* Fixed active navbar link highlight to use accent color
* Fixed duplicate .menu__link CSS rule
* Fixed missing space before brace in CSS selector
* Fixed broken links to language-specific-examples in changelog

## 8.1.0

### New features

#### Plugins and macros

* Reworked the Get Started section with improved quick-start tutorials
* Added Hello World Plugin guide
* Added Hello World Macro guide
* Added Comment Text AI Tool tutorial
* Added Insert Formulas Row macro sample for spreadsheet editor
* Added Create AI assistant documentation with example

#### Docs API

* Added comprehensive Document Server configuration documentation
* New configuration sections include ActiveMQ, RabbitMQ, Redis, AI settings, security, token, storage, WOPI integration, and more
* Restructured Automation API documentation into a dedicated section with separate pages for Connector class and Connector window methods
* Added Working with content controls sample for Automation API
* Added links to all editor methods (document, spreadsheet, presentation, PDF, form) in the connector executeMethod section

#### Office API

* Updated PDF API documentation (ApiRun, ApiRichRun, ApiTextPr, ApiShape classes)
* Updated Presentation API documentation
* Updated Spreadsheet API documentation

### Improvements

#### Common

* Updated 165 images across the documentation with higher quality screenshots
* Added new dark mode variants for plugin-related images (`plugin-manager.dark.png`, `submit-plugin.dark.png`)
* Enhanced visual clarity for plugin screenshots and structure diagrams
* Added `rebuild-server-config.yaml` workflow for automated DocServer config documentation rebuilds
* Removed legacy GIF assets and replaced with webm videos
* Renamed webm files from camelCase to kebab-case for consistent naming
* Replaced non-breaking spaces (U+00A0) with regular spaces across documentation
* Enabled new S3 sync scheme for production deployment

#### Docs API

* Removed outdated Office JavaScript API limitation notes
* Removed redundant callback descriptions from how-to-call-commands
* Consolidated `ContextMenuItem` type definitions in connector class documentation
* Updated server config link to internal documentation
* Redesigned review changes sample with live demo UI and change counter
* Updated filling out the form and working with comments samples

#### Plugins and macros

* Converted blockquotes to admonitions in macro samples

#### Homepage

* Swapped DocSpace/Docs positioning on the first screen
* Replaced blog articles on homepage
* Fixed Cyrillic "С" (U+0421) replaced with Latin "C" in CSS class names
* Reduced DOM nesting and removed unused assets
* Changed navbar sorting

#### Localization

* Localized external links on zh-CN plugin and macro pages with Chinese equivalents
* Added zh-CN translation for AI plugin page with localized links

#### Playground

* Removed unused legacy scripts (`cell/api.js`, `slide/api.js`, `word/api.js`)
* Removed deprecated plugin folder
* Restructured `DEFAULT_SCRIPTS` configuration for better flexibility

### Fixes

* Fixed link in documentation
* Fixed Docusaurus configuration to exclude `index.md` from category index convention
* Fixed unnecessary `setTimeout` wrapper in insert-formulas-row macro sample
* Fixed example in macro documentation
* Changed warning admonition to info where appropriate
* Fixed broken links across documentation
* Fixed external components

## 8.0.0

### New features

#### Document Builder

* Restructured documentation to concatenate all programming languages on single pages instead of separate pages per language.
* Rewrote the Builder Framework overview to emphasize runtime usage patterns.
* Added comprehensive CLI documentation with improved examples.
* Changed code examples from `.docbuilder` extension to `.js` for better IDE support.
* Improved the Document Builder API async workflow documentation with detailed response parameters.
* Added curl command examples throughout the API documentation.

#### Plugins and Macros

* Added AI custom tools text annotations feature documentation.
* Added new PDF macros samples.
* Added freeze panes macro example.
* Added bookmark last view macro example.
* Added OData plugin to plugin examples.
* Added Chinese translations for the entire Plugins API section.

#### Office API

* Added PDF section support in the Playground.
* Updated the Playground with new default scripts for SSE.
* Added comprehensive Chinese translations for Office API usage documentation.
* Added **Document** type selector to the Playground toolbar for choosing between documents with blank or sample content.
* The Playground now opens with a sample document when accessed from the Playground overview pages.

#### DocSpace

* Added MCP server use cases documentation.
* Added new samples to API Backend documentation.
* Updated Plugins SDK documentation with improved structure and examples.

### Improvements

#### Common

* Simplified Playground implementation by removing redundant variables.
* Improved code quality by removing unused comments across the codebase.
* Updated integration documentation for WordPress, SuiteCRM, Strapi, SharePoint, Redmine, Plone, ownCloud, Odoo, Nuxeo, Moodle, and Mattermost with Chinese translations.

#### Document Builder

* Added link to supported properties in argument parameter descriptions.
* Improved API page formatting and readability.
* Standardized Parameters section with tabs for all languages.
* Updated Python examples in CDocBuilderValue docs to use direct method calls.
* Improved signature documentation consistency and formatting.
* Moved debugging docs to using-cli section.

#### Docs API

* Updated connectors documentation.
* Fixed grammar in integration docs.

#### Office API

* Updated input-helper pages.
* Added deprecation info for legacy methods.
* Fixed `scrollWidth` null reference issue in code blocks.
* Fixed select popup position in Playground.

### Fixes

* Fixed broken links across Document Builder documentation.
* Fixed broken links throughout the documentation site.
* Fixed wrong arguments in some Office API methods.
* Fixed Recording macros page.
* Fixed editor type for forms in Office API.
* Corrected `review.reviewDisplay` documentation.
* Fixed styles for announcement bar with multistring content.
* Fixed problem with previous merge deleting files.
* Fixed Currency Conversion macro to use proper `RecalculateAllFormulas` API instead of internal method with timeout.
* Fixed Hide or Unhide Rows and Columns macro example.
* Fixed Java syntax highlighting in CDocBuilder and CDocBuilderValue method examples.
* Fixed C++, Java, .Net, Python, and COM code samples in Document Builder methods (SaveFile, SetProperty, Execute, ExecuteCommand, CreateInstance).
* Fixed delete-annotations sample.
* Fixed markdown table alignment in Document Builder API page.
* Fixed markdown formatting in Mattermost and Nextcloud integration docs.
* Fixed broken markdown link in Chinese writing-macros.md.
* Fixed ASCII punctuation in Chinese saving-file.md translation.
* Fixed editor type in Playground.
* Standardized note format in builder-framework docs.
* Hidden comparing-documents.md pages.
* Fixed usage API documentation examples and improved consistency.
* Fixed AI Tools samples video.
* Fixed default scripts for PDF, builder, and mobile in Playground.
* Fixed announcement bar on try-docs example page.
* Updated PDF document name from 'demo' to 'blank' in Playground.
* Shortened case titles.
* Fixed Playground initialization issue with document type when opening via URL parameters.

### Breaking changes

#### Document Builder

* Documentation structure changed from separate language pages to unified multi-language pages. Update any direct links to language-specific builder documentation pages.

## 7.6.6

### New features

#### Common

* Added the announcement bar at the top containing information about new releases.

#### Office API

* Updated the [Office API documentation](/docs/office-api/get-started/overview) for version 9.3.0.

## 7.6.5

### New features

#### Desktop

* Added MCP server connection documentation for Desktop Editors v9.2

#### Docspace

* Enhanced MCP server documentation with AI agent capabilities and examples

#### Docs API

* Updated parameters of NextCloud integration
* Added configuration parameters section to Chinese Nextcloud docs
* Added Working with forms info to Odoo connector page

#### Document Builder

* Added `Creating form from JSON` sample
* Added `Getting form values by ID` sample
* Added `Removing individual fields` sample
* Added `Setting default values` sample
* Added `Updating placeholders` sample
* Added `Creating multiple NDA documents` sample
* Added `Creating employee onboarding checklist` sample
* Added `Creating purchase order` sample
* Added `Creating event form` sample
* Added `Validating exam form` sample
* Added Chinese translations for new samples

#### Plugins and macros

* Updated plugin installation docs with correct paths
* Updated plugin-and-macros changelog with v9.1 and v9.2 changes
* Improved adding custom functions documentation
* Edited 'Creating plugin template' page (moved info about old template to the Migration section)

### Fixes

* Updated Docusaurus to 3.9.2
* Updated DocSearch to 4.6.0
* Fixed broken links across documentation
* Fixed incorrect DOM selector methods and code formatting in localization docs
* Improved conversion API documentation formatting

## 7.6.4

### Fixes

* Fixed `Copy page` and `View as markdown` actions of the AI multi button

## 7.6.3

### New features

* Added LLM multi button on all pages
* Added `Context` option to `Ask AI`

### Fixes

* Update Docusaurus OpenAPI plugin to version 4.7.1
* Removed unused scripts

#### Docs API

* Fixed typos and formating on some pages

#### Docspace

* Deleted generation of the `for-hosting-providers` section

## 7.6.2

* Added button `Ask AI` to chat with LLM
* Theme colors for the code block changed to similar VSCode

### New features

#### Docs API

* Added `Recording macros` page
* Added `AI Agent` and `AI Plugin` pages for Chinese
* Updated `Playground` section
* Added `Builder` option to playground script target

### Fixes

#### Docspace

* Changed `MCP Server` section
* Hidden `For hosting providers` section

#### Docs API

* Fixed Getting started page
* Fixed styles of the right panel of OpenAI
* Fixed problems in the code examples for plugins due to the lack of required parameters
* Fixed style for plugins configuration description pages

## 7.6.1

### New features

* Updated the main page

### Fixes

#### Docs API

* Edited the document.info.favorite parameter description

## 7.6.0

### New features

#### Docspace

* Updated DocSpace version 3.6

#### Docs

* Translated Document Builder section into Chinese

## 7.5.0

### New features

#### Docs

* Updated Office API documentation for version 9.2.0

#### Plugins and macros

* Added the Debugging subsection to the Tutorials section
* Updated the plugin Icons page with additional info
* Added the How to customize themes page
* Added the Troubleshooting section to the Localization page

#### Desktop

* Translated Desktop Editors section into Chinese

### Fixes

#### Plugins and macros

* Added missing links to the samples

## 7.4.0

### New features

* Updated Docusaurus version 3.9.2
* Added system theme mode
* Updated documentation start page

### Fixes

#### Docs

* Updated documentation in Chinese

## 7.3.0

### New features

#### Docspace

* Updated JavaScript SDK section

## 7.2.0

### New features

#### Docspace

* Added new API Backend samples
* Added error handling in API Backend samples
* Added js language to API Backend samples
* Added JavaScript SDK react samples

#### Docs API

* Added YouTube videos to ready-to-use connectors
* Added additional examples for documentserver and api instructions

### Fixes

* Restructured parameters description to tables

#### Docs

* Fixed Office API documentation

#### Docs API

* Fixed note style
* Fixed code samples
* Fixed sorting for Docs API integration samples

## 7.1.0

### New features

#### Docspace

* Updated DocSpace version 3.5
* Updated documentation for Plugins SDK 2.0.0

#### Docs

* Updated Office API documentation for version 9.1.0

#### Docs API

* The editorConfig.customization.uitheme parameter is now available for the mobile editors
* Added the UserCanOnlyComment property to the CheckFileInfo WOPI operation
* Changed the required size of the logo customization parameter
* Added opening for hml format
* Added conversion from pptx format to txt

## 7.0.0

### New features

* Updated Docusaurus version 3.9.1
* Added AskAI feature

#### Plugins and macros

* Added samples for custom AI tools
* Updated documentation in Chinese in the Interacting with editors section

## 6.6.0

### New features

* Restructured changelog

#### Docs

* Added new Office API samples

#### Plugins and macros

* Added the bundled plugin type description
* Added the AI plugin section
* Added the ability to access cell address information inside custom functions

### Fixes

#### Docs

* Updated documentation in Chinese
* Hide right panel in Office Api and macro samples
* Hide the changelog reading time

#### Docspace

* Fixed API Backend samples position

## 6.5.0

### New features

#### Docspace

* Added new integration samples to API Backend section
* Added new Plugins SDK samples

#### Docs

* Updated Office API documentation for version 9.0.4

#### Docs API

* Added GitHub links to each language-specific example
* Added the website Changelog section
* Added missing formats to the document.fileType parameter
* Added fonts information to Changing default fonts language specific example

#### Plugins and macros

* Updated documentation in Chinese
* Added pages with full list of events to Interacting with editors section

### Fixes

* Fixes for samples structure

## 6.4.0

### New features

#### Docs

* Added new Office API samples

#### Docs API

* Added the editorConfig.customization.suggestFeature parameter

#### Plugins and macros

* Added documentation in Chinese

#### Docspace

* Added new Api Backend samples

### Fixes

#### Docs

* Fixed default theme for editors in the Results tab

## 6.3.0

### New features

#### Docs

* Added new Office API samples

#### Docs API

* Updated behavior of `customization.macros` — it now disables all macro-related functionality including adding, editing, and execution
* Added more questions to Customization FAQ

#### Plugins and macros

* Added a sample for asynchronous custom functions
* Added the ability to automatically convert VBA code into ONLYOFFICE macros using AI plugin
* Added the ability to automatically generate ONLYOFFICE macros using AI plugin
* Added instruction on how to run a macro sample
* Added new Macro samples

### Fixes

#### Plugins and macros

* Replaced gifs with YouTube videos

## 6.2.0

### New features

#### Docspace

* Removed the Filtering pages
* Added new API Backend samples
* Added new Plugins SDK samples

#### Docs

* Updated Office API documentation for version 9.0.3

#### Docs API

* The editorConfig.customization.toolbarHideFileName parameter is now available for the mobile editors
* Updated documentation in Chinese

#### Plugins and macros

* Restructured Interacting with editors section
* Added Events section

## 6.1.0

### New features

#### Docspace

* Updated DocSpace version 3.2

## 6.0.0

### New features

#### Docs

* Added Plugins version 9.0
* Updated Office API documentation for version 9.0
* Added new Macro samples

#### Docs API

* Added the theme-white and theme-night theme ids to the editorConfig.customization.uiTheme parameter
* Added opening for odg format
* Added opening for md format
* Added the ability to preload the editor static resources
* Added the editorConfig.customization.forceWesternFontSize parameter for the Chinese (Simplified) UI
* Added the editorConfig.customization.layout.header.user parameter
* Added conversion from vsdm, vsdx, vssm, vssx, vstm, vstx formats
* Added the diagram document type to the documentType parameter

#### Plugins and macros

* Added a link to the plugins storybook
* Updated the Tutorials/Samples page of the Plugins and macros
* Updated the Get started structure of the Plugins and macros

#### Docspace

* Updated DocSpace version 3.2

### Fixes

* Renamed categories titles

#### Docs

* Fixed Automation API examples and usage

#### Plugins and macros

* Fixed Plugins and macros description and samples
* Deprecated attachEvent method

## 5.4.0

### New features

#### Samples

* Added Samples section

#### Docs

* Updated Office API documentation
* Added Playground page to the Office API, Plugins and macros sections

#### Docs API

* Updated the main page for the Automation API samples
* Updated documentation in Chinese

### Fixes

#### Docs

* Fixed examples for Automation API

## 5.3.0

### New features

#### Docspace

* Added DocSpace version 3.2
* Added the MCP server

#### Docs

* Added new Macro samples

### Fixes

#### Document Builder

* Updated C++ samples

## 5.2.0

### New features

#### Docspace

* Added new JavaScript SDK samples
* Added the MCP server

#### Docs

* Updated parameter descriptions
* Added Inserting text into a document sample

#### Docs API

* Added interactive examples for Automation API
* Updated samples in Document Builder section
* Updated documentation in Chinese

### Fixes

* Fixed code samples

#### Docs API

* Fixed Try Docs page

## 5.1.0

### New features

#### Docs

* Added Results to the Office API samples

#### Docs API

* Added Try Docs page
* Updated a list of the validated parameters in the browser
* Added scrolling to tables

#### Docspace

* Update the Authentication section

#### Plugins and macros

* Added YouTube videos for plugins samples

### Fixes

* Fixed anchors

## 5.0.0

### New features

#### Docs API

* Added the Go and PHP (Laravel) test examples
* Updated test examples
* Added the Changing the default font page for test examples

#### Docs

* Added instruction to install plugins for all users

#### Docspace

* Restructured the JS SDK section
* Added the Authentication section
* Added the API keys page
* Added DocSpace version 3.1
* Added the Plugins SDK samples

### Fixes

* Changed loading YouTube frames

#### Docs API

* Updated documentation in Chinese
* Updated Office API usage page

#### Docspace

* Fixed installation links
* Updated the Webhooks page

## 4.6.0

### New features

#### Docs API

* Updated Document Builder section
* Added Playground page for testing the capabilities of the Docs APIs

#### Docspace

* Updated Docspace openAPI docs

### Fixes

#### Docs

* Updated conversion tables
* Fixed Office API examples

## 4.5.1

### New features

#### Docs API

* Added the Size response property to CheckFileInfo

#### Docs

* Updated Office API usage page

### Fixes

* Added pdf editor
* Fixed anchors

## 4.5.0

### New features

#### Docs API

* Updated the config page for WOPI
* Added javascript example for signing with jwt
* Updated documentation in Chinese

#### Docspace

* Updated Docspace openAPI docs

#### Plugins and macros

* Added PDF Forms section in macro samples

### Fixes

* Hid workspace section
* Added ruby language for highlighting in code block
* Changed Edition titles
* Fixed anchors
* Updated docs titles

#### Docs

* Updated Document Builder section

#### Docs API

* Fixed config parameters

#### Plugins and macros

* Fixed import hyperlink example

## 4.4.0

### New features

#### Docs

* Updated Office API usage page
* Updated Plugins and Macros pages

#### Docs API

* Added the editorConfig.customization.features.featuresTips parameter
* Added opening for hwp, hwpx formats
* Updated docs config page

#### Docspace

* Updated list of languages for OpenAPI
* Added host and port for server url as parameters

### Fixes

* Added tabs for convenient display of OS/services/languages
* Fixed loading for ONLYOFFICE Docs editor tab
* Fixed anchors
* Fixed Docspace and Workspace sidebars

#### Docs API

* Updated conversion tables

## 4.3.0

### New features

#### Docs API

* Added the document.isForm parameter
* Added the editorConfig.customization.showHorizontalScroll parameter
* Added the editorConfig.customization.showVerticalScroll parameter
* Added logos for connectors
* Updated documentation in Chinese
* Updated docs config page

#### Docspace

* Updated Docspace openAPI docs

### Fixes

* Fixed loading for ONLYOFFICE Docs editor tab
* Fixed ONLYOFFICE Docs editor tab in the dark mode
* Fixed anchors

## 4.2.0

### New features

#### Docs API

* Updated documentation in Chinese
* Added the Frontend frameworks page

### Fixes

* Added screenshots for dark mode

#### Docs

* Updated Macro samples page
* Fixed Office API usage page
* Added the editorConfig.customization.anonymous.request parameter to the editor config

## 4.1.0

### New features

#### Site

* Added develop edit url for pages

#### Docs

* Added links to the dynamic pages
* Added tabs for win/mac/linux
* Added card list for ready-to-use connectors
* Added the Conversion API page
* Changed the Plugins and Macros section title

### Fixes

* Fixed anchors
* Fixed customization description
* Fixed links in ready-to-use connectors
* Fixed the jsValue argument

## 4.0.0

### New features

#### Site

* Swizzled CodeBlock/Content
* Added ONLYOFFICE Docs editor tab for code
* Added edit page link on all doc pages
* Added readme to generate OpenAPI docs
* Added package to generate OpenAPI docs

#### Docs

* Added editor tab for office js api examples
* Updated view of command to run desktop in debug mode for macOS

#### Docspace

* Updated docspace openAPI docs For Hosting Providers

#### Workspace

* Updated workspace openAPI docs, add tags and x-tagGroups
* Grouped paths by tagGroup instead of tag for workspaceBackend

## 3.0.0

### New features

#### Site

* Added search
* Enabled trailing slash

## 2.0.0

### New features

#### Site

* Increased build speed
* Rename all files and links to kebab-case
* Add notification about build and publish

#### Docs API

* Added the mobileEdit WOPI actions
* Added a note about using token in body and updated the Signature section
* Added the Checking PDF forms page
* Added the information about calling editor methods in the frameworks
* Added a note about default values for WOPI
* Added Key concepts page for WOPI
* Added the config page for WOPI
* Updated Overview page for WOPI
* Added Office API version 8.3
* Added Plugins version 8.3
* Added Docs API version 8.3
* Added the editorConfig.customization.wordHeadingsColor parameter
* Added the editorConfig.customization.slidePlayerBackground parameter

#### Docspace

* Added images for js SDK samples
* Added the Removed user page

#### Plugins and macros

* Added Sum of Highlighted Cells Macro Sample
* Added Remove extra spaces Sample
* Added Change font family and size Sample
* Added Hide or unhide rows and columns Sample
* Added Generate word definitions Sample
* Added Import hyperlinks Sample
* Added Find company logos Sample
* Added macro sample that adds state from zipcode
* Added currency-conversion macro sample
* Added generate hyperlinks in document macro sample
* Added change slide background color macro sample
* Added mask card numbers macro sample
* Added reset all forms macro sample
* Added Set USA date format macro sample
* Removed the Currency exchange rates macro sample

### Fixes

#### Docs API

* Restructured CheckFileInfo properties to tables
* Fixed key in referenceData
* Fixed the link to the AI plugin
* Fixed a note for Automation API
* Removed tocs from the page start
* Removed the InstallDeveloperPlugin method from changelog
* Removed list of relative links, duplicated in right pane
* Updated page and category titles

#### Plugins and macros

* Restructured Macro samples section

#### Desktop

* Fixed vars for Desktop debugging

## 1.0.0

### New features

* use new engine docusaurus
* add open api support for docspace and workspace
* add office js api and plugins from https://github.com/ONLYOFFICE/office-js-api
* add new main page
* add new product pages
* add zh-CH locale
* add new light and dark themes

### Fixes

* fix structure of files
* fix styles for sidebars and pages
* fix md-files problems with '<', '@' and '{'
* delete junk TOC from files and use page navigation
