CREATE TABLE "contact_messages" (
	"id" serial PRIMARY KEY,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"company_name" text,
	"interested_in" text,
	"message" text NOT NULL,
	"created_at" timestamp DEFAULT now()
);
