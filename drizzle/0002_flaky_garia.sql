ALTER TABLE `formulations` MODIFY COLUMN `productType` enum('detergent','shampoo','conditioner','shower_gel','soap','pain_relief_lotion','pain_relief_cream','muscle_relaxer_cream','body_lotion','face_cream','therapeutic_soap','medical_lotion','exfoliating_beads','body_scrub') NOT NULL;--> statement-breakpoint
ALTER TABLE `formulations` MODIFY COLUMN `status` enum('draft','pending_review','pending_quote','quoted','approved','rejected','archived') NOT NULL DEFAULT 'draft';--> statement-breakpoint
ALTER TABLE `ingredients` MODIFY COLUMN `category` enum('base','active','texture','preservative','fragrance','nutraceutical','vitamin','mineral','omani_natural','exfoliant') NOT NULL;--> statement-breakpoint
ALTER TABLE `products` MODIFY COLUMN `productType` enum('detergent','shampoo','conditioner','shower_gel','soap','pain_relief_lotion','pain_relief_cream','muscle_relaxer_cream','body_lotion','face_cream','therapeutic_soap','medical_lotion','exfoliating_beads','body_scrub') NOT NULL;--> statement-breakpoint
ALTER TABLE `formulations` ADD `ageGroup` enum('children','adults','elderly','all_ages') DEFAULT 'all_ages';--> statement-breakpoint
ALTER TABLE `formulations` ADD `therapeuticPurpose` enum('therapeutic','cosmetic','protective') DEFAULT 'cosmetic';--> statement-breakpoint
ALTER TABLE `formulations` ADD `healthLicenseNumber` varchar(255);--> statement-breakpoint
ALTER TABLE `formulations` ADD `healthLicenseStatus` enum('not_required','pending','approved','rejected','expired') DEFAULT 'not_required';--> statement-breakpoint
ALTER TABLE `formulations` ADD `healthLicenseApprovedAt` timestamp;--> statement-breakpoint
ALTER TABLE `formulations` ADD `healthLicenseExpiryAt` timestamp;--> statement-breakpoint
ALTER TABLE `formulations` ADD `healthLicenseDocumentUrl` text;--> statement-breakpoint
ALTER TABLE `formulations` ADD `quotationPrice` decimal(10,2);--> statement-breakpoint
ALTER TABLE `formulations` ADD `quotationCurrency` varchar(10) DEFAULT 'OMR';--> statement-breakpoint
ALTER TABLE `formulations` ADD `quotationNotes` text;--> statement-breakpoint
ALTER TABLE `formulations` ADD `quotationProvidedAt` timestamp;--> statement-breakpoint
ALTER TABLE `formulations` ADD `quotationProvidedBy` int;--> statement-breakpoint
ALTER TABLE `formulations` ADD `estimatedProductionDays` int;--> statement-breakpoint
ALTER TABLE `formulations` ADD `feasibilityStatus` enum('feasible','not_feasible','pending_review') DEFAULT 'pending_review';--> statement-breakpoint
ALTER TABLE `formulations` ADD `customFragrance` text;--> statement-breakpoint
ALTER TABLE `ingredients` ADD `isCosmeticGrade` boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE `ingredients` ADD `isPharmaceuticalGrade` boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `ingredients` ADD `ageGroups` json;--> statement-breakpoint
ALTER TABLE `ingredients` ADD `therapeuticPurpose` json;--> statement-breakpoint
ALTER TABLE `ingredients` ADD `isOmaniOrigin` boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `ingredients` ADD `isCustom` boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `ingredients` ADD `customName` text;