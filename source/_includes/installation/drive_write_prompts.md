To write to a drive, the Home Assistant Installer needs administrator access on your computer.
On Windows, the installer asks for it before it lists the drives. On macOS and Linux, your computer asks for your password when the installer starts writing.
What you see depends on your computer:

{% tabbed_block %}

- title: Windows
  content: |

    1. On the **Select your drive** screen, before any drives are listed, select **Restart as administrator**.
    2. When Windows asks whether the app may make changes to your device, select **Yes**.
       - Result: The installer opens again on the same step, with your choices kept.
    3. After the installer has written the drive, Windows might offer to format it. Select **Cancel**.

- title: macOS
  content: |

    1. When your Mac asks for the password of an administrator, enter it.
    2. The first time the installer writes to an SD card or USB drive, macOS asks whether it may access removable volumes. Select **Allow**.
       - If you selected **Don't Allow**, refer to [macOS blocked access to the drive](/installation/troubleshooting/#symptom-macos-blocked-access-to-the-drive).
    3. After the installer has written the drive, macOS might show a message that it can't read the disk. Select **Eject**, not **Initialize**.

- title: Linux
  content: |

    1. When your desktop asks for your password, enter it.
       - The prompt needs a desktop that can show password prompts, like the standard desktop of Ubuntu, Debian, or Fedora.
       - If no prompt appears, refer to [The Home Assistant Installer doesn't ask for your password on Linux](/installation/troubleshooting/#symptom-the-home-assistant-installer-doesnt-ask-for-your-password-on-linux).

{% endtabbed_block %}
