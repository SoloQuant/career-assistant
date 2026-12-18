CREATE TABLE `ai_chat_message` (
	`id` text PRIMARY KEY NOT NULL,
	`session_id` text NOT NULL,
	`role` text NOT NULL,
	`content` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_ai_chat_message_session` ON `ai_chat_message` (`session_id`);--> statement-breakpoint
CREATE INDEX `idx_ai_chat_message_sort` ON `ai_chat_message` (`session_id`,`sort_order`);--> statement-breakpoint
CREATE TABLE `ai_chat_session` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text DEFAULT '新对话' NOT NULL,
	`context_type` text DEFAULT 'general' NOT NULL,
	`context_data` text DEFAULT '{}' NOT NULL,
	`last_message_at` integer,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE INDEX `idx_ai_chat_session_context` ON `ai_chat_session` (`context_type`);--> statement-breakpoint
CREATE TABLE `application` (
	`id` text PRIMARY KEY NOT NULL,
	`company` text NOT NULL,
	`position` text NOT NULL,
	`city` text NOT NULL,
	`salary` text NOT NULL,
	`application_date` text DEFAULT (date('now')) NOT NULL,
	`status` text DEFAULT 'submitted' NOT NULL,
	`application_type` text DEFAULT 'campus' NOT NULL,
	`source` text NOT NULL,
	`notes` text NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `calendar_event` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`event_type` text DEFAULT 'general' NOT NULL,
	`event_date` text NOT NULL,
	`start_time` text,
	`end_time` text,
	`location` text,
	`related_task_id` text,
	`related_company` text,
	`priority` text DEFAULT 'medium' NOT NULL,
	`is_all_day` integer DEFAULT false NOT NULL,
	`reminder_minutes_before` integer,
	`is_reminder_sent` integer DEFAULT false NOT NULL,
	`color` text,
	`status` text DEFAULT 'pending' NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `career_assistant_message` (
	`id` text PRIMARY KEY NOT NULL,
	`session_id` text NOT NULL,
	`role` text NOT NULL,
	`content` text NOT NULL,
	`advice_type` text,
	`metadata` text,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_cam_session` ON `career_assistant_message` (`session_id`);--> statement-breakpoint
CREATE INDEX `idx_cam_created` ON `career_assistant_message` (`_created_at`);--> statement-breakpoint
CREATE TABLE `career_assistant_session` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`session_type` text DEFAULT 'advice' NOT NULL,
	`title` text,
	`last_message` text,
	`last_advice_type` text,
	`is_read` integer DEFAULT false NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `career_path` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`target_job` text NOT NULL,
	`description` text NOT NULL,
	`duration_months` integer DEFAULT 3 NOT NULL,
	`status` text DEFAULT 'planning' NOT NULL,
	`current_stage` integer DEFAULT 0 NOT NULL,
	`total_stages` integer DEFAULT 0 NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE INDEX `idx_career_path_status` ON `career_path` (`status`);--> statement-breakpoint
CREATE TABLE `career_stage` (
	`id` text PRIMARY KEY NOT NULL,
	`path_id` text NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`duration_weeks` integer DEFAULT 4 NOT NULL,
	`required_skills` text DEFAULT '[]' NOT NULL,
	`tasks` text DEFAULT '[]' NOT NULL,
	`resources` text DEFAULT '[]' NOT NULL,
	`is_completed` integer DEFAULT false NOT NULL,
	`completed_at` integer,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_career_stage_path` ON `career_stage` (`path_id`);--> statement-breakpoint
CREATE INDEX `idx_career_stage_sort` ON `career_stage` (`path_id`,`sort_order`);--> statement-breakpoint
CREATE TABLE `city_cost_of_living` (
	`id` text PRIMARY KEY NOT NULL,
	`city` text NOT NULL,
	`avg_rent` real DEFAULT 0 NOT NULL,
	`avg_food` real DEFAULT 0 NOT NULL,
	`avg_transport` real DEFAULT 0 NOT NULL,
	`avg_utilities` real DEFAULT 0 NOT NULL,
	`avg_entertainment` real DEFAULT 0 NOT NULL,
	`avg_total` real DEFAULT 0 NOT NULL,
	`cost_index` real DEFAULT 100 NOT NULL,
	`avg_salary` real DEFAULT 0 NOT NULL,
	`disposable_income` real DEFAULT 0 NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `company_review` (
	`id` text PRIMARY KEY NOT NULL,
	`company_name` text NOT NULL,
	`company_id` text,
	`overall_rating` real DEFAULT 3 NOT NULL,
	`work_life_balance_rating` real,
	`salary_rating` real,
	`growth_rating` real,
	`culture_rating` real,
	`overtime_level` text,
	`real_salary` text,
	`interview_experience` text,
	`pros` text,
	`cons` text,
	`job_title` text,
	`employment_status` text,
	`is_anonymous` integer DEFAULT true NOT NULL,
	`helpful_count` integer DEFAULT 0 NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `competition` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`track_name` text NOT NULL,
	`official_url` text NOT NULL,
	`description` text NOT NULL,
	`track_introduction` text NOT NULL,
	`requirements` text NOT NULL,
	`awards` text NOT NULL,
	`registration_start` text,
	`registration_end` text,
	`submission_end` text,
	`preliminary_date` text,
	`final_date` text,
	`status` text DEFAULT 'upcoming' NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `competition_reminder` (
	`id` text PRIMARY KEY NOT NULL,
	`competition_id` text NOT NULL,
	`title` text NOT NULL,
	`reminder_type` text NOT NULL,
	`reminder_date` text NOT NULL,
	`description` text NOT NULL,
	`is_active` integer DEFAULT true NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE INDEX `idx_competition_reminder_competition_id` ON `competition_reminder` (`competition_id`);--> statement-breakpoint
CREATE INDEX `idx_competition_reminder_date` ON `competition_reminder` (`reminder_date`);--> statement-breakpoint
CREATE TABLE `competition_work` (
	`id` text PRIMARY KEY NOT NULL,
	`competition_id` text NOT NULL,
	`work_name` text NOT NULL,
	`work_description` text NOT NULL,
	`tech_stack` text DEFAULT '[]' NOT NULL,
	`feature_modules` text DEFAULT '[]' NOT NULL,
	`highlights` text DEFAULT '[]' NOT NULL,
	`screenshots` text DEFAULT '[]' NOT NULL,
	`team_info` text DEFAULT '[]' NOT NULL,
	`innovation_points` text DEFAULT '[]' NOT NULL,
	`social_value` text NOT NULL,
	`architecture_description` text NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE INDEX `idx_competition_work_competition_id` ON `competition_work` (`competition_id`);--> statement-breakpoint
CREATE TABLE `course_recommendation` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`platform` text NOT NULL,
	`platform_url` text,
	`skill_name` text NOT NULL,
	`category` text,
	`difficulty` text DEFAULT 'beginner' NOT NULL,
	`estimated_hours` real,
	`priority` integer DEFAULT 5 NOT NULL,
	`description` text,
	`cover_url` text,
	`rating` real,
	`student_count` integer,
	`instructor` text,
	`is_free` integer DEFAULT false NOT NULL,
	`tags` text DEFAULT '[]' NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `growth_report` (
	`id` text PRIMARY KEY NOT NULL,
	`report_type` text NOT NULL,
	`period_start` text NOT NULL,
	`period_end` text NOT NULL,
	`skills_gained` text DEFAULT '[]' NOT NULL,
	`skills_improved` text DEFAULT '[]' NOT NULL,
	`task_completion_rate` real DEFAULT 0 NOT NULL,
	`checkin_days` integer DEFAULT 0 NOT NULL,
	`total_study_minutes` integer DEFAULT 0 NOT NULL,
	`application_count` integer DEFAULT 0 NOT NULL,
	`interview_count` integer DEFAULT 0 NOT NULL,
	`offer_count` integer DEFAULT 0 NOT NULL,
	`summary` text,
	`highlights` text,
	`improvements` text,
	`next_goals` text,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `industry_trend` (
	`id` text PRIMARY KEY NOT NULL,
	`job_type` text NOT NULL,
	`city` text NOT NULL,
	`period` text NOT NULL,
	`avg_salary` real DEFAULT 0 NOT NULL,
	`demand_count` integer DEFAULT 0 NOT NULL,
	`top_skills` text DEFAULT '[]' NOT NULL,
	`trend_direction` text DEFAULT 'stable' NOT NULL,
	`trend_percentage` real DEFAULT 0 NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_industry_trend_job` ON `industry_trend` (`job_type`);--> statement-breakpoint
CREATE INDEX `idx_industry_trend_city` ON `industry_trend` (`city`);--> statement-breakpoint
CREATE INDEX `idx_industry_trend_period` ON `industry_trend` (`period`);--> statement-breakpoint
CREATE TABLE `interview_question` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`content` text NOT NULL,
	`answer` text NOT NULL,
	`category` text DEFAULT 'technical' NOT NULL,
	`job_type` text DEFAULT 'data_engineer' NOT NULL,
	`difficulty` text DEFAULT 'medium' NOT NULL,
	`tags` text DEFAULT '[]' NOT NULL,
	`source` text NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_interview_question_category` ON `interview_question` (`category`);--> statement-breakpoint
CREATE INDEX `idx_interview_question_job_type` ON `interview_question` (`job_type`);--> statement-breakpoint
CREATE INDEX `idx_interview_question_difficulty` ON `interview_question` (`difficulty`);--> statement-breakpoint
CREATE TABLE `interview_record` (
	`id` text PRIMARY KEY NOT NULL,
	`question_id` text NOT NULL,
	`status` text DEFAULT 'unattempted' NOT NULL,
	`is_favorite` integer DEFAULT false NOT NULL,
	`is_wrong` integer DEFAULT false NOT NULL,
	`user_answer` text NOT NULL,
	`note` text NOT NULL,
	`attempt_count` integer DEFAULT 0 NOT NULL,
	`last_attempt_at` integer,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `job` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`company` text NOT NULL,
	`city` text NOT NULL,
	`salary` text NOT NULL,
	`salary_min` integer,
	`salary_max` integer,
	`requirements` text NOT NULL,
	`description` text NOT NULL,
	`required_skills` text DEFAULT '[]' NOT NULL,
	`job_type` text DEFAULT 'full_time' NOT NULL,
	`source` text NOT NULL,
	`apply_url` text NOT NULL,
	`publish_date` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE INDEX `idx_job_city` ON `job` (`city`);--> statement-breakpoint
CREATE INDEX `idx_job_job_type` ON `job` (`job_type`);--> statement-breakpoint
CREATE TABLE `job_competition` (
	`id` text PRIMARY KEY NOT NULL,
	`job_title` text NOT NULL,
	`job_type` text,
	`city` text,
	`total_applicants` integer DEFAULT 0 NOT NULL,
	`total_positions` integer DEFAULT 0 NOT NULL,
	`acceptance_rate` real DEFAULT 0 NOT NULL,
	`hot_level` text DEFAULT 'medium' NOT NULL,
	`hot_score` integer DEFAULT 50 NOT NULL,
	`avg_salary` real,
	`trend_direction` text DEFAULT 'stable',
	`trend_percentage` real DEFAULT 0,
	`required_skills` text DEFAULT '[]' NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `job_push_record` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`job_id` text NOT NULL,
	`job_title` text NOT NULL,
	`company` text NOT NULL,
	`city` text,
	`salary` text,
	`match_score` real DEFAULT 0 NOT NULL,
	`match_reasons` text DEFAULT '[]',
	`status` text DEFAULT 'new' NOT NULL,
	`is_viewed` integer DEFAULT false NOT NULL,
	`is_applied` integer DEFAULT false NOT NULL,
	`is_ignored` integer DEFAULT false NOT NULL,
	`pushed_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`viewed_at` integer,
	`applied_at` integer,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE INDEX `idx_jpr_status` ON `job_push_record` (`status`);--> statement-breakpoint
CREATE INDEX `idx_jpr_score` ON `job_push_record` (`match_score`);--> statement-breakpoint
CREATE TABLE `learning_plan` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`plan_name` text NOT NULL,
	`target_skill` text,
	`start_date` text NOT NULL,
	`end_date` text NOT NULL,
	`status` text DEFAULT 'active' NOT NULL,
	`total_tasks` integer DEFAULT 0 NOT NULL,
	`completed_tasks` integer DEFAULT 0 NOT NULL,
	`auto_adjust` integer DEFAULT true NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `learning_plan_item` (
	`id` text PRIMARY KEY NOT NULL,
	`plan_id` text NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`skill_id` text,
	`task_type` text DEFAULT 'learn' NOT NULL,
	`planned_date` text NOT NULL,
	`duration_minutes` integer DEFAULT 60 NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`priority` integer DEFAULT 2 NOT NULL,
	`order_index` integer DEFAULT 0 NOT NULL,
	`completed_at` integer,
	`original_date` text,
	`adjustment_reason` text,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_plan_item_plan` ON `learning_plan_item` (`plan_id`);--> statement-breakpoint
CREATE INDEX `idx_plan_item_date` ON `learning_plan_item` (`planned_date`);--> statement-breakpoint
CREATE TABLE `learning_resource` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`platform` text NOT NULL,
	`category` text DEFAULT 'python' NOT NULL,
	`is_free` integer DEFAULT true NOT NULL,
	`related_skill` text NOT NULL,
	`url` text NOT NULL,
	`description` text NOT NULL,
	`duration` text NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `milestone_reminder` (
	`id` text PRIMARY KEY NOT NULL,
	`milestone_id` text NOT NULL,
	`remind_days_before` integer DEFAULT 1 NOT NULL,
	`is_enabled` integer DEFAULT true NOT NULL,
	`last_reminded_at` integer,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_milestone_reminder_milestone` ON `milestone_reminder` (`milestone_id`);--> statement-breakpoint
CREATE INDEX `idx_milestone_reminder_enabled` ON `milestone_reminder` (`is_enabled`);--> statement-breakpoint
CREATE TABLE `mock_interview_message` (
	`id` text PRIMARY KEY NOT NULL,
	`session_id` text NOT NULL,
	`role` text NOT NULL,
	`content` text NOT NULL,
	`question_index` integer DEFAULT 0 NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `mock_interview_session` (
	`id` text PRIMARY KEY NOT NULL,
	`job_type` text DEFAULT 'data_engineer' NOT NULL,
	`interview_type` text DEFAULT 'technical' NOT NULL,
	`difficulty` text DEFAULT 'medium' NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`score` integer,
	`feedback` text,
	`strengths` text,
	`weaknesses` text,
	`suggestions` text,
	`total_questions` integer DEFAULT 5 NOT NULL,
	`current_question_index` integer DEFAULT 0 NOT NULL,
	`started_at` integer,
	`completed_at` integer,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `news` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`summary` text NOT NULL,
	`content` text NOT NULL,
	`source` text NOT NULL,
	`url` text NOT NULL,
	`category` text DEFAULT 'industry' NOT NULL,
	`tags` text DEFAULT '[]' NOT NULL,
	`publish_date` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE INDEX `idx_news_category` ON `news` (`category`);--> statement-breakpoint
CREATE INDEX `idx_news_publish_date` ON `news` (`publish_date`);--> statement-breakpoint
CREATE TABLE `news_article` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`summary` text NOT NULL,
	`content` text NOT NULL,
	`source` text NOT NULL,
	`source_url` text NOT NULL,
	`category` text DEFAULT 'general' NOT NULL,
	`tags` text DEFAULT '[]' NOT NULL,
	`is_important` integer DEFAULT 0 NOT NULL,
	`importance_score` integer DEFAULT 0 NOT NULL,
	`important_category` text,
	`publish_date` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `news_article_source_url_unique` ON `news_article` (`source_url`);--> statement-breakpoint
CREATE INDEX `idx_news_article_source` ON `news_article` (`source`);--> statement-breakpoint
CREATE INDEX `idx_news_article_category` ON `news_article` (`category`);--> statement-breakpoint
CREATE INDEX `idx_news_article_publish_date` ON `news_article` (`publish_date`);--> statement-breakpoint
CREATE INDEX `idx_news_article_is_important` ON `news_article` (`is_important`);--> statement-breakpoint
CREATE INDEX `idx_news_article_important_category` ON `news_article` (`important_category`);--> statement-breakpoint
CREATE UNIQUE INDEX `idx_news_article_source_url` ON `news_article` (`source_url`);--> statement-breakpoint
CREATE TABLE `news_fetch_log` (
	`id` text PRIMARY KEY NOT NULL,
	`source` text NOT NULL,
	`fetched_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`new_count` integer DEFAULT 0 NOT NULL,
	`status` text DEFAULT 'success' NOT NULL,
	`error_msg` text,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_news_fetch_log_time` ON `news_fetch_log` (`fetched_at`);--> statement-breakpoint
CREATE TABLE `news_read_status` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`article_id` text NOT NULL,
	`read_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_news_read_user_article` ON `news_read_status` (`user_id`,`article_id`);--> statement-breakpoint
CREATE TABLE `note` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`content` text NOT NULL,
	`category` text DEFAULT 'general' NOT NULL,
	`tags` text DEFAULT '[]' NOT NULL,
	`is_pinned` integer DEFAULT false NOT NULL,
	`word_count` integer DEFAULT 0 NOT NULL,
	`related_skill` text,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `personalized_recommendation` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`rec_type` text NOT NULL,
	`item_id` text NOT NULL,
	`item_title` text,
	`item_data` text,
	`score` real DEFAULT 0 NOT NULL,
	`reason` text,
	`generated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_pr_score` ON `personalized_recommendation` (`score`);--> statement-breakpoint
CREATE TABLE `profile` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`name` text NOT NULL,
	`school` text NOT NULL,
	`department` text NOT NULL,
	`major` text NOT NULL,
	`grade` text NOT NULL,
	`city` text NOT NULL,
	`job_intention` text NOT NULL,
	`contact` text NOT NULL,
	`email` text NOT NULL,
	`bio` text NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `profile_user_id_unique` ON `profile` (`user_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `profile_user_id_key` ON `profile` (`user_id`);--> statement-breakpoint
CREATE TABLE `resume_template` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`template_key` text NOT NULL,
	`description` text NOT NULL,
	`preview_url` text NOT NULL,
	`style_category` text DEFAULT 'classic' NOT NULL,
	`is_active` integer DEFAULT true NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `resume_template_template_key_unique` ON `resume_template` (`template_key`);--> statement-breakpoint
CREATE UNIQUE INDEX `resume_template_template_key_key` ON `resume_template` (`template_key`);--> statement-breakpoint
CREATE TABLE `salary_calc_record` (
	`id` text PRIMARY KEY NOT NULL,
	`city` text NOT NULL,
	`gross_salary` real NOT NULL,
	`social_insurance` real DEFAULT 0 NOT NULL,
	`housing_fund` real DEFAULT 0 NOT NULL,
	`income_tax` real DEFAULT 0 NOT NULL,
	`net_salary` real DEFAULT 0 NOT NULL,
	`social_base` real,
	`fund_base` real,
	`fund_ratio` real,
	`year_end_bonus` real,
	`annual_net_income` real,
	`details` text DEFAULT '{}' NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `salary_prediction_log` (
	`id` text PRIMARY KEY NOT NULL,
	`city` text NOT NULL,
	`job_type` text NOT NULL,
	`skills` text DEFAULT '[]' NOT NULL,
	`experience_years` real DEFAULT 0 NOT NULL,
	`predicted_min` integer DEFAULT 0 NOT NULL,
	`predicted_max` integer DEFAULT 0 NOT NULL,
	`predicted_avg` integer DEFAULT 0 NOT NULL,
	`confidence` real DEFAULT 0 NOT NULL,
	`factors` text DEFAULT '{}' NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text
);
--> statement-breakpoint
CREATE TABLE `skill` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`category` text DEFAULT 'programming_language' NOT NULL,
	`description` text NOT NULL,
	`mastery_level` integer DEFAULT 0 NOT NULL,
	`knowledge_points` text DEFAULT '[]' NOT NULL,
	`self_rating` integer DEFAULT 0 NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `skill_assessment_history` (
	`id` text PRIMARY KEY NOT NULL,
	`skill_id` text NOT NULL,
	`mastery_level` integer DEFAULT 0 NOT NULL,
	`assessment_date` text DEFAULT 'CURRENT_DATE' NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `skill_graph_edge` (
	`id` text PRIMARY KEY NOT NULL,
	`from_node_id` text NOT NULL,
	`to_node_id` text NOT NULL,
	`relation_type` text DEFAULT 'prerequisite' NOT NULL,
	`weight` real DEFAULT 1 NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `skill_graph_node` (
	`id` text PRIMARY KEY NOT NULL,
	`skill_id` text NOT NULL,
	`name` text NOT NULL,
	`category` text NOT NULL,
	`description` text,
	`level` integer DEFAULT 1 NOT NULL,
	`x_pos` real,
	`y_pos` real,
	`related_course_ids` text DEFAULT '[]',
	`related_task_ids` text DEFAULT '[]',
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `study_checkin` (
	`id` text PRIMARY KEY NOT NULL,
	`checkin_date` text DEFAULT 'CURRENT_DATE' NOT NULL,
	`duration_minutes` integer DEFAULT 0 NOT NULL,
	`content` text NOT NULL,
	`related_skills` text DEFAULT '[]' NOT NULL,
	`mood` text DEFAULT 'good' NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `task` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`related_skills` text DEFAULT '[]' NOT NULL,
	`estimated_time` integer DEFAULT 0 NOT NULL,
	`priority` text DEFAULT 'medium' NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`task_type` text DEFAULT 'learning' NOT NULL,
	`due_date` text,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `task_group` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`related_skills` text DEFAULT '[]' NOT NULL,
	`priority` text DEFAULT 'medium' NOT NULL,
	`status` text DEFAULT 'in_progress' NOT NULL,
	`due_date` text,
	`total_milestones` integer DEFAULT 0 NOT NULL,
	`total_sub_tasks` integer DEFAULT 0 NOT NULL,
	`completed_sub_tasks` integer DEFAULT 0 NOT NULL,
	`progress` real DEFAULT 0 NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE INDEX `idx_task_group_status` ON `task_group` (`status`);--> statement-breakpoint
CREATE TABLE `task_group_skill` (
	`id` text PRIMARY KEY NOT NULL,
	`group_id` text NOT NULL,
	`skill_id` text NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `task_group_skill_group_id_skill_id_key` ON `task_group_skill` (`group_id`,`skill_id`);--> statement-breakpoint
CREATE TABLE `task_milestone` (
	`id` text PRIMARY KEY NOT NULL,
	`group_id` text NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`total_sub_tasks` integer DEFAULT 0 NOT NULL,
	`completed_sub_tasks` integer DEFAULT 0 NOT NULL,
	`progress` real DEFAULT 0 NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE INDEX `idx_task_milestone_group` ON `task_milestone` (`group_id`);--> statement-breakpoint
CREATE INDEX `idx_task_milestone_sort` ON `task_milestone` (`group_id`,`sort_order`);--> statement-breakpoint
CREATE TABLE `task_milestone_skill` (
	`id` text PRIMARY KEY NOT NULL,
	`milestone_id` text NOT NULL,
	`skill_id` text NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `task_milestone_skill_milestone_id_skill_id_key` ON `task_milestone_skill` (`milestone_id`,`skill_id`);--> statement-breakpoint
CREATE TABLE `task_sub_task` (
	`id` text PRIMARY KEY NOT NULL,
	`milestone_id` text NOT NULL,
	`group_id` text NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`estimated_minutes` integer DEFAULT 60 NOT NULL,
	`is_completed` integer DEFAULT false NOT NULL,
	`completed_at` integer,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE INDEX `idx_task_sub_task_milestone` ON `task_sub_task` (`milestone_id`);--> statement-breakpoint
CREATE INDEX `idx_task_sub_task_group` ON `task_sub_task` (`group_id`);--> statement-breakpoint
CREATE INDEX `idx_task_sub_task_sort` ON `task_sub_task` (`milestone_id`,`sort_order`);--> statement-breakpoint
CREATE TABLE `task_sub_task_skill` (
	`id` text PRIMARY KEY NOT NULL,
	`sub_task_id` text NOT NULL,
	`skill_id` text NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `task_sub_task_skill_sub_task_id_skill_id_key` ON `task_sub_task_skill` (`sub_task_id`,`skill_id`);--> statement-breakpoint
CREATE TABLE `user_behavior_log` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`action_type` text NOT NULL,
	`target_type` text NOT NULL,
	`target_id` text,
	`target_title` text,
	`category` text,
	`duration_seconds` integer DEFAULT 0,
	`metadata` text,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_ubl_action` ON `user_behavior_log` (`action_type`,`target_type`);--> statement-breakpoint
CREATE INDEX `idx_ubl_created` ON `user_behavior_log` (`_created_at`);--> statement-breakpoint
CREATE TABLE `user_resume` (
	`id` text PRIMARY KEY NOT NULL,
	`template_id` text,
	`title` text NOT NULL,
	`personal_info` text DEFAULT '{}' NOT NULL,
	`education` text DEFAULT '[]' NOT NULL,
	`experience` text DEFAULT '[]' NOT NULL,
	`projects` text DEFAULT '[]' NOT NULL,
	`skills` text DEFAULT '[]' NOT NULL,
	`certificates` text DEFAULT '[]' NOT NULL,
	`self_evaluation` text NOT NULL,
	`is_default` integer DEFAULT false NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `written_exam_question` (
	`id` text PRIMARY KEY NOT NULL,
	`category` text DEFAULT 'aptitude' NOT NULL,
	`sub_category` text,
	`question_type` text DEFAULT 'single_choice' NOT NULL,
	`title` text NOT NULL,
	`options` text DEFAULT '[]' NOT NULL,
	`correct_answer` text NOT NULL,
	`analysis` text,
	`difficulty` text DEFAULT 'medium' NOT NULL,
	`score` integer DEFAULT 10 NOT NULL,
	`time_limit_seconds` integer,
	`tags` text DEFAULT '[]' NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `written_exam_record` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`category` text NOT NULL,
	`total_score` integer DEFAULT 100 NOT NULL,
	`user_score` integer DEFAULT 0 NOT NULL,
	`correct_count` integer DEFAULT 0 NOT NULL,
	`total_count` integer DEFAULT 0 NOT NULL,
	`time_spent_seconds` integer DEFAULT 0 NOT NULL,
	`answers` text DEFAULT '[]' NOT NULL,
	`status` text DEFAULT 'finished' NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
--> statement-breakpoint
CREATE TABLE `wrong_question` (
	`id` text PRIMARY KEY NOT NULL,
	`source_type` text NOT NULL,
	`source_id` text NOT NULL,
	`question_title` text NOT NULL,
	`question_content` text,
	`user_answer` text,
	`correct_answer` text,
	`analysis` text,
	`wrong_count` integer DEFAULT 1 NOT NULL,
	`is_mastered` integer DEFAULT false NOT NULL,
	`category` text,
	`tags` text DEFAULT '[]' NOT NULL,
	`last_wrong_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_created_by` text,
	`_updated_at` integer DEFAULT (unixepoch() * 1000) NOT NULL,
	`_updated_by` text
);
