import { collections } from "./collections";

export type ScentProfile = {
  id: string;
  name: string;
  mood: string;
  color: string;
  image: string;
};

export const scentProfiles: ScentProfile[] = collections[0].products.map((p) => ({
  id: p.id,
  name: p.name,
  mood: p.mood,
  color: p.color,
  image: p.image,
}));

export const getScentProfiles = () => scentProfiles;
