CREATE TABLE `web_vitals` (
	`_id` text PRIMARY KEY,
	`id` text NOT NULL,
	`name` text NOT NULL,
	`value` real NOT NULL,
	`delta` real NOT NULL,
	`rating` text,
	`navigation_type` text,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
);
