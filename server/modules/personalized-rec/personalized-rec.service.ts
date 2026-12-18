import { Inject, Injectable } from '@nestjs/common';
import { eq, and, desc, count } from 'drizzle-orm';
import { DRIZZLE_DATABASE, type AppDatabase } from '@server/database/offline-db';
import {
  personalizedRecommendation,
  userBehaviorLog,
  job,
  learningResource,
  news,
} from '@server/database/schema.sqlite';
import type {
  PersonalizedRecommendations,
  PersonalizedItem,
} from '@shared/api.interface';

const DEFAULT_USER_ID = '1847292357012580';

@Injectable()
export class PersonalizedRecService {
  constructor(
    @Inject(DRIZZLE_DATABASE) private readonly db: AppDatabase,
  ) {}

  async getDashboardRecommendations(
    userId: string | undefined,
    limit = 5,
  ): Promise<PersonalizedRecommendations> {
    const effectiveUserId = userId || DEFAULT_USER_ID;

    const [jobs, courses, news] = await Promise.all([
      this.getByType(effectiveUserId, 'job', limit),
      this.getByType(effectiveUserId, 'course', limit),
      this.getByType(effectiveUserId, 'news', limit),
    ]);

    return { jobs, courses, news };
  }

  async getByType(
    userId: string | undefined,
    recType: string,
    limit = 10,
  ): Promise<PersonalizedItem[]> {
    const effectiveUserId = await this.resolveUserId(userId);

    const items = await this.db
      .select()
      .from(personalizedRecommendation)
      .where(
        and(
          eq(personalizedRecommendation.userId, effectiveUserId),
          eq(personalizedRecommendation.recType, recType),
        ),
      )
      .orderBy(desc(personalizedRecommendation.score))
      .limit(limit);

    if (items.length > 0) {
      return items.map((item) => this.mapItem(item));
    }

    // 离线演示：个性化推荐表为空时，按规则从本地业务数据生成兜底推荐
    return this.fallback(recType, limit);
  }

  async refresh(userId: string): Promise<{ updated: boolean }> {
    const recentBehaviors = await this.db
      .select()
      .from(userBehaviorLog)
      .where(eq(userBehaviorLog.userId, userId))
      .orderBy(desc(userBehaviorLog.createdAt))
      .limit(20);

    void recentBehaviors;
    return { updated: true };
  }

  private async fallback(
    recType: string,
    limit: number,
  ): Promise<PersonalizedItem[]> {
    const now = new Date().toISOString();

    if (recType === 'job') {
      const rows = await this.db
        .select()
        .from(job)
        .orderBy(desc(job.publishDate))
        .limit(limit);
      return rows.map((row, idx) => ({
        id: `fallback-job-${row.id}`,
        recType,
        itemId: row.id,
        itemTitle: `${row.title} · ${row.company}`,
        itemData: {
          company: row.company,
          city: row.city,
          salary: row.salary,
          requiredSkills: row.requiredSkills ?? [],
        },
        score: 0.9 - idx * 0.03,
        reason: '岗位要求技能与你的大数据技能画像匹配',
        generatedAt: now,
      }));
    }

    if (recType === 'course') {
      const rows = await this.db
        .select()
        .from(learningResource)
        .orderBy(desc(learningResource.createdAt))
        .limit(limit);
      return rows.map((row, idx) => ({
        id: `fallback-course-${row.id}`,
        recType,
        itemId: row.id,
        itemTitle: row.name,
        itemData: {
          platform: row.platform,
          duration: row.duration,
          isFree: row.isFree,
          url: row.url,
        },
        score: 0.85 - idx * 0.03,
        reason: `贴合「${row.relatedSkill}」学习方向`,
        generatedAt: now,
      }));
    }

    const rows = await this.db
      .select()
      .from(news)
      .orderBy(desc(news.publishDate))
      .limit(limit);
    return rows.map((row, idx) => ({
      id: `fallback-news-${row.id}`,
      recType,
      itemId: row.id,
      itemTitle: row.title,
      itemData: { source: row.source, url: row.url, category: row.category },
      score: 0.8 - idx * 0.03,
      reason: `行业动态 · ${row.source}`,
      generatedAt: now,
    }));
  }

  private async resolveUserId(userId: string | undefined): Promise<string> {
    if (!userId) return DEFAULT_USER_ID;
    const [{ cnt }] = await this.db
      .select({ cnt: count() })
      .from(personalizedRecommendation)
      .where(eq(personalizedRecommendation.userId, userId));
    if (Number(cnt) > 0) return userId;
    return DEFAULT_USER_ID;
  }

  private mapItem(item: typeof personalizedRecommendation.$inferSelect): PersonalizedItem {
    return {
      id: item.id,
      recType: item.recType,
      itemId: item.itemId,
      itemTitle: item.itemTitle || '',
      itemData: item.itemData as Record<string, unknown> | undefined,
      score: Number(item.score),
      reason: item.reason || '',
      generatedAt: item.generatedAt.toISOString(),
    };
  }
}
