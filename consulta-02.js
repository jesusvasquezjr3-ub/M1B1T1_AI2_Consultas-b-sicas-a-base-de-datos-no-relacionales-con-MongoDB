db.mails.find(
  { sender: remitente },
  { _id: 0, sender: 1, subject: 1, date: 1 }
).sort({ _id: 1 });
