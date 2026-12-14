After you've set up Home Assistant, you can remove the Home Assistant Installer from your computer. Your Home Assistant keeps working.
The Home Assistant images that the installer downloaded are already gone, because the installer deletes them when it closes.
If you want to keep the installer for later, for example to set up another system, you can skip this.

{% tabbed_block %}

- title: Windows
  content: |

    1. Go to **Settings** > **Apps** > **Installed apps**.
    2. Next to **Home Assistant Installer**, select the three dots {% icon "mdi:dots-horizontal" %} > **Uninstall**, and confirm with **Uninstall**.
       - On Windows 10, go to **Settings** > **Apps** > **Apps & features** instead. Select **Home Assistant Installer**, then select **Uninstall** twice.
       - Result: The uninstall window of the Home Assistant Installer opens.
    3. Optional: To also remove the settings of the installer, select **Delete the application data**.
    4. Select **Uninstall**.
       - Result: The installer is removed.

- title: macOS
  content: |

    1. In the **Finder**, open the **Applications** folder.
    2. Drag the `Home Assistant Installer.app` file to the **Trash**.
       - Don't remove `Home Assistant.app`. That's the Home Assistant Companion app, which you use to control your home.
       - Result: The installer is removed.

- title: Linux
  content: |

    1. In the **Files** app, go to the folder where you saved the `.AppImage` file.
       - Unless you moved it, it's in your **Downloads** folder.
    2. Right-click the file and select **Move to Trash**.
       - Result: The installer is removed.

{% endtabbed_block %}
