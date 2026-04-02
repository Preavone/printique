import productTshirt from "@/assets/product-tshirt.jpg";
import productMug from "@/assets/product-mug.jpg";
import productFrame from "@/assets/product-frame.jpg";
import productHoodie from "@/assets/product-hoodie.jpg";
import productKeychain from "@/assets/product-keychain.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  occasion: string;
  trending: boolean;
  description: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Custom Birthday T-Shirt",
    price: 799,
    image: productTshirt,
    category: "T-shirt",
    occasion: "Birthday",
    trending: true,
    description: "Celebrate birthdays with a personalized tee featuring your favorite photos and custom designs.",
  },
  {
    id: "2",
    name: "Couple Photo Mug",
    price: 499,
    image: productMug,
    category: "Mug",
    occasion: "Love",
    trending: true,
    description: "A beautiful ceramic mug printed with your cherished couple moments.",
  },
  {
    id: "3",
    name: "Memory Photo Frame",
    price: 999,
    image: productFrame,
    category: "Frame",
    occasion: "Anniversary",
    trending: true,
    description: "Elegant frame to preserve your most precious memories in stunning print quality.",
  },
  {
    id: "4",
    name: "Personalized Hoodie",
    price: 1499,
    image: productHoodie,
    category: "Hoodie",
    occasion: "Custom",
    trending: true,
    description: "Premium quality hoodie with your custom design printed in vibrant colors.",
  },
  {
    id: "5",
    name: "Memory Keychain",
    price: 299,
    image: productKeychain,
    category: "Keychain",
    occasion: "Friendship",
    trending: true,
    description: "Carry your memories everywhere with this elegant engraved keychain.",
  },
  {
    id: "6",
    name: "Festival Special Tee",
    price: 699,
    image: productTshirt,
    category: "T-shirt",
    occasion: "Festivals",
    trending: false,
    description: "Festive designs for every celebration, customized with your photos.",
  },
  {
    id: "7",
    name: "Friendship Mug Set",
    price: 899,
    image: productMug,
    category: "Mug",
    occasion: "Friendship",
    trending: false,
    description: "Matching mugs for best friends, personalized with your shared memories.",
  },
  {
    id: "8",
    name: "Anniversary Frame",
    price: 1299,
    image: productFrame,
    category: "Frame",
    occasion: "Anniversary",
    trending: false,
    description: "Mark your milestones with a premium anniversary photo frame.",
  },
];
