export type SocialLink = {
  id: string;
  label: string;
  handle: string;
  url: string;
};

export const socials: SocialLink[] = [
  {
    id: "instagram",
    label: "اینستاگرام",
    handle: "@myrozaan",
    url: "https://instagram.com/myrozaan",
  },
  { id: "telegram", label: "تلگرام", handle: "@myrozaan", url: "https://t.me/myrozaan" },
  { id: "bale", label: "بله", handle: "@myrozaan", url: "https://ble.ir/myrozaan" },
  {
    id: "linkedin",
    label: "لینکدین",
    handle: "ROZAAN",
    url: "https://linkedin.com/company/myrozaan",
  },
];

export const order = {
  primaryHandle: "@rozaan_support",
  primaryUrl: "https://t.me/rozaan_support",
};

export const getSocialLinks = () => socials;
export const getOrderContact = () => order;
