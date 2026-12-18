/* eslint-disable */
/**
 * SQLite 版 schema（离线版专用）
 * 由 PostgreSQL 版 schema.ts 机械转换而来：
 * uuid->text, timestamptz->integer(ms), jsonb->text(json), text[]->text(json),
 * numeric->real, boolean->integer(boolean), date->text。
 */
import { sql } from 'drizzle-orm';
import {
  index,
  integer,
  real,
  sqliteTable,
  text,
  uniqueIndex,
} from 'drizzle-orm/sqlite-core';

export type FileAttachment = {
  bucket_id: string;
  file_path: string;
};

export const competitionReminder = sqliteTable("competition_reminder", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  competitionId: text("competition_id").notNull(),
  title: text("title").notNull(),
  reminderType: text("reminder_type").notNull(),
  reminderDate: text("reminder_date").notNull(),
  description: text("description").notNull(),
  isActive: integer("is_active", { mode: 'boolean' }).notNull().default(true),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  index("idx_competition_reminder_competition_id").on(table.competitionId),
  index("idx_competition_reminder_date").on(table.reminderDate),
]);

export const competitionWork = sqliteTable("competition_work", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  competitionId: text("competition_id").notNull(),
  workName: text("work_name").notNull(),
  workDescription: text("work_description").notNull(),
  techStack: text("tech_stack", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  featureModules: text("feature_modules", { mode: 'json' }).notNull().default(sql`'[]'`),
  highlights: text("highlights", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  screenshots: text("screenshots", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  teamInfo: text("team_info", { mode: 'json' }).notNull().default(sql`'[]'`),
  innovationPoints: text("innovation_points", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  socialValue: text("social_value").notNull(),
  architectureDescription: text("architecture_description").notNull(),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  index("idx_competition_work_competition_id").on(table.competitionId),
]);

export const competition = sqliteTable("competition", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  trackName: text("track_name").notNull(),
  officialUrl: text("official_url").notNull(),
  description: text("description").notNull(),
  trackIntroduction: text("track_introduction").notNull(),
  requirements: text("requirements").notNull(),
  awards: text("awards").notNull(),
  registrationStart: text("registration_start"),
  registrationEnd: text("registration_end"),
  submissionEnd: text("submission_end"),
  preliminaryDate: text("preliminary_date"),
  finalDate: text("final_date"),
  status: text("status").notNull().default('upcoming'),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const personalizedRecommendation = sqliteTable("personalized_recommendation", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull(),
  recType: text("rec_type").notNull(),
  itemId: text("item_id").notNull(),
  itemTitle: text("item_title"),
  /**
   * @type { company?: string, city?: string, salary?: string, platform?: string, source?: string }
   */
  itemData: text("item_data", { mode: 'json' }),
  score: real("score").notNull().default(0),
  reason: text("reason"),
  generatedAt: integer("generated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
  // Complex index: CREATE INDEX idx_pr_user_type ON personalized_recommendation USING btree (((user_id).user_id), rec_type),
  index("idx_pr_score").on(table.score),
]);

export const userBehaviorLog = sqliteTable("user_behavior_log", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull(),
  actionType: text("action_type").notNull(),
  targetType: text("target_type").notNull(),
  targetId: text("target_id"),
  targetTitle: text("target_title"),
  category: text("category"),
  durationSeconds: integer("duration_seconds").default(0),
  /**
   * @type { source?: string, extra?: string }
   */
  metadata: text("metadata", { mode: 'json' }),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
  // Complex index: CREATE INDEX idx_ubl_user ON user_behavior_log USING btree (((user_id).user_id)),
  index("idx_ubl_action").on(table.actionType, table.targetType),
  index("idx_ubl_created").on(table.createdAt),
]);

export const jobPushRecord = sqliteTable("job_push_record", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull(),
  jobId: text("job_id").notNull(),
  jobTitle: text("job_title").notNull(),
  company: text("company").notNull(),
  city: text("city"),
  salary: text("salary"),
  matchScore: real("match_score").notNull().default(0),
  matchReasons: text("match_reasons", { mode: 'json' }).$type<string[]>().default(sql`'[]'`),
  status: text("status").notNull().default('new'),
  isViewed: integer("is_viewed", { mode: 'boolean' }).notNull().default(false),
  isApplied: integer("is_applied", { mode: 'boolean' }).notNull().default(false),
  isIgnored: integer("is_ignored", { mode: 'boolean' }).notNull().default(false),
  pushedAt: integer("pushed_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  viewedAt: integer("viewed_at", { mode: 'timestamp_ms' }),
  appliedAt: integer("applied_at", { mode: 'timestamp_ms' }),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  // Complex index: CREATE INDEX idx_jpr_user ON job_push_record USING btree (((user_id).user_id)),
  index("idx_jpr_status").on(table.status),
  index("idx_jpr_score").on(table.matchScore),
]);

export const careerAssistantMessage = sqliteTable("career_assistant_message", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  sessionId: text("session_id").notNull(),
  role: text("role").notNull(),
  content: text("content").notNull(),
  adviceType: text("advice_type"),
  /**
   * @type { actionType?: string, relatedJobId?: string, relatedSkill?: string, priority?: string }
   */
  metadata: text("metadata", { mode: 'json' }),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
  index("idx_cam_session").on(table.sessionId),
  index("idx_cam_created").on(table.createdAt),
]);

export const careerAssistantSession = sqliteTable("career_assistant_session", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull(),
  sessionType: text("session_type").notNull().default('advice'),
  title: text("title"),
  lastMessage: text("last_message"),
  lastAdviceType: text("last_advice_type"),
  isRead: integer("is_read", { mode: 'boolean' }).notNull().default(false),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  // Complex index: CREATE INDEX idx_cas_user ON career_assistant_session USING btree (((user_id).user_id)),
]);

export const learningPlanItem = sqliteTable("learning_plan_item", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  planId: text("plan_id").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  skillId: text("skill_id"),
  taskType: text("task_type").notNull().default('learn'),
  plannedDate: text("planned_date").notNull(),
  durationMinutes: integer("duration_minutes").notNull().default(60),
  status: text("status").notNull().default('pending'),
  priority: integer("priority").notNull().default(2),
  orderIndex: integer("order_index").notNull().default(0),
  completedAt: integer("completed_at", { mode: 'timestamp_ms' }),
  originalDate: text("original_date"),
  adjustmentReason: text("adjustment_reason"),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
  index("idx_plan_item_plan").on(table.planId),
  index("idx_plan_item_date").on(table.plannedDate),
]);

