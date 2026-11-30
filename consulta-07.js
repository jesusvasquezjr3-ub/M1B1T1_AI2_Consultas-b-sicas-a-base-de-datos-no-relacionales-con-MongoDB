db.restaurants.aggregate([
  { $sort: { restaurant_id: 1, _id: 1 } },
  {
    $project: {
      _id: 0, restaurant_id: 1, name: 1,
      promedio: { $avg: "$grades.score" }
    }
  }
]);
