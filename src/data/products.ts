export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
}

export const products: Product[] = [
  // Fruits & Vegetables
  {
    id: 1,
    name: "Fresh Red Apples",
    category: "Fruits & Vegetables",
    price: "₹180/kg",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 2,
    name: "Organic Bananas",
    category: "Fruits & Vegetables",
    price: "₹60/dozen",
    image: "https://images.unsplash.com/photo-1571771894821-ad990241274d?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    name: "Fresh Spinach",
    category: "Fruits & Vegetables",
    price: "₹30/bunch",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 4,
    name: "Ripe Tomatoes",
    category: "Fruits & Vegetables",
    price: "₹40/kg",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=400"
  },
  // Rice & Grains
  {
    id: 5,
    name: "Basmati Rice (Premium)",
    category: "Rice & Grains",
    price: "₹120/kg",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 6,
    name: "Whole Wheat Atta",
    category: "Rice & Grains",
    price: "₹45/kg",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 7,
    name: "Toor Dal",
    category: "Rice & Grains",
    price: "₹150/kg",
    image: "https://images.unsplash.com/photo-1547825407-2d060104b7f8?auto=format&fit=crop&q=80&w=400"
  },
  // Dairy Products
  {
    id: 8,
    name: "Fresh Milk",
    category: "Dairy Products",
    price: "₹30/500ml",
    image: "https://images.unsplash.com/photo-1550583724-125581cc258b?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 9,
    name: "Paneer (Cottage Cheese)",
    category: "Dairy Products",
    price: "₹100/200g",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 10,
    name: "Amul Butter",
    category: "Dairy Products",
    price: "₹55/100g",
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&q=80&w=400"
  },
  // Snacks & Beverages
  {
    id: 11,
    name: "Masala Chai Tea",
    category: "Snacks & Beverages",
    price: "₹150/250g",
    image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 12,
    name: "Potato Chips",
    category: "Snacks & Beverages",
    price: "₹20/pack",
    image: "https://images.unsplash.com/photo-1566478431370-72257e5994f7?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 13,
    name: "Cold Coffee",
    category: "Snacks & Beverages",
    price: "₹40/bottle",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400"
  }
];