export const learningPlan = sqliteTable("learning_plan", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull(),
  planName: text("plan_name").notNull(),
  targetSkill: text("target_skill"),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  status: text("status").notNull().default('active'),
  totalTasks: integer("total_tasks").notNull().default(0),
  completedTasks: integer("completed_tasks").notNull().default(0),
  autoAdjust: integer("auto_adjust", { mode: 'boolean' }).notNull().default(true),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  // Complex index: CREATE INDEX idx_learning_plan_user ON learning_plan USING btree (((user_id).user_id)),
]);

export const skillGraphEdge = sqliteTable("skill_graph_edge", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  fromNodeId: text("from_node_id").notNull(),
  toNodeId: text("to_node_id").notNull(),
  relationType: text("relation_type").notNull().default('prerequisite'),
  weight: real("weight").notNull().default(1.0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
]);

export const skillGraphNode = sqliteTable("skill_graph_node", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  skillId: text("skill_id").notNull(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description"),
  level: integer("level").notNull().default(1),
  xPos: real("x_pos"),
  yPos: real("y_pos"),
  relatedCourseIds: text("related_course_ids", { mode: 'json' }).$type<string[]>().default(sql`'[]'`),
  relatedTaskIds: text("related_task_ids", { mode: 'json' }).$type<string[]>().default(sql`'[]'`),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const salaryCalcRecord = sqliteTable("salary_calc_record", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  city: text("city").notNull(),
  grossSalary: real("gross_salary").notNull(),
  socialInsurance: real("social_insurance").notNull().default(0),
  housingFund: real("housing_fund").notNull().default(0),
  incomeTax: real("income_tax").notNull().default(0),
  netSalary: real("net_salary").notNull().default(0),
  socialBase: real("social_base"),
  fundBase: real("fund_base"),
  fundRatio: real("fund_ratio"),
  yearEndBonus: real("year_end_bonus"),
  annualNetIncome: real("annual_net_income"),
  /**
   * @type { pension: number; medical: number; unemployment: number; injury: number; maternity: number; specialDeduction: number; taxBracket: string }
   */
  details: text("details", { mode: 'json' }).notNull().default(sql`'{}'`),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const note = sqliteTable("note", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  content: text("content").notNull(),
  category: text("category").notNull().default('general'),
  tags: text("tags", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  isPinned: integer("is_pinned", { mode: 'boolean' }).notNull().default(false),
  wordCount: integer("word_count").notNull().default(0),
  relatedSkill: text("related_skill"),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const calendarEvent = sqliteTable("calendar_event", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  description: text("description"),
  eventType: text("event_type").notNull().default('general'),
  eventDate: text("event_date").notNull(),
  startTime: text("start_time"),
  endTime: text("end_time"),
  location: text("location"),
  relatedTaskId: text("related_task_id"),
  relatedCompany: text("related_company"),
  priority: text("priority").notNull().default('medium'),
  isAllDay: integer("is_all_day", { mode: 'boolean' }).notNull().default(false),
  reminderMinutesBefore: integer("reminder_minutes_before"),
  isReminderSent: integer("is_reminder_sent", { mode: 'boolean' }).notNull().default(false),
  color: text("color"),
  status: text("status").notNull().default('pending'),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const jobCompetition = sqliteTable("job_competition", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  jobTitle: text("job_title").notNull(),
  jobType: text("job_type"),
  city: text("city"),
  totalApplicants: integer("total_applicants").notNull().default(0),
  totalPositions: integer("total_positions").notNull().default(0),
  acceptanceRate: real("acceptance_rate").notNull().default(0),
  hotLevel: text("hot_level").notNull().default('medium'),
  hotScore: integer("hot_score").notNull().default(50),
  avgSalary: real("avg_salary"),
  trendDirection: text("trend_direction").default('stable'),
  trendPercentage: real("trend_percentage").default(0),
  requiredSkills: text("required_skills", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const cityCostOfLiving = sqliteTable("city_cost_of_living", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  city: text("city").notNull(),
  avgRent: real("avg_rent").notNull().default(0),
  avgFood: real("avg_food").notNull().default(0),
  avgTransport: real("avg_transport").notNull().default(0),
  avgUtilities: real("avg_utilities").notNull().default(0),
  avgEntertainment: real("avg_entertainment").notNull().default(0),
  avgTotal: real("avg_total").notNull().default(0),
  costIndex: real("cost_index").notNull().default(100.00),
  avgSalary: real("avg_salary").notNull().default(0),
  disposableIncome: real("disposable_income").notNull().default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const growthReport = sqliteTable("growth_report", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  reportType: text("report_type").notNull(),
  periodStart: text("period_start").notNull(),
  periodEnd: text("period_end").notNull(),
  /**
   * @type { name: string; level: number }[]
   */
  skillsGained: text("skills_gained", { mode: 'json' }).notNull().default(sql`'[]'`),
  /**
   * @type { name: string; before: number; after: number }[]
   */
  skillsImproved: text("skills_improved", { mode: 'json' }).notNull().default(sql`'[]'`),
  taskCompletionRate: real("task_completion_rate").notNull().default(0),
  checkinDays: integer("checkin_days").notNull().default(0),
  totalStudyMinutes: integer("total_study_minutes").notNull().default(0),
  applicationCount: integer("application_count").notNull().default(0),
  interviewCount: integer("interview_count").notNull().default(0),
  offerCount: integer("offer_count").notNull().default(0),
  summary: text("summary"),
  highlights: text("highlights"),
  improvements: text("improvements"),
  nextGoals: text("next_goals"),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const wrongQuestion = sqliteTable("wrong_question", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  sourceType: text("source_type").notNull(),
  sourceId: text("source_id").notNull(),
  questionTitle: text("question_title").notNull(),
  questionContent: text("question_content"),
  userAnswer: text("user_answer"),
  correctAnswer: text("correct_answer"),
  analysis: text("analysis"),
  wrongCount: integer("wrong_count").notNull().default(1),
  isMastered: integer("is_mastered", { mode: 'boolean' }).notNull().default(false),
  category: text("category"),
  tags: text("tags", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  lastWrongAt: integer("last_wrong_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const courseRecommendation = sqliteTable("course_recommendation", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  platform: text("platform").notNull(),
  platformUrl: text("platform_url"),
  skillName: text("skill_name").notNull(),
  category: text("category"),
  difficulty: text("difficulty").notNull().default('beginner'),
  estimatedHours: real("estimated_hours"),
  priority: integer("priority").notNull().default(5),
  description: text("description"),
  coverUrl: text("cover_url"),
  rating: real("rating"),
  studentCount: integer("student_count"),
  instructor: text("instructor"),
  isFree: integer("is_free", { mode: 'boolean' }).notNull().default(false),
  tags: text("tags", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const companyReview = sqliteTable("company_review", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  companyName: text("company_name").notNull(),
  companyId: text("company_id"),
  overallRating: real("overall_rating").notNull().default(3.0),
  workLifeBalanceRating: real("work_life_balance_rating"),
  salaryRating: real("salary_rating"),
  growthRating: real("growth_rating"),
  cultureRating: real("culture_rating"),
  overtimeLevel: text("overtime_level"),
  realSalary: text("real_salary"),
  interviewExperience: text("interview_experience"),
  pros: text("pros"),
  cons: text("cons"),
  jobTitle: text("job_title"),
  employmentStatus: text("employment_status"),
  isAnonymous: integer("is_anonymous", { mode: 'boolean' }).notNull().default(true),
  helpfulCount: integer("helpful_count").notNull().default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const writtenExamRecord = sqliteTable("written_exam_record", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  category: text("category").notNull(),
  totalScore: integer("total_score").notNull().default(100),
  userScore: integer("user_score").notNull().default(0),
  correctCount: integer("correct_count").notNull().default(0),
  totalCount: integer("total_count").notNull().default(0),
  timeSpentSeconds: integer("time_spent_seconds").notNull().default(0),
  /**
   * @type { questionId: string; userAnswer: string; isCorrect: boolean }[]
   */
  answers: text("answers", { mode: 'json' }).notNull().default(sql`'[]'`),
  status: text("status").notNull().default('finished'),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const writtenExamQuestion = sqliteTable("written_exam_question", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  category: text("category").notNull().default('aptitude'),
  subCategory: text("sub_category"),
  questionType: text("question_type").notNull().default('single_choice'),
  title: text("title").notNull(),
  /**
   * @type { label: string; value: string }[]
   */
  options: text("options", { mode: 'json' }).notNull().default(sql`'[]'`),
  correctAnswer: text("correct_answer").notNull(),
  analysis: text("analysis"),
  difficulty: text("difficulty").notNull().default('medium'),
  score: integer("score").notNull().default(10),
  timeLimitSeconds: integer("time_limit_seconds"),
  tags: text("tags", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const mockInterviewMessage = sqliteTable("mock_interview_message", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  sessionId: text("session_id").notNull(),
  role: text("role").notNull(),
  content: text("content").notNull(),
  questionIndex: integer("question_index").notNull().default(0),
  sortOrder: integer("sort_order").notNull().default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
]);

export const mockInterviewSession = sqliteTable("mock_interview_session", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  jobType: text("job_type").notNull().default('data_engineer'),
  interviewType: text("interview_type").notNull().default('technical'),
  difficulty: text("difficulty").notNull().default('medium'),
  status: text("status").notNull().default('pending'),
  score: integer("score"),
  feedback: text("feedback"),
  strengths: text("strengths"),
  weaknesses: text("weaknesses"),
  suggestions: text("suggestions"),
  totalQuestions: integer("total_questions").notNull().default(5),
  currentQuestionIndex: integer("current_question_index").notNull().default(0),
  startedAt: integer("started_at", { mode: 'timestamp_ms' }),
  completedAt: integer("completed_at", { mode: 'timestamp_ms' }),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const milestoneReminder = sqliteTable("milestone_reminder", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  milestoneId: text("milestone_id").notNull(),
  remindDaysBefore: integer("remind_days_before").notNull().default(1),
  isEnabled: integer("is_enabled", { mode: 'boolean' }).notNull().default(true),
  lastRemindedAt: integer("last_reminded_at", { mode: 'timestamp_ms' }),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
  index("idx_milestone_reminder_milestone").on(table.milestoneId),
  index("idx_milestone_reminder_enabled").on(table.isEnabled),
]);

export const salaryPredictionLog = sqliteTable("salary_prediction_log", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  city: text("city").notNull(),
  jobType: text("job_type").notNull(),
  skills: text("skills", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  experienceYears: real("experience_years").notNull().default(0),
  predictedMin: integer("predicted_min").notNull().default(0),
  predictedMax: integer("predicted_max").notNull().default(0),
  predictedAvg: integer("predicted_avg").notNull().default(0),
  confidence: real("confidence").notNull().default(0),
  /**
   * @type { topPositive: string[]; topNegative: string[] }
   */
  factors: text("factors", { mode: 'json' }).notNull().default(sql`'{}'`),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
}, (table) => [
  // Complex index: CREATE INDEX idx_salary_prediction_user ON salary_prediction_log USING btree (((_created_by).user_id)),
]);

export const industryTrend = sqliteTable("industry_trend", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  jobType: text("job_type").notNull(),
  city: text("city").notNull(),
  period: text("period").notNull(),
  avgSalary: real("avg_salary").notNull().default(0),
  demandCount: integer("demand_count").notNull().default(0),
  topSkills: text("top_skills", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  trendDirection: text("trend_direction").notNull().default('stable'),
  trendPercentage: real("trend_percentage").notNull().default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
  index("idx_industry_trend_job").on(table.jobType),
  index("idx_industry_trend_city").on(table.city),
  index("idx_industry_trend_period").on(table.period),
]);

export const aiChatMessage = sqliteTable("ai_chat_message", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  sessionId: text("session_id").notNull(),
  role: text("role").notNull(),
  content: text("content").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
  index("idx_ai_chat_message_session").on(table.sessionId),
  index("idx_ai_chat_message_sort").on(table.sessionId, table.sortOrder),
]);

export const aiChatSession = sqliteTable("ai_chat_session", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull().default('新对话'),
  contextType: text("context_type").notNull().default('general'),
  /**
   * @type { targetJob?: string; skillName?: string }
   */
  contextData: text("context_data", { mode: 'json' }).notNull().default(sql`'{}'`),
  lastMessageAt: integer("last_message_at", { mode: 'timestamp_ms' }),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  // Complex index: CREATE INDEX idx_ai_chat_session_user ON ai_chat_session USING btree (((_created_by).user_id)),
  index("idx_ai_chat_session_context").on(table.contextType),
]);

export const studyCheckin = sqliteTable("study_checkin", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  checkinDate: text("checkin_date").notNull().default('CURRENT_DATE'),
  durationMinutes: integer("duration_minutes").notNull().default(0),
  content: text("content").notNull(),
  relatedSkills: text("related_skills", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  mood: text("mood").notNull().default('good'),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  // Complex index: CREATE UNIQUE INDEX idx_study_checkin_user_date ON study_checkin USING btree (((_created_by).user_id), checkin_date),
]);

export const interviewRecord = sqliteTable("interview_record", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  questionId: text("question_id").notNull(),
  status: text("status").notNull().default('unattempted'),
  isFavorite: integer("is_favorite", { mode: 'boolean' }).notNull().default(false),
  isWrong: integer("is_wrong", { mode: 'boolean' }).notNull().default(false),
  userAnswer: text("user_answer").notNull(),
  note: text("note").notNull(),
  attemptCount: integer("attempt_count").notNull().default(0),
  lastAttemptAt: integer("last_attempt_at", { mode: 'timestamp_ms' }),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
]);

export const interviewQuestion = sqliteTable("interview_question", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  content: text("content").notNull(),
  answer: text("answer").notNull(),
  category: text("category").notNull().default('technical'),
  jobType: text("job_type").notNull().default('data_engineer'),
  difficulty: text("difficulty").notNull().default('medium'),
  tags: text("tags", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  source: text("source").notNull(),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
  index("idx_interview_question_category").on(table.category),
  index("idx_interview_question_job_type").on(table.jobType),
  index("idx_interview_question_difficulty").on(table.difficulty),
]);

export const userResume = sqliteTable("user_resume", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  templateId: text("template_id"),
  title: text("title").notNull(),
  /**
   * @type { name: string; phone: string; email: string; city: string; jobIntention: string; avatarUrl: string }
   */
  personalInfo: text("personal_info", { mode: 'json' }).notNull().default(sql`'{}'`),
  /**
   * @type { school: string; major: string; degree: string; startDate: string; endDate: string; description: string }[]
   */
  education: text("education", { mode: 'json' }).notNull().default(sql`'[]'`),
  /**
   * @type { company: string; position: string; startDate: string; endDate: string; description: string }[]
   */
  experience: text("experience", { mode: 'json' }).notNull().default(sql`'[]'`),
  /**
   * @type { name: string; role: string; startDate: string; endDate: string; description: string; techStack: string[] }[]
   */
  projects: text("projects", { mode: 'json' }).notNull().default(sql`'[]'`),
  /**
   * @type { name: string; level: string }[]
   */
  skills: text("skills", { mode: 'json' }).notNull().default(sql`'[]'`),
  /**
   * @type { name: string; issuer: string; date: string }[]
   */
  certificates: text("certificates", { mode: 'json' }).notNull().default(sql`'[]'`),
  selfEvaluation: text("self_evaluation").notNull(),
  isDefault: integer("is_default", { mode: 'boolean' }).notNull().default(false),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
]);

export const resumeTemplate = sqliteTable("resume_template", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  templateKey: text("template_key").notNull().unique(),
  description: text("description").notNull(),
  previewUrl: text("preview_url").notNull(),
  styleCategory: text("style_category").notNull().default('classic'),
  isActive: integer("is_active", { mode: 'boolean' }).notNull().default(true),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
  uniqueIndex("resume_template_template_key_key").on(table.templateKey),
]);

export const careerStage = sqliteTable("career_stage", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  pathId: text("path_id").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  durationWeeks: integer("duration_weeks").notNull().default(4),
  requiredSkills: text("required_skills", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  tasks: text("tasks", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  resources: text("resources", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  isCompleted: integer("is_completed", { mode: 'boolean' }).notNull().default(false),
  completedAt: integer("completed_at", { mode: 'timestamp_ms' }),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
  index("idx_career_stage_path").on(table.pathId),
  index("idx_career_stage_sort").on(table.pathId, table.sortOrder),
]);

export const careerPath = sqliteTable("career_path", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  targetJob: text("target_job").notNull(),
  description: text("description").notNull(),
  durationMonths: integer("duration_months").notNull().default(3),
  status: text("status").notNull().default('planning'),
  currentStage: integer("current_stage").notNull().default(0),
  totalStages: integer("total_stages").notNull().default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  index("idx_career_path_status").on(table.status),
]);

export const taskSubTaskSkill = sqliteTable("task_sub_task_skill", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  subTaskId: text("sub_task_id").notNull(),
  skillId: text("skill_id").notNull(),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
  uniqueIndex("task_sub_task_skill_sub_task_id_skill_id_key").on(table.subTaskId, table.skillId),
]);

export const taskMilestoneSkill = sqliteTable("task_milestone_skill", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  milestoneId: text("milestone_id").notNull(),
  skillId: text("skill_id").notNull(),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
  uniqueIndex("task_milestone_skill_milestone_id_skill_id_key").on(table.milestoneId, table.skillId),
]);

export const taskGroupSkill = sqliteTable("task_group_skill", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  groupId: text("group_id").notNull(),
  skillId: text("skill_id").notNull(),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
  uniqueIndex("task_group_skill_group_id_skill_id_key").on(table.groupId, table.skillId),
]);

export const taskSubTask = sqliteTable("task_sub_task", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  milestoneId: text("milestone_id").notNull(),
  groupId: text("group_id").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  estimatedMinutes: integer("estimated_minutes").notNull().default(60),
  isCompleted: integer("is_completed", { mode: 'boolean' }).notNull().default(false),
  completedAt: integer("completed_at", { mode: 'timestamp_ms' }),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  index("idx_task_sub_task_milestone").on(table.milestoneId),
  index("idx_task_sub_task_group").on(table.groupId),
  index("idx_task_sub_task_sort").on(table.milestoneId, table.sortOrder),
]);

export const taskMilestone = sqliteTable("task_milestone", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  groupId: text("group_id").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  totalSubTasks: integer("total_sub_tasks").notNull().default(0),
  completedSubTasks: integer("completed_sub_tasks").notNull().default(0),
  progress: real("progress").notNull().default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  index("idx_task_milestone_group").on(table.groupId),
  index("idx_task_milestone_sort").on(table.groupId, table.sortOrder),
]);

export const taskGroup = sqliteTable("task_group", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  description: text("description").notNull(),
  relatedSkills: text("related_skills", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  priority: text("priority").notNull().default('medium'),
  status: text("status").notNull().default('in_progress'),
  dueDate: text("due_date"),
  totalMilestones: integer("total_milestones").notNull().default(0),
  totalSubTasks: integer("total_sub_tasks").notNull().default(0),
  completedSubTasks: integer("completed_sub_tasks").notNull().default(0),
  progress: real("progress").notNull().default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  index("idx_task_group_status").on(table.status),
]);

export const newsFetchLog = sqliteTable("news_fetch_log", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  source: text("source").notNull(),
  fetchedAt: integer("fetched_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  newCount: integer("new_count").notNull().default(0),
  status: text("status").notNull().default('success'),
  errorMsg: text("error_msg"),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
}, (table) => [
  index("idx_news_fetch_log_time").on(table.fetchedAt),
]);

export const newsReadStatus = sqliteTable("news_read_status", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull(),
  articleId: text("article_id").notNull(),
  readAt: integer("read_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  uniqueIndex("idx_news_read_user_article").on(table.userId, table.articleId),
]);

export const newsArticle = sqliteTable("news_article", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  content: text("content").notNull(),
  source: text("source").notNull(),
  sourceUrl: text("source_url").notNull().unique(),
  category: text("category").notNull().default('general'),
  tags: text("tags", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  isImportant: integer("is_important", { mode: 'boolean' }).notNull().default(sql`0`),
  importanceScore: integer("importance_score").notNull().default(0),
  importantCategory: text("important_category"),
  publishDate: integer("publish_date", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  index("idx_news_article_source").on(table.source),
  index("idx_news_article_category").on(table.category),
  index("idx_news_article_publish_date").on(table.publishDate),
  index("idx_news_article_is_important").on(table.isImportant),
  index("idx_news_article_important_category").on(table.importantCategory),
  uniqueIndex("idx_news_article_source_url").on(table.sourceUrl),
]);

export const learningResource = sqliteTable("learning_resource", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  platform: text("platform").notNull(),
  category: text("category").notNull().default('python'),
  isFree: integer("is_free", { mode: 'boolean' }).notNull().default(true),
  relatedSkill: text("related_skill").notNull(),
  url: text("url").notNull(),
  description: text("description").notNull(),
  duration: text("duration").notNull(),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const job = sqliteTable("job", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  company: text("company").notNull(),
  city: text("city").notNull(),
  salary: text("salary").notNull(),
  salaryMin: integer("salary_min"),
  salaryMax: integer("salary_max"),
  requirements: text("requirements").notNull(),
  description: text("description").notNull(),
  requiredSkills: text("required_skills", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  jobType: text("job_type").notNull().default('full_time'),
  source: text("source").notNull(),
  applyUrl: text("apply_url").notNull(),
  publishDate: integer("publish_date", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  index("idx_job_city").on(table.city),
  index("idx_job_job_type").on(table.jobType),
]);

export const news = sqliteTable("news", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  content: text("content").notNull(),
  source: text("source").notNull(),
  url: text("url").notNull(),
  category: text("category").notNull().default('industry'),
  tags: text("tags", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  publishDate: integer("publish_date", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  index("idx_news_category").on(table.category),
  index("idx_news_publish_date").on(table.publishDate),
]);

export const application = sqliteTable("application", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  company: text("company").notNull(),
  position: text("position").notNull(),
  city: text("city").notNull(),
  salary: text("salary").notNull(),
  applicationDate: text("application_date").notNull().default(sql`(date('now'))`),
  status: text("status").notNull().default('submitted'),
  applicationType: text("application_type").notNull().default('campus'),
  source: text("source").notNull(),
  notes: text("notes").notNull(),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const task = sqliteTable("task", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  title: text("title").notNull(),
  description: text("description").notNull(),
  relatedSkills: text("related_skills", { mode: 'json' }).$type<string[]>().notNull().default(sql`'[]'`),
  estimatedTime: integer("estimated_time").notNull().default(0),
  priority: text("priority").notNull().default('medium'),
  status: text("status").notNull().default('pending'),
  taskType: text("task_type").notNull().default('learning'),
  dueDate: text("due_date"),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const skillAssessmentHistory = sqliteTable("skill_assessment_history", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  skillId: text("skill_id").notNull(),
  masteryLevel: integer("mastery_level").notNull().default(0),
  assessmentDate: text("assessment_date").notNull().default('CURRENT_DATE'),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
]);

export const skill = sqliteTable("skill", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  category: text("category").notNull().default('programming_language'),
  description: text("description").notNull(),
  masteryLevel: integer("mastery_level").notNull().default(0),
  /**
   * @type { name: string; mastered: boolean }[]
   */
  knowledgePoints: text("knowledge_points", { mode: 'json' }).notNull().default(sql`'[]'`),
  selfRating: integer("self_rating").notNull().default(0),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
});

export const profile = sqliteTable("profile", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").notNull().unique(),
  name: text("name").notNull(),
  school: text("school").notNull(),
  department: text("department").notNull(),
  major: text("major").notNull(),
  grade: text("grade").notNull(),
  city: text("city").notNull(),
  jobIntention: text("job_intention").notNull(),
  contact: text("contact").notNull(),
  email: text("email").notNull(),
  bio: text("bio").notNull(),
  // System field: Creation time (auto-filled, do not modify)
  createdAt: integer("_created_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Creator (auto-filled, do not modify)
  createdBy: text("_created_by"),
  // System field: Update time (auto-filled, do not modify)
  updatedAt: integer("_updated_at", { mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  // System field: Updater (auto-filled, do not modify)
  updatedBy: text("_updated_by"),
}, (table) => [
  uniqueIndex("profile_user_id_key").on(table.userId),
]);

// table aliases
export const aiChatMessageTable = aiChatMessage;
export const aiChatSessionTable = aiChatSession;
export const applicationTable = application;
export const calendarEventTable = calendarEvent;
export const careerAssistantMessageTable = careerAssistantMessage;
export const careerAssistantSessionTable = careerAssistantSession;
export const careerPathTable = careerPath;
export const careerStageTable = careerStage;
export const cityCostOfLivingTable = cityCostOfLiving;
export const companyReviewTable = companyReview;
export const competitionTable = competition;
export const competitionReminderTable = competitionReminder;
export const competitionWorkTable = competitionWork;
export const courseRecommendationTable = courseRecommendation;
export const growthReportTable = growthReport;
export const industryTrendTable = industryTrend;
export const interviewQuestionTable = interviewQuestion;
export const interviewRecordTable = interviewRecord;
export const jobTable = job;
export const jobCompetitionTable = jobCompetition;
export const jobPushRecordTable = jobPushRecord;
export const learningPlanTable = learningPlan;
export const learningPlanItemTable = learningPlanItem;
export const learningResourceTable = learningResource;
export const milestoneReminderTable = milestoneReminder;
export const mockInterviewMessageTable = mockInterviewMessage;
export const mockInterviewSessionTable = mockInterviewSession;
export const newsTable = news;
export const newsArticleTable = newsArticle;
export const newsFetchLogTable = newsFetchLog;
export const newsReadStatusTable = newsReadStatus;
export const noteTable = note;
export const personalizedRecommendationTable = personalizedRecommendation;
export const profileTable = profile;
export const resumeTemplateTable = resumeTemplate;
export const salaryCalcRecordTable = salaryCalcRecord;
export const salaryPredictionLogTable = salaryPredictionLog;
export const skillTable = skill;
export const skillAssessmentHistoryTable = skillAssessmentHistory;
export const skillGraphEdgeTable = skillGraphEdge;
export const skillGraphNodeTable = skillGraphNode;
export const studyCheckinTable = studyCheckin;
export const taskTable = task;
export const taskGroupTable = taskGroup;
export const taskGroupSkillTable = taskGroupSkill;
export const taskMilestoneTable = taskMilestone;
export const taskMilestoneSkillTable = taskMilestoneSkill;
export const taskSubTaskTable = taskSubTask;
export const taskSubTaskSkillTable = taskSubTaskSkill;
export const userBehaviorLogTable = userBehaviorLog;
export const userResumeTable = userResume;
export const writtenExamQuestionTable = writtenExamQuestion;
export const writtenExamRecordTable = writtenExamRecord;
export const wrongQuestionTable = wrongQuestion;
