- title: KVM (virt-install)
  content: |

    ```bash
    virt-install --name haos --description "Home Assistant OS" --os-variant=generic --ram=4096 --vcpus=2 --disk <PATH TO QCOW2 FILE>,bus=scsi --controller type=scsi,model=virtio-scsi --import --graphics none --boot uefi,firmware.feature0.name=secure-boot,firmware.feature0.enabled=no
    ```

    {% icon "mdi:alert-outline" %} If you have a USB
    dongle to attach, you need to add the option `--hostdev busID.deviceId`. You can
    discover these IDs via the `lsusb` command. As example, if `lsusb` output is:

    ```bash
       Bus 004 Device 001: ID 1d6b:0003 Linux Foundation 3.0 root hub
       Bus 003 Device 004: ID 30c9:0052 Luxvisions Innotech Limited Integrated RGB Camera
       Bus 003 Device 003: ID 1a86:55d4 QinHeng Electronics SONOFF Zigbee 3.0 USB Dongle Plus V2
       Bus 003 Device 002: ID 06cb:00fc Synaptics, Inc.
       Bus 003 Device 005: ID 8087:0033 Intel Corp.
       Bus 003 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub
       Bus 002 Device 001: ID 1d6b:0003 Linux Foundation 3.0 root hub
       Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub
    ```

    You can recognize the Sonoff dongle at `Bus 003 Device 003`. So the command to install the VM will become:

    ```bash
    virt-install --name haos --description "Home Assistant OS" --os-variant=generic --ram=4096 --vcpus=2 --disk <PATH TO QCOW2 FILE>,bus=scsi --controller type=scsi,model=virtio-scsi --import --graphics none --boot uefi,firmware.feature0.name=secure-boot,firmware.feature0.enabled=no --hostdev 003.003
    ```

    Note that this configuration (bus 003, device 003) is just an example, your dongle could be on another bus and/or with another device ID.
    Please check the correct IDs of your USB dongle with `lsusb`.
