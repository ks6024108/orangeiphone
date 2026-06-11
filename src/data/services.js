import {
  Smartphone,
  Battery,
  PlugZap,
  Camera,
  Droplets,
  Tablet,
  Monitor,
  Keyboard,
  Cpu,
  Watch,
  Download,
  Database,
  ScanFace,
  Stethoscope,
} from "lucide-react";

export const serviceCategories = [
  {
    title: "iPhone Repairs",
    services: [
      {
        title: "Screen Replacement",
        icon: Smartphone,
      },
      {
        title: "Battery Replacement",
        icon: Battery,
      },
      {
        title: "Charging Issue Repair",
        icon: PlugZap,
      },
      {
        title: "Camera Repair",
        icon: Camera,
      },
      {
        title: "Water Damage Repair",
        icon: Droplets,
      },
    ],
  },

  {
    title: "iPad Repairs",
    services: [
      {
        title: "Screen & Battery Repair",
        icon: Tablet,
      },
    ],
  },

  {
    title: "MacBook Repairs",
    services: [
      {
        title: "Screen Replacement",
        icon: Monitor,
      },
      {
        title: "Keyboard Repair",
        icon: Keyboard,
      },
      {
        title: "Motherboard Repair",
        icon: Cpu,
      },
    ],
  },

  {
    title: "Apple Watch Repairs",
    services: [
      {
        title: "Apple Watch Repair",
        icon: Watch,
      },
    ],
  },

  {
    title: "Software & Data Services",
    services: [
      {
        title: "Software Installation",
        icon: Download,
      },
      {
        title: "Data Recovery & Backup",
        icon: Database,
      },
      {
        title: "Face ID & Touch ID Repair",
        icon: ScanFace,
      },
      {
        title: "Diagnostics & Troubleshooting",
        icon: Stethoscope,
      },
    ],
  },
];
