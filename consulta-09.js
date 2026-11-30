db.companies.aggregate([
  {
    $match: {
      "acquisition.price_amount": { $gt: 20000000 },
      "acquisition.price_currency_code": "USD"
    }
  },
  { $sort: { "acquisition.price_amount": -1, name: 1, _id: 1 } },
  {
    $project: {
      _id: 0, name: 1, anio: "$acquisition.acquired_year",
      importe: "$acquisition.price_amount",
      moneda: "$acquisition.price_currency_code"
    }
  }
]);
