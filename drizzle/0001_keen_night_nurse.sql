CREATE TABLE `business_accounts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`companyName` varchar(255) NOT NULL,
	`businessType` enum('distributor','retailer','brand_owner','other') NOT NULL,
	`country` varchar(100) NOT NULL,
	`phone` varchar(50) NOT NULL,
	`estimatedMonthlyVolume` varchar(100),
	`tradeLicenseUrl` text,
	`companyAddress` text,
	`taxId` varchar(100),
	`billingAddress` text,
	`shippingAddresses` json,
	`status` enum('pending','approved','rejected','suspended') NOT NULL DEFAULT 'pending',
	`approvedAt` timestamp,
	`approvedBy` int,
	`rejectionReason` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `business_accounts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cart_items` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`productId` int NOT NULL,
	`variantId` int,
	`quantity` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cart_items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `formulations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`businessAccountId` int NOT NULL,
	`createdBy` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`productType` enum('detergent','shampoo','conditioner','shower_gel','soap','pain_relief_lotion','pain_relief_cream','muscle_relaxer_cream','body_lotion','face_cream') NOT NULL,
	`ingredients` json NOT NULL,
	`totalPercentage` decimal(5,2) NOT NULL,
	`targetCountry` varchar(100) NOT NULL,
	`phLevel` decimal(4,2),
	`status` enum('draft','pending_review','approved','rejected','archived') NOT NULL DEFAULT 'draft',
	`reviewedBy` int,
	`reviewedAt` timestamp,
	`reviewNotes` text,
	`digitalSignature` text,
	`isTemplate` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `formulations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `ingredients` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`category` enum('base','active','texture','preservative','fragrance') NOT NULL,
	`description` text,
	`safeMinPercentage` decimal(5,2) NOT NULL,
	`safeMaxPercentage` decimal(5,2) NOT NULL,
	`defaultPercentage` decimal(5,2) NOT NULL,
	`compatibilityNotes` text,
	`regulatoryInfo` json,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `ingredients_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`type` enum('order_status','approval_required','document_expiry','system_announcement','promotion') NOT NULL,
	`title` varchar(255) NOT NULL,
	`message` text NOT NULL,
	`actionUrl` text,
	`isRead` boolean NOT NULL DEFAULT false,
	`readAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `orders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`orderNumber` varchar(50) NOT NULL,
	`orderType` enum('b2b','b2c','partner') NOT NULL,
	`businessAccountId` int,
	`userId` int NOT NULL,
	`formulationId` int,
	`items` json NOT NULL,
	`subtotal` decimal(10,2) NOT NULL,
	`shippingCost` decimal(10,2) NOT NULL,
	`taxAmount` decimal(10,2) NOT NULL DEFAULT '0.00',
	`discountAmount` decimal(10,2) NOT NULL DEFAULT '0.00',
	`totalAmount` decimal(10,2) NOT NULL,
	`currency` varchar(10) NOT NULL DEFAULT 'USD',
	`shippingAddress` json NOT NULL,
	`billingAddress` json NOT NULL,
	`shippingMethod` varchar(100) NOT NULL,
	`estimatedDeliveryDate` timestamp,
	`status` enum('pending_approval','approved','in_production','quality_control','ready_for_shipment','shipped','delivered','cancelled','refunded') NOT NULL DEFAULT 'pending_approval',
	`paymentStatus` enum('pending','paid','failed','refunded') NOT NULL DEFAULT 'pending',
	`paymentMethod` varchar(100),
	`paymentIntentId` varchar(255),
	`trackingNumber` varchar(255),
	`productionStartedAt` timestamp,
	`productionCompletedAt` timestamp,
	`shippedAt` timestamp,
	`deliveredAt` timestamp,
	`cancelledAt` timestamp,
	`cancellationReason` text,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `orders_id` PRIMARY KEY(`id`),
	CONSTRAINT `orders_orderNumber_unique` UNIQUE(`orderNumber`)
);
--> statement-breakpoint
CREATE TABLE `product_variants` (
	`id` int AUTO_INCREMENT NOT NULL,
	`productId` int NOT NULL,
	`sku` varchar(100) NOT NULL,
	`name` varchar(255) NOT NULL,
	`size` varchar(50),
	`fragrance` varchar(100),
	`color` varchar(50),
	`priceAdjustment` decimal(10,2) NOT NULL DEFAULT '0.00',
	`stockQuantity` int NOT NULL DEFAULT 0,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `product_variants_id` PRIMARY KEY(`id`),
	CONSTRAINT `product_variants_sku_unique` UNIQUE(`sku`)
);
--> statement-breakpoint
CREATE TABLE `products` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sku` varchar(100) NOT NULL,
	`name` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`category` enum('hair_care','body_care','home_care','pain_relief') NOT NULL,
	`productType` enum('detergent','shampoo','conditioner','shower_gel','soap','pain_relief_lotion','pain_relief_cream','muscle_relaxer_cream','body_lotion','face_cream') NOT NULL,
	`shortDescription` text,
	`longDescription` text,
	`ingredients` text NOT NULL,
	`benefits` json,
	`howToUse` text,
	`basePrice` decimal(10,2) NOT NULL,
	`compareAtPrice` decimal(10,2),
	`images` json NOT NULL,
	`certifications` json,
	`isActive` boolean NOT NULL DEFAULT true,
	`isFeatured` boolean NOT NULL DEFAULT false,
	`stockQuantity` int NOT NULL DEFAULT 0,
	`lowStockThreshold` int NOT NULL DEFAULT 10,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `products_id` PRIMARY KEY(`id`),
	CONSTRAINT `products_sku_unique` UNIQUE(`sku`),
	CONSTRAINT `products_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `team_members` (
	`id` int AUTO_INCREMENT NOT NULL,
	`businessAccountId` int NOT NULL,
	`userId` int NOT NULL,
	`role` enum('owner','manager','member') NOT NULL,
	`permissions` json,
	`invitedBy` int,
	`joinedAt` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `team_members_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `wishlist_items` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`productId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `wishlist_items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin','pharmacist','b2b_client','partner') NOT NULL DEFAULT 'user';