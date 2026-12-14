export const CATEGORIES = [
  "Classic Pizzas", "Vegetarian Pizzas", "Meat Lovers", "Specialty / Gourmet Pizzas", "Sides & Appetizers", "Beverages & Desserts",
];
export const LOCATIONS = ["Downtown", "Riverside", "Old Town", "University Area", "Suburbs"];
const U = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;
export const FALLBACK_ITEMS = [
  { id: "demo-1", itemName: "Wood-Fired Margherita", category: "Classic Pizzas", price: 12.99, location: "Downtown", description: "San Marzano tomato, fior di latte and basil on a 48-hour dough.", images: [U("photo-1574071318508-1cdbab80d002")], vendor: { name: "Demo Trattoria", subscriptionPlan: "premium" } },
  { id: "demo-2", itemName: "Garden Verde", category: "Vegetarian Pizzas", price: 14.49, location: "Riverside", description: "Grilled zucchini, pesto swirl, cherry tomatoes and mozzarella.", images: [U("photo-1513104890138-7c749659a591")], vendor: { name: "Demo Trattoria" } },
  { id: "demo-3", itemName: "Smoked Pepperoni Beast", category: "Meat Lovers", price: 17.99, location: "Downtown", description: "Double pepperoni, smoked scamorza and a chili-honey drizzle.", images: [U("photo-1565299624946-b28f40a0ae38")], vendor: { name: "Demo Trattoria" } },
  { id: "demo-4", itemName: "Truffle Funghi", category: "Specialty / Gourmet Pizzas", price: 19.99, location: "Old Town", description: "Wild mushrooms, truffle cream, thyme and aged parmesan.", images: [U("photo-1593560708920-61dd98c46a4e")], vendor: { name: "Demo Trattoria", subscriptionPlan: "premium" } },
  { id: "demo-5", itemName: "Garlic Knots & Dip", category: "Sides & Appetizers", price: 6.49, location: "Riverside", description: "Buttery garlic knots with a warm marinara dip.", images: [U("photo-1571407970349-bc81e7e96d47")], vendor: { name: "Green Slice Co." } },
  { id: "demo-6", itemName: "Tiramisu Cup", category: "Beverages & Desserts", price: 7.99, location: "Old Town", description: "Espresso-soaked layers, mascarpone and cocoa dust.", images: [U("photo-1571115177098-24ec42ed204d")], vendor: { name: "Demo Trattoria" } },
];
export const HERO_IMG = U("photo-1513104890138-7c749659a591");
