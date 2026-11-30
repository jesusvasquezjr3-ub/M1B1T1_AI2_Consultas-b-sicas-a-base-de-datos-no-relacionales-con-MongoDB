db.restaurants.aggregate([
  {
    $match: {
      "grades.0": { $exists: true },
      grades: { $not: { $elemMatch: { grade: { $ne: "A" } } } }
    }
  },
  { $sort: { name: 1, _id: 1 } },
  {
    $project: {
      _id: 0, restaurant_id: 1, name: 1, borough: 1,
      inspecciones: { $size: "$grades" }
    }
  }
]);
