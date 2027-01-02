// Copy and data of the Home Assistant Installer download page
// (src/pages/installer/). The requirements follow the installer's
// documentation (source/_includes/installation/getting_installer.md), and
// the systems follow the installation guides in source/installation/. Keep
// them in step. This page is the overview of the installer; the docs page,
// /installation/installer/, only covers getting, updating, and removing it.
import type { IconName } from "../../lib/icons";

export type PlatformId = "windows" | "macos" | "linux";

export interface Platform {
  id: PlatformId;
  name: string;
  icon: IconName;
  requirement: string;
  /** The main download first, by its key in installer_data.json. The
   *  others are packages, named by their format. */
  downloads: { key: string; label: string; format?: string }[];
}

export const platforms: Platform[] = [
  {
    id: "windows",
    name: "Windows",
    icon: "microsoft-windows",
    requirement: "Windows 10 or 11, with a 64-bit Intel or AMD processor",
    downloads: [{ key: "windows", label: "Download for Windows" }],
  },
  {
    id: "macos",
    name: "macOS",
    icon: "apple",
    requirement: "macOS 14.5 or newer, on Apple silicon or Intel",
    downloads: [{ key: "macos", label: "Download for macOS" }],
  },
  {
    id: "linux",
    name: "Linux",
    icon: "linux",
    requirement:
      "Ubuntu 22.04, Debian 12, or a maintained Fedora release, or newer, with a 64-bit Intel or AMD processor",
    downloads: [
      { key: "linux", label: "Download for Linux" },
      { key: "linux_deb", label: ".deb package", format: ".deb" },
      { key: "linux_rpm", label: ".rpm package", format: ".rpm" },
    ],
  },
];

export interface System {
  title: string;
  text: string;
  href: string;
  image: string;
}

// The systems the installer sets up, each with the guide people who come
// here for installation steps are looking for.
export const systems: System[] = [
  {
    title: "Raspberry Pi",
    text: "Write Home Assistant to an SD card or SSD for your Raspberry Pi.",
    href: "/installation/raspberrypi/",
    image: "/images/installation/hardware/raspberry-pi-5.svg",
  },
  {
    title: "Mini PC",
    text: "Install Home Assistant on a small computer, like an Intel NUC, or a PC you no longer use.",
    href: "/installation/mini-pc/",
    image: "/images/installation/hardware/mini-pc.svg",
  },
  {
    title: "ODROID",
    text: "Write Home Assistant to the eMMC module or SD card of your ODROID.",
    href: "/installation/odroid/",
    image: "/images/installation/hardware/odroid.svg",
  },
  {
    title: "Proxmox",
    text: "Let the installer create a virtual machine for Home Assistant on your Proxmox server.",
    href: "/installation/proxmox/",
    image: "/images/installation/hardware/proxmox-ve.svg",
  },
  {
    title: "Mac",
    text: "Run Home Assistant in a virtual machine on your Mac with Apple silicon.",
    href: "/installation/macos/",
    image: "/images/installation/macos.svg",
  },
  {
    title: "Home Assistant Green, Yellow, or Blue",
    text: "Reinstall Home Assistant on your Home Assistant hardware.",
    href: "/installation/ready-to-use/",
    image: "/images/installation/green.svg",
  },
];

export const steps = [
  {
    title: "Get your system ready",
    text: "Have the Raspberry Pi, mini PC, or server that will run Home Assistant at hand. The guide for your system lists what you need.",
  },
  {
    title: "Run the installer",
    text: "It asks where you want to run Home Assistant. Then it downloads the latest Home Assistant Operating System, checks it, and installs it for you.",
  },
  {
    title: "Open Home Assistant",
    text: "When Home Assistant is ready, the installer finds it on your network. Open it and start setting up your home.",
  },
];
