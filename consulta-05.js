db.restaurants.find(
  { "grades.grade": "B" },
  { _id: 0, restaurant_id: 1, name: 1, borough: 1, "grades.$": 1 }
).sort({ name: 1, _id: 1 });
