db.restaurants.aggregate([
  { $group: { _id: "$cuisine", restaurantes: { $sum: 1 } } },
  { $sort: { restaurantes: -1, _id: 1 } },
  { $project: { _id: 0, cocina: "$_id", restaurantes: 1 } }
]);
