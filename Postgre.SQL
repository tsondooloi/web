-- Жишээ: Засварын бүртгэлийн хүснэгт үүсгэх
CREATE TABLE repairs (
  id SERIAL PRIMARY KEY,
  customer_name TEXT,
  device_model TEXT,
  issue_description TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);