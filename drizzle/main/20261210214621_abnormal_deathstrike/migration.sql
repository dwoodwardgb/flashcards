CREATE TABLE `phrase` (
	`id` text PRIMARY KEY,
	`traditional` text NOT NULL,
	`pinyin` text NOT NULL,
	`english` text NOT NULL,
	`user_id` text NOT NULL,
	`isDemo` integer DEFAULT false,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	CONSTRAINT `fk_phrase_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_verification` (
	`id` text PRIMARY KEY,
	`identifier` text NOT NULL,
	`value` text NOT NULL,
	`expires_at` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_verification`(`id`, `identifier`, `value`, `expires_at`, `created_at`, `updated_at`) SELECT `id`, `identifier`, `value`, `expires_at`, `created_at`, `updated_at` FROM `verification`;--> statement-breakpoint
DROP TABLE `verification`;--> statement-breakpoint
ALTER TABLE `__new_verification` RENAME TO `verification`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE INDEX `traditional_idx` ON `phrase` (`traditional`);--> statement-breakpoint
CREATE INDEX `pinyin_idx` ON `phrase` (`pinyin`);--> statement-breakpoint
CREATE INDEX `english_idx` ON `phrase` (`english`);--> statement-breakpoint
CREATE INDEX `phrase_user_id_idx` ON `phrase` (`user_id`);