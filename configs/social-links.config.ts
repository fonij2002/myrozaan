export type SocialLinkConfig = {
  label: string;
  href: string;
  icon: "telegram" | "bale" | "instagram";
};

export const socialLinksConfig: SocialLinkConfig[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/myrozaan",
    icon: "instagram",
  },
  {
    label: "Telegram",
    href: "https://t.me/myrozaan",
    icon: "telegram",
  },
  {
    label: "Bale",
    href: "https://ble.ir/myrozaan",
    icon: "bale",
  },
];
