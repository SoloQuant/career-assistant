import { Injectable } from '@nestjs/common';

/**
 * 离线版"能力服务"：替代平台 AI 插件（intelligent_task_splitter / task_skill_auto_recognition）。
 * 用本地规则实现，保证断网、无账号时任务拆分与技能识别仍然可用。
 */

type SplitSubTask = { name: string; description: string; estimatedMinutes: number };
type SplitMilestone = { name: string; description: string; subTasks: SplitSubTask[] };

const PHASES = [
  { name: '需求梳理与资料准备', hint: '明确目标、范围与验收标准，收集必要资料' },
  { name: '核心任务推进', hint: '按优先级完成主体工作，产出关键成果' },
  { name: '验证与优化', hint: '自测、复盘问题并迭代改进' },
  { name: '总结与交付', hint: '整理成果、沉淀经验并完成交付' },
];

function splitSentences(text: string): string[] {
  return text
    .split(/[。；;\n\r]+/)
    .map((s) => s.replace(/^\s*[\d一二三四五六七八九十]+[.、)]\s*/, '').trim())
    .filter((s) => s.length > 0);
}

@Injectable()
export class CapabilityService {
  load(_name: string) {
    return {
      call: async (_method: string, input: unknown) => this.run(_name, input),
    };
  }

  private run(name: string, input: unknown) {
    const data = (input ?? {}) as Record<string, unknown>;
    if (name.includes('split')) {
      return this.split(String(data.task_name ?? ''), String(data.task_description ?? ''));
    }
    if (name.includes('recognition')) {
      return this.recognize(String(data.task_info ?? '{}'), String(data.skill_library ?? ''));
    }
    return {};
  }

  /** 规则化任务拆分：按描述句子对齐到 3~4 个阶段 */
  private split(title: string, description: string): { milestones: SplitMilestone[] } {
    const sentences = splitSentences(description);
    const phaseCount = sentences.length >= 3 ? 3 : sentences.length === 2 ? 2 : 3;
    const picked = PHASES.slice(0, Math.max(phaseCount, 2));

    const milestones: SplitMilestone[] = picked.map((phase, i) => {
      const seed = sentences[i] ?? '';
      const subCount = sentences.length > 0 ? Math.min(3, Math.max(2, Math.ceil(sentences.length / picked.length))) : 2;
      const subTasks: SplitSubTask[] = [];
      for (let j = 0; j < subCount; j++) {
        const detail = sentences[(i * subCount + j) % Math.max(sentences.length, 1)] ?? phase.hint;
        subTasks.push({
          name: `${phase.name}·步骤${j + 1}`,
          description: detail || phase.hint,
          estimatedMinutes: 60,
        });
      }
      return {
        name: `${i + 1}. ${phase.name}`,
        description: seed ? `${phase.hint}；要点：${seed}` : phase.hint,
        subTasks,
      };
    });

    return { milestones };
  }

  /** 规则化技能识别：用技能库中的名称去匹配任务文本 */
  private recognize(taskInfoJson: string, skillLibrary: string) {
    let info: {
      title?: string;
      description?: string;
      milestones?: Array<{ name?: string; description?: string; subTasks?: Array<{ name?: string; description?: string }> }>;
    } = {};
    try {
      info = JSON.parse(taskInfoJson);
    } catch {
      info = {};
    }

    const library = skillLibrary
      .split(/[,，\n\r;；|]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const allText = [
      info.title ?? '',
      info.description ?? '',
      ...(info.milestones ?? []).flatMap((m) => [
        m.name ?? '',
        m.description ?? '',
        ...(m.subTasks ?? []).flatMap((s) => [s.name ?? '', s.description ?? '']),
      ]),
    ]
      .join(' ')
      .toLowerCase();

    const match = (text: string): string[] => {
      const t = text.toLowerCase();
      return library.filter((name) => t.includes(name.toLowerCase()));
    };

    const overall = library.filter((name) => allText.includes(name.toLowerCase()));

    return {
      overall_task_skills: overall,
      milestones: (info.milestones ?? []).map((m) => ({
        milestone_name: m.name ?? '',
        skills: match(`${m.name ?? ''} ${m.description ?? ''}`),
        subtasks: (m.subTasks ?? []).map((s) => ({
          subtask_name: s.name ?? '',
          skills: match(`${s.name ?? ''} ${s.description ?? ''}`),
        })),
      })),
    };
  }
}
