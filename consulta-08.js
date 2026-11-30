db.mails.aggregate([
  { $match: { sender: { $type: "string", $ne: "" } } },
  { $group: { _id: "$sender", correos: { $sum: 1 } } },
  { $sort: { correos: -1, _id: 1 } },
  { $project: { _id: 0, remitente: "$_id", correos: 1 } }
]);
