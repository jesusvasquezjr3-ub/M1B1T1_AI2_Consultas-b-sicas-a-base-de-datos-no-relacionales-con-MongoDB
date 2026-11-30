db.restaurants.find(
  { borough: "Bronx", cuisine: "Bakery" },
  { _id: 0, restaurant_id: 1, name: 1, borough: 1, cuisine: 1 }
).sort({ name: 1, _id: 1 });
