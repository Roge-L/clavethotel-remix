-- Copies of the inquiries sent from /for-sale.
CREATE TABLE sale_inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  language TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  location TEXT NOT NULL,
  residency TEXT NOT NULL,
  funds TEXT NOT NULL,
  experience TEXT NOT NULL,
  experience_note TEXT NOT NULL DEFAULT '',
  timeline TEXT NOT NULL,
  -- 0 means the email did not go out: follow up by hand.
  emailed INTEGER NOT NULL DEFAULT 0
);
