db.companies.find(
  { category_code: "web" },
  { _id: 0, name: 1, email_address: 1 }
).sort({ name: 1, _id: 1 });
