# Shader Launcher Downloads

A small static download site for Shader Launcher, a Windows (`.exe`) Minecraft launcher. The scenic background image is stored in `assets/world-valley.avif`; the site has no build step or runtime dependencies.

## Published version

Version **2.0** is available as a Windows x64 installer in the [v2.0 GitHub Release](https://github.com/ER00R210/minecraft-launcher-downloads/releases/tag/v2.0). The download page reads its version list from `downloads.json`.

## Install and Java troubleshooting

The `.exe` is a Windows 10/11 64-bit launcher installer; it does not include Minecraft. Download it from the version selector, open it from your Downloads folder, and follow the installer prompts.

If a game fails to start because Java is missing, the site links to the official [Eclipse Temurin Java 25 (LTS) downloads](https://adoptium.net/temurin/releases/?version=25). Choose Windows, x64, and the `.msi` installer. Java 25 is not compatible with every Minecraft version; older game versions may need Java 8, 17, or 21. Check the game's Java requirement if installing Java 25 does not resolve the error.

## Add another version

1. Create a GitHub Release in this repository and attach the launcher's `.exe` file to it. This keeps large installer files out of the website source.
2. Copy the download URL for the release asset.
3. Add an entry to `downloads.json`:

```json
{
  "releases": [
    {
      "version": "2.1",
      "date": "2027-02-01",
      "url": "https://github.com/ER00R210/minecraft-launcher-downloads/releases/download/v2.1/YourLauncher.exe",
      "notes": "What's new in this version"
    }
  ]
}
```

Keep the newest version first; it is selected by default. The page only enables downloads with an `http` or `https` URL.

## Publish the site

In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**. The workflow deploys the site when changes are pushed to `main`. Once Pages is enabled, the public site URL appears in the Pages settings and in the deployment workflow.

## Customize

Edit the page title and copy in `index.html`; visual styles are in `styles.css`. Replace `assets/world-valley.avif` to change the background image. The website is an independent fan project and is not affiliated with Mojang or Microsoft.
