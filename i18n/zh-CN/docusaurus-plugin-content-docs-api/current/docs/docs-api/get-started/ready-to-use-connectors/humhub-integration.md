---
sidebar_custom_props:
  icon: /assets/images/editor/connectors/humhub.svg
---

# HumHub 集成

这个[模块](https://github.com/ONLYOFFICE/onlyoffice-humhub)允许用户借助 ONLYOFFICE 文档在 [HumHub](https://www.humhub.com/) 中编辑办公文档。

该模块可在官方的 [HumHub 应用市场](https://marketplace.humhub.com/module/onlyoffice)获取。

## 功能特性

- 目前，使用该模块可打开并编辑的文档格式有：DOCM、DOCX、DOTM、DOTX、PDF、POTM、POTX、PPSM、PPSX、PPTM、PPTX、XLSB、XLSM、XLSX、XLTM、XLTX。
- 在模块设置中选中以下格式后，也可以编辑这些格式。由于格式限制，可能会丢失部分数据：CSV、EPUB、FB2、HTML、MD、ODP、ODS、ODT、OTP、OTS、OTT、RTF、TSV、TXT、XLS。
- 仅支持查看的文档格式如下：DJVU、DOC、DOT、DPS、DPT、ET、ETT、FODP、FODS、FODT、HML、HTM、HWP、HWPX、KEY、MHT、MHTML、NUMBERS、ODG、OFD、OXPS、PAGES、POT、PPS、PPT、STW、SXC、SXI、SXW、VSDM、VSDX、VSSM、VSSX、VSTM、VSTX、WPS、WPT、XLT、XML、XPS。
- 可转换为 OOXML 格式的文档如下：DOC、DOT、DPS、DPT、EPUB、ET、ETT、FB2、FODP、FODS、FODT、HML、HTM、HTML、HWP、HWPX、KEY、MHT、MHTML、NUMBERS、ODG、ODP、ODS、ODT、OTP、OTS、OTT、PAGES、POT、PPS、PPT、RTF、STW、SXC、SXI、SXW、WPS、WPT、XLS、XLT、XML。
- 该模块会为 Office 文档创建一个新的**编辑/查看**菜单项。这使得多个用户能够实时协作，并将更改保存回 HumHub。

## 安装 ONLYOFFICE 文档

您需要一个 ONLYOFFICE 文档（文档服务器）实例，该实例必须能从 HumHub 和任何终端客户端解析并连接。如果无法满足此条件，请使用官方的 [ONLYOFFICE 文档安装指南](https://helpcenter.onlyoffice.com/zh/docs/installation/community/linux/installing/install-ubuntu)。ONLYOFFICE 文档还必须能够直接向 HumHub 发送 POST 请求。

使用 [Docker](https://github.com/ONLYOFFICE/Docker-DocumentServer) 是启动 ONLYOFFICE 文档实例的最简单方法。

## 安装 HumHub ONLYOFFICE 模块

您可以从 [HumHub 应用市场](https://marketplace.humhub.com/module/onlyoffice)或者直接将[代码仓库](https://github.com/ONLYOFFICE/onlyoffice-humhub)克隆到*moduleAutoloadPaths*参数指定的其中一个文件夹内。更多信息请查看 [HumHub 文档](https://docs.humhub.org/docs/develop/environment#module-loader-path)。

## 配置 HumHub ONLYOFFICE 模块

要配置该模块，请进入**管理->模块**。找到 ONLYOFFICE 模块并点击**配置**。

从 7.2 版本开始，JWT 默认启用，并且会自动生成密钥，用于限制对 ONLYOFFICE 文档的访问，保障安全性和数据完整性。在 HumHub 配置页面指定您自己的 JWT **密钥**。HumHub 1.18.7 和 1.19 要求密钥至少包含 32 个字符。在 ONLYOFFICE 文档的[配置文件](../../additional-api/signature/signature.md)中，指定相同的密钥并启用验证。

## 工作原理

ONLYOFFICE 集成遵循此处记录的 API 规范：[这里](../basic-concepts.md)。

1. 创建新文件时，用户会在**创建文档**菜单中看到**文档****电子表格**或**演示文稿**选项。

2. 浏览器调用 */controllers/CreateController.php* 控制器中的*index*方法。

3. 打开现有文件时，根据文件扩展名，用户会看到**查看文档**或**编辑文档**选项。

4. 会打开一个弹出窗口，并调用 */controllers/OpenController.php*控制器中的*index*方法。

5. 应用程序准备一个包含以下属性的 JSON 对象：

   - **url**：ONLYOFFICE 文档用于下载文档的 URL；
   - **callbackUrl**：ONLYOFFICE 文档用于通知文档编辑状态的 URL；
   - **key**：用于指示 ONLYOFFICE 文档是否需要重新下载文档的随机 MD5 哈希值；
   - **title**：文档标题（名称）；
   - **id**：用户标识；
   - **name**：用户名。

6. HumHub 获取该对象，并从*views/open/index.php*模板构建一个页面，填充所有这些值，以便客户端浏览器可以加载编辑器。

7. 客户端浏览器向 ONLYOFFICE 文档的 JavaScript 库发出请求，并将包含上述属性的 DocEditor 配置发送给 ONLYOFFICE 文档。

8. 然后，ONLYOFFICE 文档从 HumHub 下载文档，用户开始编辑。

9. ONLYOFFICE 文档向*callbackUrl*发送 POST 请求，通知 HumHub 有用户正在编辑文档。

10. 当所有用户和客户端浏览器完成编辑后，他们关闭编辑窗口。

11. 在[10 秒](../how-it-works/saving-file.md#save-delay)无操作后，ONLYOFFICE 文档向*callbackUrl*发送 POST 请求，告知 HumHub 客户端已完成文档编辑并关闭了窗口。

12. HumHub 下载文档的新版本，替换旧版本。

在此处下载 HumHub ONLYOFFICE 模块：[这里](https://github.com/ONLYOFFICE/onlyoffice-humhub)。
