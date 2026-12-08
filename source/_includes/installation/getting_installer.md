The Home Assistant Installer runs on your computer, not on the {{ include.device }}.
It's available for Windows, macOS, and Linux.
It looks up the latest version of the {% term "Home Assistant Operating System" %} on `version.home-assistant.io`, downloads it from GitHub, and checks its signature with Sigstore, so your computer needs an internet connection.

Select the tab for your computer, then get the installer and start it.

{% tabbed_block %}

- title: Windows
  content: |

    Prerequisites:

    - A computer with Windows 10 or 11 and a 64-bit Intel or AMD processor.
    - The password of an administrator account on the computer. The installer needs administrator access when it writes to a drive.

    To add the Home Assistant Installer to your Windows computer and start it:

    1. Go to the [releases of the Home Assistant Installer](https://github.com/home-assistant/installer/releases).
    2. Under **Assets** of the newest release, download the file that ends in `_x64-setup.exe`.
    3. Double-click the downloaded `.exe` file.
       - If Smart App Control blocks the run, go to **Settings** > **Privacy & security** > **Windows Security** > **App & browser control**, select **Smart App Control settings** and turn it **Off**.
       - If Windows shows **Windows protected your PC**, select **More info**, then **Run anyway**.
       - Result: The setup of the Home Assistant Installer opens on its welcome screen. The setup adds the installer for your user account only, so it doesn't ask for an administrator password.
    4. Select **Next**.
    5. Keep the suggested folder and select **Install**.
       - If your computer doesn't have Microsoft Edge WebView2 yet, the setup downloads and installs it first.
    6. When the setup shows **Installation Complete**, select **Next**.
    7. On the last screen, select **Finish**.
       - To add a shortcut to your desktop, select **Create desktop shortcut** first.
       - Result: The Home Assistant Installer is in your **Start** menu.
    8. Open the **Start** menu and select **Home Assistant Installer**.
       - Result: The installer opens on its welcome screen.
    9. Select **Let's go**.
       - Below **Let's go**, the installer lists the Home Assistant systems it finds on your network. You don't need to select one of them. Selecting one only opens it in your browser.
       - When the installer writes to a drive, it asks to restart as administrator. Select **Restart as administrator**, then select **Yes** when Windows asks whether the app may make changes to your device. The installer opens again on the same step, with your choices kept.
       - After the installer has written a drive, Windows might offer to format it. Select **Cancel**.

- title: macOS
  content: |

    Prerequisites:

    - A Mac with macOS 14.5 or newer. The same installer works on Macs with Apple silicon and on Macs with an Intel processor.
    - The password of an administrator account on the Mac. The installer asks for it when it writes to a drive.

    To add the Home Assistant Installer to your Mac and start it:

    1. Go to the [releases of the Home Assistant Installer](https://github.com/home-assistant/installer/releases).
    2. Under **Assets** of the newest release, download the file that ends in `_universal.dmg`.
    3. Double-click the downloaded `.dmg` file.
       - Result: A window opens showing the `Home Assistant Installer.app` file and a shortcut to the **Applications** folder.
    4. In that window, drag the `Home Assistant Installer.app` file onto the **Applications** folder shortcut.
       - Don't start the installer from this window. The installer can only update itself when it's in the **Applications** folder.
    5. In the **Finder** sidebar, select the eject button next to **Home Assistant Installer**.
       - Result: The disk image is closed. You can delete the `.dmg` file.
    6. In the **Finder**, open the **Applications** folder and double-click the `Home Assistant Installer.app` file.
       - The first time you start the installer, macOS asks whether it may find devices on your local network. Select **Allow**. The installer needs this to find your new Home Assistant.
       - If you selected **Don't Allow**, go to **System Settings** > **Privacy & Security** > **Local Network** and turn on **Home Assistant Installer**.
       - Result: The installer opens on its welcome screen.
    7. Select **Let's go**.
       - Below **Let's go**, the installer lists the Home Assistant systems it finds on your network. You don't need to select one of them. Selecting one only opens it in your browser.
       - When the installer writes to a drive, your Mac asks for the password of an administrator. Enter it.
       - The first time the installer writes to an SD card or USB drive, macOS also asks whether it may access removable volumes. Select **Allow**. If you selected **Don't Allow**, refer to [macOS blocked access to the drive](/installation/troubleshooting/#symptom-macos-blocked-access-to-the-drive).
       - After the installer has written a drive, macOS might show a message that it can't read the disk. Select **Eject**, not **Initialize**.

- title: Linux
  content: |

    Prerequisites:

    - A computer with a 64-bit Intel or AMD processor and one of the following Linux distributions:
      - Ubuntu 22.04 or newer
      - Debian 12 or newer
      - A maintained Fedora release
    - You're signed in to a desktop that can show password prompts, like the standard desktop of Ubuntu, Debian, or Fedora. The installer asks for your password when it writes to a drive.

    On Linux, the installer comes as an AppImage: a single file that you can start without installing it. The releases page also has `.deb` and `.rpm` packages, but these steps use the AppImage.

    To download the Home Assistant Installer on Linux and start it:

    1. Go to the [releases of the Home Assistant Installer](https://github.com/home-assistant/installer/releases).
    2. Under **Assets** of the newest release, download the file that ends in `_amd64.AppImage`.
    3. Allow the file to run as a program.
       - In the **Files** app of Ubuntu, right-click the file, select **Properties**, and turn on **Executable as Program**.
       - Or open a terminal and enter `chmod +x ~/Downloads/Home.Assistant.Installer_*_amd64.AppImage`.
    4. Double-click the `.AppImage` file.
       - Or open a terminal and enter `~/Downloads/Home.Assistant.Installer_*_amd64.AppImage`.
       - Result: The installer opens on its welcome screen.
    5. Select **Let's go**.
       - Below **Let's go**, the installer lists the Home Assistant systems it finds on your network. You don't need to select one of them. Selecting one only opens it in your browser.

{% endtabbed_block %}

If you already have the installer, start it the same way, and select **Let's go**.
