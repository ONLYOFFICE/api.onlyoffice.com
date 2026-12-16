---
sidebar_custom_props:
  icon: /assets/images/editor/connectors/nuxeo.svg
---

import YoutubeVideo from '@site/src/components/YoutubeVideo/YoutubeVideo';

# Nuxeo 集成

<YoutubeVideo videoId="W6z0475IxCU"/>

该[插件](https://github.com/ONLYOFFICE/onlyoffice-nuxeo)允许用户借助 ONLYOFFICE 文档，在 [Nuxeo](https://www.nuxeo.com/) 中编辑办公文档。

## 功能特性

- 目前，可编辑的文档格式有：DOCM、DOCX、DOTM、DOTX、XLSB、XLSM、XLSX、XLTM、XLTX、POTM、POTX、PPSM、PPSX、PPTM、PPTX、PDF。
- 仅支持查看的文档格式如下：DOC、DOT、EPUB、FB2、FODT、GDOC、HML、HTM、HTML、HWP、HWPX、MD、MHT、MHTML、ODT、OTT、PAGES、RTF、STW、SXW、TXT、WPS、WPT、XML、CSV、ET、ETT、FODS、GSHEET、NUMBERS、ODS、OTS、SXC、TSV、XLS、XLT、DPS、DPT、FODP、GSLIDES、KEY、ODG、ODP、OTP、POT、PPS、PPT、SXI、DJVU、DOCXF、OFORM、OXPS、XPS、VSDM、VSDX、VSSM、VSSX、VSTM、VSTX。
- 以下格式可转换为 Office Open XML 格式：DOC、DOCM、DOT、DOTM、DOTX、EPUB、FB2、FODT、HML、HTM、HTML、HWP、HWPX、MD、MHT、MHTML、ODT、OTT、PAGES、RTF、STW、SXW、TXT、WPS、WPT、XML、CSV、ET、ETT、FODS、NUMBERS、ODS、OTS、SXC、TSV、XLS、XLSB、XLSM、XLT、XLTM、XLTX、DPS、DPT、FODP、KEY、ODG、ODP、OTP、POT、POTM、POTX、PPS、PPSM、PPSX、PPT、PPTM、SXI、DOCXF、OXPS、PDF、XPS。
- 该插件支持多个用户实时协作，并将更改保存回 Nuxeo。

## 安装 ONLYOFFICE 文档

您需要一个 ONLYOFFICE 文档（文档服务器）实例，该实例必须能从 Nuxeo 和任何终端客户端解析并连接。如果无法满足此条件，请使用官方的 [ONLYOFFICE 文档安装指南](https://helpcenter.onlyoffice.com/zh/docs/installation/community/linux/installing/install-ubuntu)。ONLYOFFICE 文档还必须能够直接向 Nuxeo 发送 POST 请求。

使用 [Docker](https://github.com/onlyoffice/Docker-DocumentServer) 是启动 ONLYOFFICE 文档实例的最简单方法。

## 安装 Nuxeo ONLYOFFICE 集成插件

您有两种安装方式：

**方式一**：Nuxeo 应用市场（推荐）

直接从 [Nuxeo 应用市场](https://connect.nuxeo.com/nuxeo/site/marketplace)安装。3.1.0 及更高版本适用于 Nuxeo 2025。对于 Nuxeo LTS 2021 和 LTS 2023，请使用方式二。

**方式二**：[nuxeoctl](https://doc.nuxeo.com/nxdoc/installing-a-new-package-on-your-instance/)

从 [GitHub 发布页面](https://github.com/ONLYOFFICE/onlyoffice-nuxeo/releases)下载插件包：Nuxeo 2025 使用 3.2.0 版本，Nuxeo LTS 2021 和 LTS 2023 使用 3.0.0 版本。然后进行安装：

```sh
nuxeoctl mp-install /path/to/onlyoffice-nuxeo-package-x.x.zip
```

## 配置 Nuxeo ONLYOFFICE 集成插件

您可以在 Nuxeo 界面或 `nuxeo.conf` 文件中配置该插件。

在 Nuxeo 界面中，进入**管理 -> ONLYOFFICE 设置**，并指定以下参数：

- **文件编辑服务地址**。已安装的 ONLYOFFICE 文档的 URL。
- **秘钥**。JWT 密钥。留空则禁用 JWT。
- **授权标头**。JWT 标头名称。留空则使用默认的 **Authorization** 标头。

可选的**高级服务器设置**部分仅在 Nuxeo 和 ONLYOFFICE 文档无法通过公共地址相互访问时（例如，在 Docker 网络内部）才需要填写。将这些字段留空则使用公共地址。

- **用于服务器内部的 ONLYOFFICE Docs 的地址**。Nuxeo 服务器向 ONLYOFFICE 文档发送请求时使用的地址，例如 `http://documentserver-internal/`。
- **用于 ONLYOFFICE Docs 内部请求的服务器的地址**。ONLYOFFICE 文档下载文档和发送回调时使用的 Nuxeo 地址，例如 `http://nuxeo-internal:8080/`。请勿包含 `/nuxeo` 路径，插件会自动添加。

在此页面保存的设置存储在 `nxserver/config/onlyoffice.properties` 文件中。

如需使用配置文件，请打开 [nuxeo.conf](https://doc.nuxeo.com/nxdoc/configuration-parameters-index-nuxeoconf/)，输入安装了 ONLYOFFICE 文档的服务器名称：

``` ini
onlyoffice.url=http://documentserver/
```

其中，**documentserver** 是安装了 **ONLYOFFICE 文档**的服务器名称。该地址必须能被用户浏览器和 Nuxeo 服务器访问。Nuxeo 服务器地址也必须能被 **ONLYOFFICE 文档**访问，以确保正常工作。您也可以[注册](https://www.onlyoffice.com/zh/signup?from=api) ONLYOFFICE Docs Connect，并使用其提供的 ONLYOFFICE 文档地址。

从 7.2 版本开始，JWT 默认启用，并且会自动生成密钥，用于限制对 ONLYOFFICE 文档的访问，保障安全性和数据完整性。在 **ONLYOFFICE 设置**页面，或在 `nuxeo.conf` 文件中添加 **onlyoffice.security.key=yoursecret** 这一行，来指定您自己的密钥。在 ONLYOFFICE 文档的[配置文件](../../additional-api/signature/signature.md)中，指定相同的密钥并启用验证。

如需使用 **Authorization** 以外的 JWT 标头，请在 **ONLYOFFICE 设置**页面或 `nuxeo.conf` 文件的可选参数 **onlyoffice.security.header** 中指定其名称，并在 ONLYOFFICE 文档中设置相同的标头。

如果 Nuxeo 和 ONLYOFFICE 文档必须通过公共地址以外的地址相互访问，请在 `nuxeo.conf` 文件中添加内部地址：

``` ini
onlyoffice.innerUrl=http://documentserver-internal/
onlyoffice.productInnerUrl=http://nuxeo-internal:8080/
```

其中，`onlyoffice.innerUrl` 是 Nuxeo 服务器使用的 ONLYOFFICE 文档地址，`onlyoffice.productInnerUrl` 是 ONLYOFFICE 文档使用的 Nuxeo 地址，不包含 `/nuxeo` 路径。

:::note
在该插件的 3.0.0 版本中，Nuxeo 会对默认的 **Authorization** 标头返回 401 错误。请在插件设置和 ONLYOFFICE 文档中指定自定义标头，例如 **AuthorizationJwt**。
:::

## 编译 Nuxeo ONLYOFFICE 插件

在 Ubuntu 系统上构建 Nuxeo 插件，必须执行以下步骤：

1. 成功构建需要 Java 21。如果未安装，可使用以下命令安装 **OpenJDK 21**：

   ``` sh
   sudo apt-get update
   sudo apt-get install openjdk-21-jdk
   ```

2. 安装 **Maven** 3.8.6 或更高版本。安装过程可参考[此处](https://maven.apache.org/install.html)。

   部分 Nuxeo 构件需从 packages.nuxeo.com 的 `maven-private` 仓库下载，因此请将该仓库的 Nuxeo 凭据添加到 `~/.m2/settings.xml`。

3. 下载 Nuxeo ONLYOFFICE 集成插件的源代码：

   ``` sh
   git clone https://github.com/onlyoffice/onlyoffice-nuxeo.git
   ```

4. 编译 Nuxeo ONLYOFFICE 集成插件：

   ``` sh
   cd onlyoffice-nuxeo/
   mvn clean install
   ```

5. 构建好的包位于 `./onlyoffice-nuxeo-package/target/onlyoffice-nuxeo-package-x.x.zip`。

## 工作原理

ONLYOFFICE 集成遵循[此处](../basic-concepts.md)记录的 API 规范。

### 新建文件

1. 打开目标工作区/文件夹。
2. 点击“新建”（ONLYOFFICE 图标）。
3. 选择文档/电子表格/演示文稿，为其命名并确认。
4. 编辑器随即打开，可立即开始编辑。

### 打开现有文件

1. 在 Nuxeo 中找到您的文件。
2. 点击**用 ONLYOFFICE 打开**（或编辑器图标）。
3. 文件在嵌入式编辑器中打开，可根据您的权限进行查看或编辑。

### 自动保存与版本控制

更改内容将发送回 Nuxeo，由 Nuxeo 负责仓库更新和版本管理。

在[此处](https://github.com/ONLYOFFICE/onlyoffice-nuxeo)下载 Nuxeo ONLYOFFICE 集成插件。
