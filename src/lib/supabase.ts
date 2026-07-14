import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://zcwcinfppdnioacxiuxo.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpjd2NpbmZwcGRuaW9hY3hpdXhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI5NzIyODAsImV4cCI6MjA5ODU0ODI4MH0.PqEiANIYpTlS2K7DcxMm7Iyj70CcCMrgcjZweKKHr3o"
);