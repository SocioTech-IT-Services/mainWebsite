import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const contactMessages = pgTable("contact_messages", {
  id: serial().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  companyName: text("company_name"),
  interestedIn: text("interested_in"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
