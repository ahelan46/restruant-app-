const fs = require('fs');

const baseDishes = [
  { name: "Hyderabadi Chicken Biryani", category: "Biryani", price: 220, type: "Non-Veg", prepTime: "20 min", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop" },
  { name: "Mutton Dum Biryani", category: "Biryani", price: 350, type: "Non-Veg", prepTime: "25 min", img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600&auto=format&fit=crop" },
  { name: "Paneer Tikka Biryani", category: "Biryani", price: 200, type: "Veg", prepTime: "20 min", img: "https://images.unsplash.com/photo-1589302168068-964664d93cb0?q=80&w=600&auto=format&fit=crop" },
  { name: "Prawn Biryani", category: "Biryani", price: 400, type: "Non-Veg", prepTime: "30 min", img: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=600&auto=format&fit=crop" },
  { name: "Egg Biryani", category: "Biryani", price: 180, type: "Egg", prepTime: "15 min", img: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=600&auto=format&fit=crop" },
  
  { name: "Crispy Masala Dosa", category: "South Indian", price: 70, type: "Veg", prepTime: "10 min", img: "https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?q=80&w=600&auto=format&fit=crop" },
  { name: "Steamed Idli Sambar", category: "South Indian", price: 50, type: "Veg", prepTime: "5 min", img: "https://images.unsplash.com/photo-1589301773012-8cb14e082878?q=80&w=600&auto=format&fit=crop" },
  { name: "Medu Vada", category: "South Indian", price: 60, type: "Veg", prepTime: "10 min", img: "https://images.unsplash.com/photo-1626082895617-2c638e41bf16?q=80&w=600&auto=format&fit=crop" },
  { name: "Onion Uttapam", category: "South Indian", price: 80, type: "Veg", prepTime: "12 min", img: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=600&auto=format&fit=crop" },
  { name: "Mysore Bonda", category: "South Indian", price: 65, type: "Veg", prepTime: "10 min", img: "https://images.unsplash.com/photo-1605333396914-23eb53620952?q=80&w=600&auto=format&fit=crop" },

  { name: "Classic Margherita Pizza", category: "Pizza", price: 250, type: "Veg", prepTime: "15 min", img: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=600&auto=format&fit=crop" },
  { name: "Pepperoni Pizza", category: "Pizza", price: 350, type: "Non-Veg", prepTime: "20 min", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=600&auto=format&fit=crop" },
  { name: "BBQ Chicken Pizza", category: "Pizza", price: 380, type: "Non-Veg", prepTime: "20 min", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop" },
  { name: "Farmhouse Veg Pizza", category: "Pizza", price: 300, type: "Veg", prepTime: "15 min", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600&auto=format&fit=crop" },
  { name: "Cheese Burst Pizza", category: "Pizza", price: 400, type: "Veg", prepTime: "25 min", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop" },

  { name: "Classic Aloo Tikki Burger", category: "Burgers", price: 90, type: "Veg", prepTime: "10 min", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop" },
  { name: "Chicken Zinger Burger", category: "Burgers", price: 150, type: "Non-Veg", prepTime: "12 min", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop" },
  { name: "Mutton Whopper", category: "Burgers", price: 250, type: "Non-Veg", prepTime: "15 min", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=600&auto=format&fit=crop" },
  { name: "Double Cheese Burger", category: "Burgers", price: 180, type: "Veg", prepTime: "12 min", img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=600&auto=format&fit=crop" },
  { name: "Fish Fillet Burger", category: "Burgers", price: 200, type: "Non-Veg", prepTime: "15 min", img: "https://images.unsplash.com/photo-1598182198871-d3f4ab4fd181?q=80&w=600&auto=format&fit=crop" },

  { name: "Chilled Coca Cola", category: "Beverages", price: 40, type: "Veg", prepTime: "2 min", img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop" },
  { name: "Fresh Lime Soda", category: "Beverages", price: 60, type: "Veg", prepTime: "5 min", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop" },
  { name: "Mango Lassi", category: "Beverages", price: 80, type: "Veg", prepTime: "5 min", img: "https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=600&auto=format&fit=crop" },
  { name: "Cold Coffee", category: "Beverages", price: 120, type: "Veg", prepTime: "5 min", img: "https://images.unsplash.com/photo-1461023058943-0708e5f23a54?q=80&w=600&auto=format&fit=crop" },
  { name: "Mint Mojito", category: "Beverages", price: 150, type: "Veg", prepTime: "5 min", img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?q=80&w=600&auto=format&fit=crop" },

  { name: "Gulab Jamun", category: "Desserts", price: 60, type: "Veg", prepTime: "2 min", img: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8dd?q=80&w=600&auto=format&fit=crop" },
  { name: "Chocolate Brownie", category: "Desserts", price: 150, type: "Veg", prepTime: "5 min", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop" },
  { name: "Rasmalai", category: "Desserts", price: 90, type: "Veg", prepTime: "2 min", img: "https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?q=80&w=600&auto=format&fit=crop" },
  { name: "Vanilla Ice Cream", category: "Desserts", price: 80, type: "Veg", prepTime: "2 min", img: "https://images.unsplash.com/photo-1556525814-b287822cb58b?q=80&w=600&auto=format&fit=crop" },
  { name: "Tiramisu", category: "Desserts", price: 220, type: "Veg", prepTime: "5 min", img: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=600&auto=format&fit=crop" },

  { name: "Spicy Tandoori Chicken", category: "Starters", price: 350, type: "Non-Veg", prepTime: "25 min", img: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=600&auto=format&fit=crop" },
  { name: "Paneer Tikka", category: "Starters", price: 240, type: "Veg", prepTime: "20 min", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=600&auto=format&fit=crop" },
  { name: "Chicken 65", category: "Starters", price: 220, type: "Non-Veg", prepTime: "15 min", img: "https://images.unsplash.com/photo-1626804475297-41609ea004bc?q=80&w=600&auto=format&fit=crop" },
  { name: "Gobi Manchurian", category: "Starters", price: 160, type: "Veg", prepTime: "15 min", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=600&auto=format&fit=crop" },
  { name: "Chilli Fish", category: "Starters", price: 280, type: "Non-Veg", prepTime: "20 min", img: "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=600&auto=format&fit=crop" },

  { name: "Butter Chicken", category: "Main Course", price: 320, type: "Non-Veg", prepTime: "20 min", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=600&auto=format&fit=crop" },
  { name: "Palak Paneer", category: "Main Course", price: 240, type: "Veg", prepTime: "15 min", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=600&auto=format&fit=crop" },
  { name: "Mutton Rogan Josh", category: "Main Course", price: 400, type: "Non-Veg", prepTime: "25 min", img: "https://images.unsplash.com/photo-1582576163090-09d3b6f8a969?q=80&w=600&auto=format&fit=crop" },
  { name: "Dal Makhani", category: "Main Course", price: 180, type: "Veg", prepTime: "20 min", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=600&auto=format&fit=crop" },
  { name: "Garlic Butter Naan", category: "Main Course", price: 50, type: "Veg", prepTime: "5 min", img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=600&auto=format&fit=crop" }
];

const variants = [
  "Special", "Extra Spicy", "Jumbo", "Mini", "Premium", "Classic", "Deluxe", 
  "Royal", "Supreme", "Chef's Special", "Signature", "Authentic", "Ultimate"
];

let generatedDishes = [];
let idCounter = 1;

// First add the base 40 dishes
for (let dish of baseDishes) {
  generatedDishes.push({
    id: idCounter++,
    name: dish.name,
    category: dish.category,
    price: dish.price,
    type: dish.type,
    status: "Available",
    stock: 50,
    prepTime: dish.prepTime,
    img: dish.img
  });
}

// Generate the remaining 460 dishes
let variantIdx = 0;
while (generatedDishes.length < 500) {
  for (let dish of baseDishes) {
    if (generatedDishes.length >= 500) break;
    const variant = variants[variantIdx % variants.length];
    
    // Slight price variation
    const priceMod = (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 20);
    
    generatedDishes.push({
      id: idCounter++,
      name: `${variant} ${dish.name}`,
      category: dish.category,
      price: dish.price + priceMod + (variant === "Premium" ? 100 : 0),
      type: dish.type,
      status: "Available",
      stock: 50,
      prepTime: dish.prepTime,
      img: dish.img
    });
  }
  variantIdx++;
}

const content = `export const mockDishes = ${JSON.stringify(generatedDishes, null, 2)};`;

fs.writeFileSync('D:\\Desktop\\back\\restnew - Copy\\Pinesphere-POS-System\\client\\app\\lib\\mockDishes.ts', content);
console.log("Successfully generated 500 dishes.");
