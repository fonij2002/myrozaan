export type Product = {
  id: string;
  name: string;
  nameEnglish: string;
  mood: string;
  color: string;
  image: string;
};

export type Collection = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  color: string;
  coverImage: string;
  products: Product[];
};

export const collections: Collection[] = [
  {
    id: "aghaz",
    name: "کالکشن آغاز",
    subtitle: "اولین فصل از رزان",
    description: "ترکیبی از لطافت پوست و رایحه‌ای که تا ساعت‌ها همراهت میمونه.",
    color: "var(--rozaan-rose)",
    coverImage: "/images/product/rose.jpg",
    products: [
      {
        id: "lavender",
        name: "لوندر",
        nameEnglish: "Lavender",
        mood: "آرام، ملایم و دلنشین",
        color: "var(--rozaan-lavender)",
        image: "/images/product/lavender.png",
      },
      {
        id: "jasmin",
        name: "یاسمن",
        nameEnglish: "Jasmin",
        mood: "لطیف و عاشقانه",
        color: "var(--rozaan-jasmin)",
        image: "/images/product/jasmin.png",
      },
      {
        id: "vanilla-strawberry",
        name: "وانیل‌توت‌فرنگی",
        nameEnglish: "Vanilla Strawberry",
        mood: "شیرین و سرزنده",
        color: "var(--rozaan-vanilla)",
        image: "/images/product/vanilla-strawberry.png",
      },
      {
        id: "caramel",
        name: "کارامل",
        nameEnglish: "Caramel",
        mood: "گرم و دنج",
        color: "var(--rozaan-caramel)",
        image: "/images/product/caramel.png",
      },
      {
        id: "lemon-mint",
        name: "لیمو‌نعنا",
        nameEnglish: "Lemon Mint",
        mood: "تازه و پرانرژی",
        color: "var(--rozaan-mint)",
        image: "/images/product/lemon-mint.png",
      },
    ],
  },
];

export const getCollections = () => collections;
