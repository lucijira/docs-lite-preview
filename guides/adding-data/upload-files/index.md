# How to upload your data

> Different methods for uploading map data files to MapTiler.

If you have any existing files that you want to use in a map, then the first step is to get them into your MapTiler account. There are several ways to do it, so you can select the best one for your needs.

> [!NOTE]
> You can only upload files in [supported formats and sizes](/guides/adding-data/upload-formats-and-limits/). These limitations apply to all options described on this page.

## Visual interface

The easiest way is to upload your files right in your MapTiler account. It's the best option if you're only uploading a few files and don't need any kind of automation.

Uploaded files always go to a [project](/guides/getting-started/projects/), so open the project where you want the data first. Then click **Add** > **Upload**.

## Upload API & CLI tool

The [Upload API](/cloud/admin-api/tileset_ingest/) is a Service API that you can use through our [CLI tool](https://github.com/maptiler/maptiler-cloud-cli). This makes it possible to integrate the upload process into your pipeline and automate it. See the complete guide 👉 [How to upload your data using API & CLI](/guides/map-tiling-hosting/data-hosting/how-to-upload-mbtiles-or-geopackage-into-maptiler-cloud-using-api/).

## Upload JS library

The [Upload JS library](/upload-js/) is a helper library which you can use in your JavaScript/TypeScript projects. It's faster and more convenient to use than the CLI, and also offers extra features such as detailed progress reporting and multipart upload.

- [Overview and how to use](/upload-js/)
- [Reference](/upload-js/api/)
- [GitHub](https://github.com/maptiler/maptiler-upload-js/)

## MapTiler Engine

[MapTiler Engine](/guides/on-prem/engine/) can upload your files quickly and easily, so if you have it installed, it might be quite convenient to use for this purpose: 

1. Open MapTiler Engine and use the three-dot options button on the first screen.
2. Select **Upload to cloud** and follow the steps on screen.

![Upload files with MapTiler Engine](/guides/map-tiling-hosting/data-processing/intelligent-workflows/Engine-home-upload-to-cloud.png){width="1120" height="684"}

As an alternative, you can use the [CLI Upload utility](/engine/map-hosting/), included in some paid Engine plans (see [Engine pricing](https://www.maptiler.com/engine/pricing/)).
