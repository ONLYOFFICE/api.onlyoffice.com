---
description: Integrate ONLYOFFICE Docs into Nuxeo for document editing and collaboration.
tags: ["Docs", "Integration", "Ready-to-use"]
sidebar_custom_props:
  icon: /assets/images/editor/connectors/nuxeo.svg
---

import YoutubeVideo from '@site/src/components/YoutubeVideo/YoutubeVideo';

# Nuxeo integration

<YoutubeVideo videoId="W6z0475IxCU"/>

This [package](https://github.com/ONLYOFFICE/onlyoffice-nuxeo) enables users to edit office documents from [Nuxeo](https://www.nuxeo.com/) using ONLYOFFICE Docs.

## Features

- Currently, the following document formats can be edited: DOCM, DOCX, DOTM, DOTX, XLSB, XLSM, XLSX, XLTM, XLTX, POTM, POTX, PPSM, PPSX, PPTM, PPTX, PDF.
- The following formats are available for viewing only: DOC, DOT, EPUB, FB2, FODT, GDOC, HML, HTM, HTML, HWP, HWPX, MD, MHT, MHTML, ODT, OTT, PAGES, RTF, STW, SXW, TXT, WPS, WPT, XML, CSV, ET, ETT, FODS, GSHEET, NUMBERS, ODS, OTS, SXC, TSV, XLS, XLT, DPS, DPT, FODP, GSLIDES, KEY, ODG, ODP, OTP, POT, PPS, PPT, SXI, DJVU, DOCXF, OFORM, OXPS, XPS, VSDM, VSDX, VSSM, VSSX, VSTM, VSTX.
- The following formats are available for converting to Office Open XML formats: DOC, DOCM, DOT, DOTM, DOTX, EPUB, FB2, FODT, HML, HTM, HTML, HWP, HWPX, MD, MHT, MHTML, ODT, OTT, PAGES, RTF, STW, SXW, TXT, WPS, WPT, XML, CSV, ET, ETT, FODS, NUMBERS, ODS, OTS, SXC, TSV, XLS, XLSB, XLSM, XLT, XLTM, XLTX, DPS, DPT, FODP, KEY, ODG, ODP, OTP, POT, POTM, POTX, PPS, PPSM, PPSX, PPT, PPTM, SXI, DOCXF, OXPS, PDF, XPS.
- The package allows multiple users to collaborate in real time and to save back those changes to Nuxeo.

## Installing ONLYOFFICE Docs

You will need an instance of ONLYOFFICE Docs (Document Server) that is resolvable and connectable both from Nuxeo and any end clients. If that is not the case, use the official [ONLYOFFICE Docs documentation page](https://helpcenter.onlyoffice.com/docs/installation/community/linux/installing/install-ubuntu). ONLYOFFICE Docs must also be able to POST to Nuxeo directly.

The easiest way to start an instance of ONLYOFFICE Docs is to use [Docker](https://github.com/onlyoffice/Docker-DocumentServer).

## Installing ONLYOFFICE addon package for Nuxeo

You have two options:

**Option 1**. Nuxeo Marketplace (recommended)

Install directly from [Nuxeo Marketplace](https://connect.nuxeo.com/nuxeo/site/marketplace). Versions 3.1.0 and later are for Nuxeo 2025. For Nuxeo LTS 2021 and LTS 2023, use Option 2.

**Option 2**. [nuxeoctl](https://doc.nuxeo.com/nxdoc/installing-a-new-package-on-your-instance/)

Download the package from the [GitHub releases](https://github.com/ONLYOFFICE/onlyoffice-nuxeo/releases) page: version 3.2.0 for Nuxeo 2025, version 3.0.0 for Nuxeo LTS 2021 and LTS 2023. Then install it:

```sh
nuxeoctl mp-install /path/to/onlyoffice-nuxeo-package-x.x.zip
```

## Configuring ONLYOFFICE addon package for Nuxeo

You can configure the package in the Nuxeo interface or in the `nuxeo.conf` file.

In the Nuxeo interface, go to **Administration -> ONLYOFFICE Settings** and specify the following parameters:

- **Document Editing Service address**. The URL of the installed ONLYOFFICE Docs.
- **Secret key**. The JWT secret key. Leave blank to disable JWT.
- **Authorization header**. The JWT header name. Leave blank to use the default **Authorization** header.

The optional **Advanced server settings** block is needed only when Nuxeo and ONLYOFFICE Docs cannot reach each other at their public addresses, for example, inside a Docker network. Leave the fields blank to use the public addresses.

- **ONLYOFFICE Docs address for internal requests from the server**. The ONLYOFFICE Docs address that the Nuxeo server uses for its own requests, for example, `http://documentserver-internal/`.
- **Server address for internal requests from ONLYOFFICE Docs**. The Nuxeo address that ONLYOFFICE Docs uses to download documents and send the callback, for example, `http://nuxeo-internal:8080/`. Specify it without the `/nuxeo` path, which the package appends.

Settings saved on this page are stored in the `nxserver/config/onlyoffice.properties` file.

To use the configuration file, open the [nuxeo.conf](https://doc.nuxeo.com/nxdoc/configuration-parameters-index-nuxeoconf/) file and enter the name of the server with ONLYOFFICE Docs installed:

``` ini
onlyoffice.url=http://documentserver/
```

where the **documentserver** is the name of the server with **ONLYOFFICE Docs** installed. The address must be accessible from both the user's browser and the Nuxeo server. The Nuxeo server address must also be accessible from **ONLYOFFICE Docs** for correct work. You can also [register](https://www.onlyoffice.com/signup?from=api) for ONLYOFFICE Docs Connect and use the ONLYOFFICE Docs address it provides.

Starting from version 7.2, JWT is enabled by default and the secret key is generated automatically to restrict access to ONLYOFFICE Docs and for security reasons and data integrity. Specify your own secret key on the **ONLYOFFICE Settings** page or by adding the **onlyoffice.security.key=yoursecret** line to the `nuxeo.conf` file. In the ONLYOFFICE Docs [config file](../../additional-api/signature/signature.md), specify the same secret key and enable the validation.

To use a JWT header other than **Authorization**, specify its name on the **ONLYOFFICE Settings** page or in the optional **onlyoffice.security.header** parameter of the `nuxeo.conf` file, and set the same header in ONLYOFFICE Docs.

If Nuxeo and ONLYOFFICE Docs must reach each other at addresses other than the public ones, add the internal addresses to the `nuxeo.conf` file:

``` ini
onlyoffice.innerUrl=http://documentserver-internal/
onlyoffice.productInnerUrl=http://nuxeo-internal:8080/
```

where `onlyoffice.innerUrl` is the ONLYOFFICE Docs address used by the Nuxeo server, and `onlyoffice.productInnerUrl` is the Nuxeo address used by ONLYOFFICE Docs, without the `/nuxeo` path.

:::note
In version 3.0.0 of the package, Nuxeo responds to the default **Authorization** header with the 401 error. Specify a custom header, for example, **AuthorizationJwt**, in both the package settings and ONLYOFFICE Docs.
:::

## Compiling ONLYOFFICE addon package for Nuxeo

To build Nuxeo package, the following steps must be performed for Ubuntu:

1. Java 21 is necessary for the successful build. If you do not have it installed, use the following commands to install **OpenJDK 21**:

   ``` sh
   sudo apt-get update
   sudo apt-get install openjdk-21-jdk
   ```

2. Install **Maven** 3.8.6 or later. Installation process is described [here](https://maven.apache.org/install.html).

   Some Nuxeo artifacts are downloaded from the `maven-private` repository at packages.nuxeo.com, so add your Nuxeo credentials for it to `~/.m2/settings.xml`.

3. Download the ONLYOFFICE addon package for Nuxeo source code:

   ``` sh
   git clone https://github.com/onlyoffice/onlyoffice-nuxeo.git
   ```

4. Compile ONLYOFFICE addon package for Nuxeo:

   ``` sh
   cd onlyoffice-nuxeo/
   mvn clean install
   ```

5. Built package is located here `./onlyoffice-nuxeo-package/target/onlyoffice-nuxeo-package-x.x.zip`.

## How it works

The ONLYOFFICE integration follows the API documented [here](../basic-concepts.md).

### Create a new file

1. Open the target workspace/folder.
2. Click Create new (ONLYOFFICE icon).
3. Choose Document / Spreadsheet / Presentation, name it, and confirm.
4. The editor opens - start working immediately.

### Open an existing file

1. Locate your file in Nuxeo.
2. Click **Open with ONLYOFFICE** (or the editor icon).
3. The file opens in the embedded editor for viewing or editing (per your permissions).

### Auto-save and versioning

Changes are sent back to Nuxeo; Nuxeo handles repository updates/versioning.

Download the ONLYOFFICE addon package for Nuxeo [here](https://github.com/ONLYOFFICE/onlyoffice-nuxeo).
