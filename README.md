# My Launcher Downloads

A small static download site for a Windows (`.exe`) Minecraft launcher. The page uses a CSS-drawn block landscape and has no build step or runtime dependencies.

## Add a launcher version

1. Create a GitHub Release in this repository and attach the launcher's `.exe` file to it. This keeps large installer files out of the website source.
2. Copy the download URL for the release asset.
3. Add an entry to `downloads.json`:

```json
{
  "releases": [
    {
      "version": "1.0.0",
      "date": "2027-01-01",
      "url": "https://github.com/ER00R210/minecraft-launcher-downloads/releases/download/v1.0.0/YourLauncher.exe",
      "notes": "First release"
    }
  ]
}
```

Add more entries to offer more versions. The first entry is selected by default. The page only enables downloads with an `http` or `https` URL.

## Publish the site

In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**. The workflow deploys the site when changes are pushed to `main`. Once Pages is enabled, the public site URL appears in the Pages settings and in the deployment workflow.

## Customize

Edit the page title and copy in `index.html`; visual styles are in `styles.css`. The website is an independent fan project and is not affiliated with Mojang or Microsoft.
