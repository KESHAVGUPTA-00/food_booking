// High Quality Exact Image Mapping
const imgPizza = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400";
const imgBurger = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400";
const imgThali = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400";
const imgPaneer = "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400";
const imgDosa = "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400";
const imgSamosa = "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400";
const imgRice = "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400";
const imgDessert = "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400";
const imgDrinks = "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400";
const imgNoodles = "https://images.unsplash.com/photo-1612929633738-8ce294f50684?w=400";
const imgSoup = "https://images.unsplash.com/photo-1547592180-85f173990554?w=400";
const imgBread = "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400";
const FOOD_MENU = [
    { id: 1, name: "Special Poha & Chai", price: 45, category: "breakfast", rating: 4.8, prepTime: "5 mins", image: "https://wallpaperaccess.com/full/9559208.jpg" },
    { id: 2, name: "Crispy Samosa (2pcs)", price: 30, category: "breakfast", rating: 4.7, prepTime: "3 mins", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
    { id: 3, name: "Aloo Paratha with Butter", price: 60, category: "breakfast", rating: 4.9, prepTime: "8 mins", image: "https://img.freepik.com/premium-photo/aloo-paratha-with-butter-yogurt_1352368-292.jpg" },
    { id: 4, name: "South Indian Masala Dosa", price: 95, category: "breakfast", rating: 4.8, prepTime: "10 mins", image: "https://i.pinimg.com/736x/2a/c1/51/2ac15169850a766390adcba3a6d28eef.jpg" },
    { id: 5, name: "Steamed Idli Sambar (3pcs)", price: 60, category: "breakfast", rating: 4.6, prepTime: "5 mins", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80" },
    { id: 6, name: "Medu Vada (2pcs)", price: 50, category: "breakfast", rating: 4.5, prepTime: "5 mins", image: "https://tse4.mm.bing.net/th/id/OIP.gZZfO6_Z30uUP_tOTKwAJAHaEo?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 7, name: "Pav Bhaji", price: 110, category: "breakfast", rating: 4.9, prepTime: "12 mins", image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&q=80" },
    { id: 8, name: "Puri Sabzi", price: 70, category: "breakfast", rating: 4.4, prepTime: "10 mins", image: "https://thumbs.dreamstime.com/b/aloo-puri-potato-curry-fried-poori-popular-indian-breakfast-lunch-dinner-menu-aloo-sabzi-gravy-accompanied-fried-176030654.jpg" },
    { id: 9, name: "Paneer Paratha & Curd", price: 90, category: "breakfast", rating: 4.8, prepTime: "10 mins", image: "https://tse3.mm.bing.net/th/id/OIP.x0_yNCYl8ex9lklmx-IWrwHaG6?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 10, name: "Gobi Paratha", price: 70, category: "breakfast", rating: 4.5, prepTime: "10 mins", image: "https://dishpulse.com/wp-content/webp-express/webp-images/uploads/2025/03/GetPaidStock.com-67d83387b82ae.jpg.webp" },
    { id: 11, name: "Mix Veg Upma", price: 55, category: "breakfast", rating: 4.2, prepTime: "5 mins", image: "https://madhurasrecipe.com/wp-content/uploads/2020/10/Veg-Upma-585x488.jpg" },
    { id: 12, name: "Khamam Dhokla (4pcs)", price: 60, category: "breakfast", rating: 4.7, prepTime: "3 mins", image: "https://tse1.mm.bing.net/th/id/OIP.HmxxDyieNvQsBbScavUQlQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 13, name: "Mumbai Vada Pav (2pcs)", price: 50, category: "breakfast", rating: 4.9, prepTime: "5 mins", image: "https://tse3.mm.bing.net/th/id/OIP.pxNguc80JqcX0RK83g1m1gHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 14, name: "Misal Pav", price: 80, category: "breakfast", rating: 4.6, prepTime: "8 mins", image: "https://thumbs.dreamstime.com/b/misal-pav-buns-smeared-butter-served-spicy-sprouts-curry-trail-mixture-chopped-onions-chilli-lemons-bun-indian-starter-171494146.jpg" },
    { id: 15, name: "Sabudana Khichdi", price: 70, category: "breakfast", rating: 4.8, prepTime: "8 mins", image: "https://th.bing.com/th/id/R.9cdc3dab21144b840a5a74471434703b?rik=Hn6gCwGB5rXF6Q&riu=http%3a%2f%2fwww.alcofoods.com%2fcdn%2fshop%2farticles%2fSabudana_Khichdi.jpg%3fv%3d1697796642&ehk=IZzgjxxvKT0AXZ2jVzPX8rlozBdrRIsVd8Jz1vdb0kM%3d&risl=&pid=ImgRaw&r=0" },
    { id: 16, name: "Mysore Masala Dosa", price: 120, category: "breakfast", rating: 4.7, prepTime: "10 mins", image: "https://i.pinimg.com/originals/e8/dc/7f/e8dc7f0b59b8602ba30621dee3c6291c.jpg" },
    { id: 17, name: "Rava Dosa", price: 100, category: "breakfast", rating: 4.5, prepTime: "12 mins", image: "https://tse2.mm.bing.net/th/id/OIP.kg_wUp_0RBsoOcICnMEbpgHaJK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 18, name: "Onion Uttapam", price: 90, category: "breakfast", rating: 4.4, prepTime: "10 mins", image: "https://i.pinimg.com/736x/ce/50/ac/ce50acd3b597d85f2a92e4fedbebc95e.jpg" },
    { id: 19, name: "Methi Thepla (3pcs)", price: 60, category: "breakfast", rating: 4.6, prepTime: "5 mins", image: "https://i.ytimg.com/vi/iaiR4zMSEx4/maxresdefault.jpg" },
    { id: 20, name: "Pyaz Kachori (2pcs)", price: 60, category: "breakfast", rating: 4.8, prepTime: "5 mins", image: "https://tse4.mm.bing.net/th/id/OIP.0X6nuwZDLvLOd5qfydsrLAHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 21, name: "Dal Kachori & Aloo Sabzi", price: 55, category: "breakfast", rating: 4.7, prepTime: "5 mins", image: "https://i.ytimg.com/vi/Ml4lmeReAag/maxresdefault.jpg" },
    { id: 22, name: "Special Pav Bhaji", price: 110, category: "breakfast", rating: 4.9, prepTime: "10 mins", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&q=80" },
    { id: 23, name: "Khandvi", price: 70, category: "breakfast", rating: 4.3, prepTime: "5 mins", image: "https://i.ytimg.com/vi/vJTeouhZWqc/maxresdefault.jpg" },
    { id: 24, name: "Cheese Grilled Sandwich", price: 90, category: "breakfast", rating: 4.6, prepTime: "8 mins", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80" },
    { id: 25, name: "Bombay Veg Sandwich", price: 70, category: "breakfast", rating: 4.5, prepTime: "8 mins", image: "https://tse3.mm.bing.net/th/id/OIP.gq2Bn5QSEew92leNrPns-wHaJ4?r=0&w=600&h=800&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 26, name: "Bread Pakora (2pcs)", price: 50, category: "breakfast", rating: 4.4, prepTime: "5 mins", image: "https://i1.wp.com/vegecravings.com/wp-content/uploads/2016/12/bread-pakora-recipe-step-by-step-instructions.jpg?fit=2409%2C1798&quality=30&strip=all&ssl=1" },
    { id: 27, name: "Suji Ka Halwa", price: 60, category: "breakfast", rating: 4.7, prepTime: "10 mins", image: "https://tse1.explicit.bing.net/th/id/OIP.ExAPLzbLa2h9Hc5Roe3WFQHaE9?r=0&w=770&h=515&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 28, name: "Filter Coffee", price: 40, category: "breakfast", rating: 4.9, prepTime: "3 mins", image: "https://tse2.mm.bing.net/th/id/OIP.ehTtjC5a7tZMh5jVEzKWGwHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 29, name: "Masala Chai (Kulhad)", price: 25, category: "breakfast", rating: 5.0, prepTime: "3 mins", image: "https://www.shutterstock.com/image-photo/masala-tea-popularly-known-india-260nw-1706808052.jpg" },
    { id: 30, name: "Lassi (Sweet)", price: 50, category: "breakfast", rating: 4.8, prepTime: "2 mins", image: "https://tse2.mm.bing.net/th/id/OIP.huouNdYkiZL9r2FNqxINCgHaHa?r=0&w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 31, name: "Chaas (Buttermilk)", price: 30, category: "breakfast", rating: 4.6, prepTime: "2 mins", image: "https://images.unsplash.com/photo-1630409346699-79481a79db52?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnV0dGVybWlsa3xlbnwwfHwwfHx8MA%3D%3D" },
    { id: 32, name: "Mango Shake", price: 80, category: "breakfast", rating: 4.7, prepTime: "5 mins", image: "https://tse3.mm.bing.net/th/id/OIP.RhlUv31DHUUDZO1MneCGMQHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 33, name: "Cold Coffee with Ice Cream", price: 110, category: "breakfast", rating: 4.8, prepTime: "5 mins", image: "https://tse1.explicit.bing.net/th/id/OIP.pJmjTTZoO_j0ujl06k3J2gHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 34, name: "Fresh Fruit Bowl", price: 120, category: "breakfast", rating: 4.5, prepTime: "5 mins", image: "https://thumbs.dreamstime.com/b/colorful-mixed-fruit-bowl-close-up-close-up-glass-bowl-filled-assortment-succulent-fruits-display-healthy-314588266.jpg" },
    { id: 35, name: "Oats Chilla", price: 85, category: "breakfast", rating: 4.4, prepTime: "8 mins", image: "https://violarecipes.com/wp-content/uploads/2025/09/featured_image_oats_chilla-800x800.jpg" },

    { id: 36, name: "Deluxe Pure Veg Thali", price: 180, category: "lunch", rating: 4.9, prepTime: "12 mins", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80" },
    { id: 37, name: "Maharaja Special Thali", price: 280, category: "lunch", rating: 4.9, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80" },
    { id: 38, name: "Gujarati Thali", price: 220, category: "lunch", rating: 4.7, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80" },
    { id: 39, name: "South Indian Meals (Thali)", price: 160, category: "lunch", rating: 4.6, prepTime: "12 mins", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80" },
    { id: 40, name: "Dal Tadka", price: 120, category: "lunch", rating: 4.8, prepTime: "10 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 41, name: "Dal Makhani", price: 160, category: "lunch", rating: 4.9, prepTime: "12 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 42, name: "Dal Fry", price: 110, category: "lunch", rating: 4.5, prepTime: "10 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 43, name: "Pindi Chole", price: 140, category: "lunch", rating: 4.7, prepTime: "12 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 44, name: "Rajma Masala", price: 130, category: "lunch", rating: 4.8, prepTime: "10 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 45, name: "Kadhi Pakora", price: 120, category: "lunch", rating: 4.6, prepTime: "10 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 46, name: "Mix Veg Curry", price: 150, category: "lunch", rating: 4.5, prepTime: "12 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 47, name: "Aloo Gobi Dry", price: 130, category: "lunch", rating: 4.4, prepTime: "10 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 48, name: "Bhindi Masala", price: 140, category: "lunch", rating: 4.5, prepTime: "10 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 49, name: "Baingan Bharta", price: 150, category: "lunch", rating: 4.7, prepTime: "12 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 50, name: "Jeera Aloo", price: 110, category: "lunch", rating: 4.3, prepTime: "8 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 51, name: "Dum Aloo Kashmiri", price: 170, category: "lunch", rating: 4.8, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 52, name: "Malai Kofta", price: 210, category: "lunch", rating: 4.9, prepTime: "18 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 53, name: "Navratan Korma", price: 220, category: "lunch", rating: 4.7, prepTime: "18 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 54, name: "Mushroom Masala", price: 190, category: "lunch", rating: 4.6, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    { id: 55, name: "Paneer Butter Masala", price: 220, category: "lunch", rating: 4.9, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
    { id: 56, name: "Kadai Paneer", price: 210, category: "lunch", rating: 4.8, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
    { id: 57, name: "Palak Paneer", price: 200, category: "lunch", rating: 4.7, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
    { id: 58, name: "Shahi Paneer", price: 230, category: "lunch", rating: 4.9, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
    { id: 59, name: "Matar Paneer", price: 190, category: "lunch", rating: 4.6, prepTime: "12 mins", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
    { id: 60, name: "Paneer Bhurji", price: 220, category: "lunch", rating: 4.8, prepTime: "12 mins", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
    { id: 61, name: "Tandoori Roti (Butter)", price: 25, category: "lunch", rating: 4.5, prepTime: "5 mins", image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&q=80" },
    { id: 62, name: "Butter Naan", price: 45, category: "lunch", rating: 4.8, prepTime: "5 mins", image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&q=80" },
    { id: 63, name: "Garlic Naan", price: 60, category: "lunch", rating: 4.9, prepTime: "5 mins", image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&q=80" },
    { id: 64, name: "Lachha Paratha", price: 50, category: "lunch", rating: 4.7, prepTime: "8 mins", image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&q=80" },
    { id: 65, name: "Missi Roti", price: 40, category: "lunch", rating: 4.4, prepTime: "5 mins", image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&q=80" },
    { id: 66, name: "Steamed Rice", price: 90, category: "lunch", rating: 4.2, prepTime: "5 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },
    { id: 67, name: "Jeera Rice", price: 110, category: "lunch", rating: 4.6, prepTime: "5 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },
    { id: 68, name: "Veg Pulao", price: 140, category: "lunch", rating: 4.5, prepTime: "10 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },
    { id: 69, name: "Hyderabadi Veg Biryani", price: 210, category: "lunch", rating: 4.9, prepTime: "18 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },
    { id: 70, name: "Curd Rice", price: 120, category: "lunch", rating: 4.6, prepTime: "8 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },

    { id: 71, name: "Tomato Soup", price: 90, category: "dinner", rating: 4.6, prepTime: "10 mins", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80" },
    { id: 72, name: "Sweet Corn Veg Soup", price: 110, category: "dinner", rating: 4.7, prepTime: "10 mins", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80" },
    { id: 73, name: "Veg Manchow Soup", price: 120, category: "dinner", rating: 4.8, prepTime: "12 mins", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80" },
    { id: 74, name: "Hot & Sour Soup", price: 110, category: "dinner", rating: 4.5, prepTime: "10 mins", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80" },
    { id: 75, name: "Paneer Tikka (Dry)", price: 220, category: "dinner", rating: 4.9, prepTime: "18 mins", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
    { id: 76, name: "Mushroom Tikka", price: 210, category: "dinner", rating: 4.7, prepTime: "18 mins", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
    { id: 77, name: "Hara Bhara Kebab", price: 180, category: "dinner", rating: 4.6, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
    { id: 78, name: "Veg Seekh Kebab", price: 190, category: "dinner", rating: 4.5, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
    { id: 79, name: "Veg Manchurian Dry", price: 170, category: "dinner", rating: 4.7, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },
    { id: 80, name: "Veg Manchurian Gravy", price: 180, category: "dinner", rating: 4.8, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },
    { id: 81, name: "Chilli Paneer Dry", price: 210, category: "dinner", rating: 4.9, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },
    { id: 82, name: "Chilli Paneer Gravy", price: 220, category: "dinner", rating: 4.8, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },
    { id: 83, name: "Honey Chilli Potato", price: 160, category: "dinner", rating: 4.7, prepTime: "12 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },
    { id: 84, name: "Veg Fried Rice", price: 160, category: "dinner", rating: 4.6, prepTime: "12 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },
    { id: 85, name: "Hakka Noodles", price: 150, category: "dinner", rating: 4.8, prepTime: "12 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },
    { id: 86, name: "Chilli Garlic Noodles", price: 160, category: "dinner", rating: 4.7, prepTime: "12 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },
    { id: 87, name: "Farmhouse Pizza", price: 250, category: "dinner", rating: 4.7, prepTime: "20 mins", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80" },
    { id: 88, name: "Paneer Tikka Pizza", price: 290, category: "dinner", rating: 4.9, prepTime: "20 mins", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80" },
    { id: 89, name: "Margherita Pizza", price: 190, category: "dinner", rating: 4.5, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80" },
    { id: 90, name: "White Sauce Pasta", price: 210, category: "dinner", rating: 4.8, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },
    { id: 91, name: "Red Sauce Pasta", price: 190, category: "dinner", rating: 4.6, prepTime: "15 mins", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80" },
    { id: 92, name: "Cheese Burger", price: 120, category: "dinner", rating: 4.5, prepTime: "10 mins", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80" },
    { id: 93, name: "Veggie Supreme Burger", price: 140, category: "dinner", rating: 4.7, prepTime: "10 mins", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80" },
    { id: 94, name: "French Fries (Salted)", price: 90, category: "dinner", rating: 4.4, prepTime: "8 mins", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80" },
    { id: 95, name: "Peri Peri Fries", price: 110, category: "dinner", rating: 4.6, prepTime: "8 mins", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80" },
    { id: 96, name: "Royal Gulab Jamun (2pcs)", price: 60, category: "dinner", rating: 4.9, prepTime: "2 mins", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
    { id: 97, name: "Rasgulla (2pcs)", price: 50, category: "dinner", rating: 4.8, prepTime: "2 mins", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
    { id: 98, name: "Moong Dal Halwa", price: 90, category: "dinner", rating: 4.9, prepTime: "5 mins", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
    { id: 99, name: "Rabri Jalebi", price: 110, category: "dinner", rating: 4.8, prepTime: "5 mins", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
    { id: 100, name: "Kesar Pista Ice Cream", price: 70, category: "dinner", rating: 4.7, prepTime: "2 mins", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" },
    { id: 101, name: "Special Royal Falooda", price: 140, category: "dinner", rating: 4.8, prepTime: "8 mins", image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=400&q=80" },
    { id: 102, name: "Sizzling Brownie with Ice Cream", price: 180, category: "dinner", rating: 4.9, prepTime: "10 mins", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" }
];
const QUOTES = [
    "Craving something spicy? We've got you covered.",
    "Hungry? Let's fix that right now.",
    "Good food = Good mood. Let's order!",
    "Your favorite meal is just a click away.",
    "FoodStack: Fast, fresh, and fantastic."
];

let state = {
    user: JSON.parse(localStorage.getItem('fs_user')) || null,
    cart: JSON.parse(localStorage.getItem('fs_cart')) || [],
    wishlist: JSON.parse(localStorage.getItem('fs_wishlist')) || [],
    coupons: JSON.parse(localStorage.getItem('fs_coupons')) || [],
    currentView: 'all', 
    searchQuery: '',
    discountMultiplier: 1.0,
    lastSpin: localStorage.getItem('fs_lastspin') || 0
};

// Map Variable
let deliveryMap = null;

document.addEventListener('DOMContentLoaded', () => {
    checkAuth(); renderMenu(); updateCartUI(); updateWishlistBadge();
    
    document.getElementById('cart-drawer-toggle').onclick = () => document.getElementById('cart-drawer').classList.add('active');
    document.getElementById('close-drawer').onclick = () => document.getElementById('cart-drawer').classList.remove('active');
    document.getElementById('about-info-trigger').onclick = () => document.getElementById('about-modal').classList.add('active');
    document.getElementById('checkout-trigger').onclick = handleCheckout;
    document.getElementById('search-input').addEventListener('input', (e) => { state.searchQuery = e.target.value.toLowerCase().trim(); renderMenu(); });
    document.getElementById('auth-dashboard-toggle').onclick = () => {
        if(state.user) document.getElementById('dashboard-modal').classList.add('active');
        else document.getElementById('auth-modal').classList.add('active');
    };
});

function toggleAddressField() {
    const type = document.querySelector('input[name="order_type"]:checked').value;
    document.getElementById('delivery-address').style.display = type === 'delivery' ? 'block' : 'none';
}

function checkAuth() {
    if(state.user) {
        document.getElementById('user-greeting-section').style.display = 'block';
        document.getElementById('greeting-name').innerText = `Hi, ${state.user.name.split(' ')[0]}!`;
        document.getElementById('greeting-quote').innerText = QUOTES[Math.floor(Math.random() * QUOTES.length)];
        document.getElementById('dash-user-name').innerText = state.user.name;
        document.getElementById('dash-user-phone').innerText = "+91 " + state.user.phone;
        document.getElementById('dash-avatar-initials').innerText = state.user.name.charAt(0).toUpperCase();
        document.getElementById('logout-btn').style.display = 'flex';
        document.getElementById('checkout-btn-text').innerText = "Proceed to Pay";
    } else {
        document.getElementById('user-greeting-section').style.display = 'none';
        document.getElementById('checkout-btn-text').innerText = "Login to Pay";
    }
}

function handleAuthSubmit(e) {
    e.preventDefault();
    state.user = { 
        name: document.getElementById('auth-name').value, 
        phone: document.getElementById('auth-phone').value, 
        pref: document.getElementById('auth-food-pref').value 
    };
    localStorage.setItem('fs_user', JSON.stringify(state.user));
    document.getElementById('auth-modal').classList.remove('active');
    showToast("Account created successfully!");
    checkAuth();
}

function handleLogout() {
    state.user = null; localStorage.removeItem('fs_user');
    document.getElementById('dashboard-modal').classList.remove('active');
    showToast("Logged out."); checkAuth();
}

function renderMenu(containerId = 'food-grid', isWishlist = false) {
    const grid = document.getElementById(containerId);
    let itemsToRender = isWishlist ? FOOD_MENU.filter(item => state.wishlist.includes(item.id)) : FOOD_MENU.filter(item => {
        return (state.currentView === 'all' || item.category === state.currentView) && item.name.toLowerCase().includes(state.searchQuery);
    });

    if(itemsToRender.length === 0) { grid.innerHTML = "<p>No items found.</p>"; return; }

    grid.innerHTML = itemsToRender.map(item => `
        <div class="food-card">
            <div class="card-image-wrapper">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <div class="veg-badge"><i class="fa-solid fa-leaf"></i> PURE VEG</div>
                <i class="${state.wishlist.includes(item.id) ? 'fa-solid active' : 'fa-regular'} fa-heart wish-heart" onclick="toggleWishlist(${item.id})"></i>
            </div>
            <div class="card-body-content">
                <h3 class="food-name">${item.name}</h3>
                <div style="font-size: 0.8rem; color: #f59e0b; font-weight: 700;"><i class="fa-solid fa-star"></i> ${item.rating}</div>
                <div class="card-footer">
                    <span class="food-price">₹${item.price}</span>
                    <button class="add-cart-btn" onclick="addToCart(${item.id})">ADD</button>
                </div>
            </div>
        </div>`).join('');
}

function switchCategoryView(category, btnElem) {
    state.currentView = category;
    document.querySelectorAll('.cat-pill').forEach(btn => btn.classList.remove('active'));
    btnElem.classList.add('active');
    document.getElementById('current-view-heading').innerText = category === 'all' ? "Top picks for you" : category.toUpperCase();
    renderMenu();
}

function toggleWishlist(id) {
    if(state.wishlist.includes(id)) { state.wishlist = state.wishlist.filter(wId => wId !== id); showToast("Removed from wishlist"); } 
    else { state.wishlist.push(id); showToast("Added to wishlist ❤️"); }
    localStorage.setItem('fs_wishlist', JSON.stringify(state.wishlist));
    updateWishlistBadge(); renderMenu(); 
    if(document.getElementById('wishlist-modal').classList.contains('active')) renderMenu('wishlist-container', true);
}
function updateWishlistBadge() { document.getElementById('nav-wish-badge').innerText = state.wishlist.length; }
function openWishlistModal() { renderMenu('wishlist-container', true); document.getElementById('wishlist-modal').classList.add('active'); }

function addToCart(id) {
    const item = FOOD_MENU.find(f => f.id === id);
    const existing = state.cart.find(c => c.id === id);
    if (existing) existing.quantity += 1; else state.cart.push({ ...item, quantity: 1 });
    saveStateAndSync(); showToast(`Added ${item.name} to cart!`);
}

function updateQuantity(id, delta) {
    const index = state.cart.findIndex(c => c.id === id);
    if (index > -1) {
        state.cart[index].quantity += delta;
        if (state.cart[index].quantity <= 0) state.cart.splice(index, 1);
    }
    saveStateAndSync();
}

function saveStateAndSync() { localStorage.setItem('fs_cart', JSON.stringify(state.cart)); updateCartUI(); }

function updateCartUI() {
    document.getElementById('nav-cart-badge').innerText = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    if (state.cart.length === 0) {
        document.getElementById('cart-items-container').innerHTML = `<p style="text-align:center; margin-top:20px;">Cart is empty</p>`;
        document.getElementById('grand-total-price').innerText = "0.00"; return;
    }
    document.getElementById('cart-items-container').innerHTML = state.cart.map(item => `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; border-bottom:1px solid #eee; padding-bottom:10px;">
            <div><h4 style="font-size:0.95rem;">${item.name}</h4><span style="font-weight:bold;">₹${item.price * item.quantity}</span></div>
            <div style="display:flex; gap:10px; border:1px solid #ddd; padding:5px 10px; border-radius:5px;">
                <button onclick="updateQuantity(${item.id}, -1)" style="border:none; background:none; cursor:pointer;">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)" style="border:none; background:none; cursor:pointer;">+</button>
            </div>
        </div>`).join('');
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('grand-total-price').innerText = ((subtotal + (subtotal * 0.05) + 10) * state.discountMultiplier).toFixed(2);
}

function applyCouponCode() {
    const code = document.getElementById('coupon-input').value.trim().toUpperCase();
    const validSecret = ["FOODSTACK90", "FOODSTACK23", "STACKFOOD67", "FOOD90"];
    const generatedMatch = state.coupons.find(c => c.code === code);
    if (validSecret.includes(code)) { state.discountMultiplier = 0.30; showToast("🔥 SECRETE CODE: 70% OFF!"); } 
    else if (generatedMatch) { state.discountMultiplier = (100 - generatedMatch.value) / 100; showToast(`🎉 Applied! Flat ${generatedMatch.value}% OFF!`); } 
    else { showToast("Invalid Coupon Code."); return; }
    updateCartUI();
}

function handleCheckout() {
    if (!state.user) { document.getElementById('cart-drawer').classList.remove('active'); document.getElementById('auth-modal').classList.add('active'); showToast("Login to proceed."); return; }
    if (state.cart.length === 0) { showToast("Your cart is empty!"); return; }
    
    const orderType = document.querySelector('input[name="order_type"]:checked').value;
    const address = document.getElementById('delivery-address').value.trim();
    if(orderType === 'delivery' && address === '') { showToast("Please enter your delivery address!"); return; }

    document.getElementById('cart-drawer').classList.remove('active');
    const paymentMode = document.querySelector('input[name="payment_mode"]:checked').value;
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const cgst = subtotal * 0.025, sgst = subtotal * 0.025, fee = 10;
    const totalBeforeDisc = subtotal + cgst + sgst + fee;
    const discountAmt = totalBeforeDisc - (totalBeforeDisc * state.discountMultiplier);
    const finalAmt = totalBeforeDisc - discountAmt;
    const tokenNo = Math.floor(100000 + Math.random() * 900000);
    const eta = Math.floor(Math.random() * 30) + 15; // 15 to 45 mins

    let history = JSON.parse(localStorage.getItem('fs_history')) || [];
    history.unshift({ date: new Date().toLocaleString(), token: tokenNo, total: finalAmt, mode: paymentMode, type: orderType, items: state.cart.map(i => i.name).join(', ') });
    localStorage.setItem('fs_history', JSON.stringify(history));

    if (paymentMode === "cash") {
        document.getElementById('cash-order-id').innerText = "#CASH-" + tokenNo;
        if(orderType === 'takeaway') {
            document.getElementById('cash-title').innerText = "Reserved for Pickup!";
            document.getElementById('cash-desc').innerText = `Ok aa jaye abb ${eta} min mai, kuch hi dher mai apka khana ready ho jayega.`;
        } else {
            document.getElementById('cash-title').innerText = "Delivery Confirmed!";
            document.getElementById('cash-desc').innerText = `Pay cash on delivery at your address in approx ${eta} mins.`;
        }
        document.getElementById('cash-success-modal').dataset.eta = eta;
        document.getElementById('cash-success-modal').dataset.type = orderType;
        document.getElementById('cash-success-modal').dataset.addr = address;
        document.getElementById('cash-success-modal').classList.add('active');
        clearCart();
    } else {
        document.getElementById('online-qr-modal').classList.add('active');
        document.getElementById('dynamic-upi-qr').src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(`upi://pay?pa=foodstack@upi&pn=FoodStack&am=${finalAmt.toFixed(2)}&cu=INR`)}`;
        
        let timeLeft = 30; // 30 sec online timer
        document.getElementById('bill-countdown').innerText = timeLeft;
        const timer = setInterval(() => {
            timeLeft--; document.getElementById('bill-countdown').innerText = timeLeft;
            if(timeLeft <= 0) {
                clearInterval(timer); document.getElementById('online-qr-modal').classList.remove('active');
                showFinalBill([...state.cart], subtotal, cgst, sgst, discountAmt, finalAmt, tokenNo, orderType, eta, address);
                clearCart();
            }
        }, 1000);
    }
}

function showFinalBill(items, sub, cgst, sgst, disc, total, token, type, eta, address) {
    document.getElementById('bill-date').innerText = new Date().toLocaleString('en-GB');
    document.getElementById('bill-order-type').innerText = type.toUpperCase();
    document.getElementById('bill-token-no').innerText = "ODR" + token;
    document.getElementById('bill-sub').innerText = sub.toFixed(2);
    document.getElementById('bill-cgst').innerText = cgst.toFixed(2);
    document.getElementById('bill-sgst').innerText = sgst.toFixed(2);
    document.getElementById('bill-discount-row').innerHTML = disc > 0 ? `<span>Discount:</span> <span>-₹${disc.toFixed(2)}</span>` : '';
    document.getElementById('bill-final-total').innerText = total.toFixed(2);
    document.getElementById('bill-final-items').innerHTML = items.map(item => `
        <div style="display:flex; justify-content:space-between; padding:2px 0;"><span>${item.quantity}x ${item.name}</span><span>₹${(item.price * item.quantity).toFixed(2)}</span></div>
    `).join('');
    
    document.getElementById('bill-eta-msg').innerText = type === 'takeaway' ? `Pickup Time: ${eta} mins` : `Delivery in: ${eta} mins to ${address.substring(0, 15)}...`;
    
    // Store data for tracking trigger when bill closes
    document.getElementById('bill-receipt-modal').dataset.eta = eta;
    document.getElementById('bill-receipt-modal').dataset.type = type;
    document.getElementById('bill-receipt-modal').dataset.addr = address;
    document.getElementById('bill-receipt-modal').classList.add('active');
    
    if(total > 2500) setTimeout(() => triggerScratchCardLogic(), 2000);
}

function closeBillModal() {
    document.getElementById('bill-receipt-modal').classList.remove('active');
    const modal = document.getElementById('bill-receipt-modal');
    triggerTracking(modal.dataset.type, modal.dataset.eta, modal.dataset.addr);
}

function closeCashModal() {
    document.getElementById('cash-success-modal').classList.remove('active');
    const modal = document.getElementById('cash-success-modal');
    triggerTracking(modal.dataset.type, modal.dataset.eta, modal.dataset.addr);
}

function clearCart() { state.cart = []; state.discountMultiplier = 1.0; document.getElementById('coupon-input').value = ""; document.getElementById('delivery-address').value = ""; saveStateAndSync(); }

// REAL MAP TRACKING LOGIC
function triggerTracking(type, eta, addr) {
    if(type === 'delivery') {
        document.getElementById('live-tracking-banner').classList.add('hidden');
        document.getElementById('live-map-tracker').classList.remove('hidden');
        document.getElementById('map-eta-time').innerText = eta;
        document.getElementById('map-delivery-address').innerText = addr;

        // Initialize Real Map using Leaflet.js
        if (!deliveryMap) {
            // Set Coordinates (Jaipur as default city base)
            const restLatLng = [26.9124, 75.7873];
            const homeLatLng = [26.9250, 75.8050]; // Slightly offset for realistic route visual

            deliveryMap = L.map('real-map').setView(restLatLng, 13);
            
            // Add OpenStreetMap Free Tiles
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(deliveryMap);

            // Custom HTML Icons
            const restaurantIcon = L.divIcon({ html: '🍔', className: 'map-marker-icon', iconSize: [35, 35] });
            const homeIcon = L.divIcon({ html: '🏠', className: 'map-marker-icon', iconSize: [35, 35] });

            L.marker(restLatLng, {icon: restaurantIcon}).addTo(deliveryMap).bindPopup("FoodStack Kitchen").openPopup();
            L.marker(homeLatLng, {icon: homeIcon}).addTo(deliveryMap).bindPopup("Your Location");

            // Draw Route Line
            const routeLine = L.polyline([restLatLng, homeLatLng], {color: '#e23744', weight: 4, dashArray: '10, 10'}).addTo(deliveryMap);
            
            // Auto zoom to fit the route perfectly
            deliveryMap.fitBounds(routeLine.getBounds(), {padding: [50, 50]});
        }

    } else {
        document.getElementById('live-map-tracker').classList.add('hidden');
        document.getElementById('live-tracking-banner').classList.remove('hidden');
        const text = document.getElementById('tracking-status-text');
        text.innerText = `Preparing order. Please arrive in ${eta} minutes!`;
        document.getElementById('tracking-progress').style.width = "50%";
    }
}

// Rigged Spin Wheel System
function openSpinWheelModal() {
    document.getElementById('dashboard-modal').classList.remove('active');
    const now = new Date().getTime();
    if (now - state.lastSpin < 86400000) {
        document.getElementById('spin-btn').disabled = true; document.getElementById('spin-timer-msg').style.display = 'block';
        document.getElementById('spin-timer-msg').innerText = `You can spin again in ${Math.ceil((86400000 - (now - state.lastSpin)) / 3600000)} hours.`;
    } else {
        document.getElementById('spin-btn').disabled = false; document.getElementById('spin-timer-msg').style.display = 'none';
        document.getElementById('roulette-wheel').style.transform = `rotate(0deg)`;
    }
    document.getElementById('spin-wheel-modal').classList.add('active');
}

function startSpinning() {
    const wheel = document.getElementById('roulette-wheel');
    const winIndices = [1, 3, 5]; // Indexes of 10%, 20%, 30%
    const targetIndex = winIndices[Math.floor(Math.random() * winIndices.length)];
    const targetDegree = (5 * 360) + (360 - (targetIndex * 60)) - 30; // Spin 5 times, land in middle
    wheel.style.transform = `rotate(${targetDegree}deg)`;
    document.getElementById('spin-btn').disabled = true;

    setTimeout(() => {
        const prizes = [null, 10, null, 20, null, 30];
        const wonPercent = prizes[targetIndex];
        const code = `SPIN${wonPercent}-${Math.floor(Math.random() * 9000)}`;
        state.coupons.unshift({ code: code, value: wonPercent, date: new Date().toLocaleDateString() });
        localStorage.setItem('fs_coupons', JSON.stringify(state.coupons));
        state.lastSpin = new Date().getTime(); localStorage.setItem('fs_lastspin', state.lastSpin);
        document.getElementById('spin-wheel-modal').classList.remove('active');
        showToast(`🎉 You won ${wonPercent}% OFF! Code: ${code}`);
    }, 4200);
}

function openOffersModal() {
    if(document.getElementById('dashboard-modal')) document.getElementById('dashboard-modal').classList.remove('active');
    const container = document.getElementById('coupons-list-container');
    if(state.coupons.length === 0) container.innerHTML = "<p>No active coupons. Spin the wheel to win!</p>";
    else container.innerHTML = state.coupons.map(c => `<div style="background:#fffcf7; border:1px dashed var(--accent-orange); padding:15px; border-radius:10px; margin-bottom:10px;"><h4 style="color:var(--accent-orange); margin-bottom:5px;">CODE: ${c.code}</h4><p style="font-weight:bold;">Flat ${c.value}% OFF</p><p style="font-size:0.75rem; color:#64748b;">Won: ${c.date} | Expires: 30 Days</p></div>`).join('');
    document.getElementById('offers-modal').classList.add('active');
}

function openHistoryModal() {
    document.getElementById('dashboard-modal').classList.remove('active');
    const history = JSON.parse(localStorage.getItem('fs_history')) || [];
    const container = document.getElementById('history-list-container');
    if(history.length === 0) container.innerHTML = "<p>No past orders found.</p>";
    else container.innerHTML = history.map(h => `<div style="background:var(--bg-main); border:1px solid var(--border-color); padding:15px; margin-bottom:10px; border-radius:12px;"><div style="display:flex; justify-content:space-between;"><strong>ID: #${h.token}</strong> <span style="color:#10b981; font-weight:800;">₹${h.total.toFixed(2)}</span></div><small style="color:var(--text-muted);">${h.date} | ${h.type.toUpperCase()}</small><p style="font-size:0.85rem; margin-top:5px;">${h.items}</p></div>`).join('');
    document.getElementById('history-modal').classList.add('active');
}

function openThemeModal() { document.getElementById('dashboard-modal').classList.remove('active'); document.getElementById('theme-modal').classList.add('active'); }
function applyTheme(theme) { document.body.className = theme; showToast("Theme applied!"); }
function showToast(m) { const c = document.getElementById('toast-container'); const t = document.createElement('div'); t.style.cssText = 'background:var(--primary); color:var(--bg-card); padding:12px 24px; border-radius:8px; font-weight:bold; animation:slideIn 0.3s forwards;'; t.innerHTML = m; c.appendChild(t); setTimeout(() => t.remove(), 3500); }
function handleFeedbackSubmit() { document.getElementById('feedback-modal').classList.remove('active'); showToast("Review submitted! Thank you ❤️"); }