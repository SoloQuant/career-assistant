import { axiosForBackend } from '@lark-apaas/client-toolkit/utils/getAxiosForBackend';
import type {
  MockInterviewSession,
  MockInterviewMessage,
  InterviewSessionListResponse,
  CreateMockInterviewRequest,
} from '@shared/api.interface';

export interface SubmitAnswerResult {
  nextQuestion?: string;
  isFinished: boolean;
  score?: number;
  feedback?: string;
}

export async function getSessions(
  params: { page?: number; pageSize?: number; jobType?: string } = {},
): Promise<InterviewSessionListResponse> {
  const { data } = await axiosForBackend.get('/api/mock-interview', { params });
  return data;
}

export async function getSessionDetail(id: string): Promise<{
  session: MockInterviewSession;
  messages: MockInterviewMessage[];
}> {
  const [sessionRes, messagesRes] = await Promise.all([
    axiosForBackend.get(`/api/mock-interview/${id}`),
    axiosForBackend.get(`/api/mock-interview/${id}/messages`),
  ]);
  return { session: sessionRes.data, messages: messagesRes.data };
}

export async function startInterview(
  payload: CreateMockInterviewRequest,
): Promise<MockInterviewSession> {
  // 第一步：创建面试会话（状态 pending）
  const createdRes = await axiosForBackend.post('/api/mock-interview', payload);
  const created: MockInterviewSession = createdRes.data;
  // 第二步：开启面试，生成第一道题
  const startRes = await axiosForBackend.post(`/api/mock-interview/${created.id}/start`);
  return startRes.data.session as MockInterviewSession;
}

export async function sendAnswer(
  id: string,
  payload: { answer: string },
): Promise<SubmitAnswerResult> {
  const { data } = await axiosForBackend.post(`/api/mock-interview/${id}/answer`, payload);
  return data;
}

export async function endInterview(id: string): Promise<MockInterviewSession> {
  const { data } = await axiosForBackend.post(`/api/mock-interview/${id}/end`);
  return data;
}

export async function getFeedback(id: string): Promise<MockInterviewSession> {
  const { data } = await axiosForBackend.get(`/api/mock-interview/${id}`);
  return data;
}

export async function deleteSession(id: string): Promise<void> {
  await axiosForBackend.delete(`/api/mock-interview/${id}`);
}
