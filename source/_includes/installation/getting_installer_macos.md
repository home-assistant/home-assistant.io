To download, install, and start the Home Assistant Installer:

1. Go to the [releases of the Home Assistant Installer](https://github.com/home-assistant/installer/releases).
2. Under **Assets** of the newest release, download the file that ends in `_universal.dmg`.
3. Double-click the downloaded `.dmg` file.
   - Result: A window opens showing the `Home Assistant Installer.app` file and a shortcut to the **Applications** folder.
4. In that window, drag the `Home Assistant Installer.app` file onto the **Applications** folder shortcut.
   - Don't start the installer from this window. The installer can only update itself when it's in the **Applications** folder.
5. In the **Finder** sidebar, select the eject button next to **Home Assistant Installer**.
   - Result: The disk image is closed. You can delete the `.dmg` file.
6. In the **Finder**, open the **Applications** folder and double-click the `Home Assistant Installer.app` file.
   - Result: The installer opens on its welcome screen.
7. On macOS 15 or later, the first time you start the installer, macOS asks whether it may find devices on your local network. Select **Allow**.
   - The installer needs this to find your new Home Assistant.
   - If you selected **Don't Allow**, go to **System Settings** > **Privacy & Security** > **Local Network** and turn on **Home Assistant Installer**.
   - Result: Below **Let's go**, the installer lists the Home Assistant systems it finds on your network. You don't need to select one of them.
