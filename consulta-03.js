db.companies.find(
  { founded_year: 2005 },
  { _id: 0, name: 1, founded_year: 1 }
).sort({ name: 1, _id: 1 });
