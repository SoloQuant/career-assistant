import type { NextFunction, Request, Response } from 'express';

/** 离线版本地用户：固定身份，免登录 */
export const LOCAL_USER = {
  userId: 'local-user',
  userName: '于子程',
  name: '于子程',
  email: 'yuzicheng@local',
  avatar: '',
  tenantId: 'local',
};

/** 给每个请求挂上本地用户上下文（替代平台网关注入） */
export function localUserMiddleware(req: Request, _res: Response, next: NextFunction) {
  (req as unknown as { userContext: typeof LOCAL_USER }).userContext = LOCAL_USER;
  next();
}

/** 离线版无需登录，装饰器保留为空实现，避免改动业务控制器 */
export function NeedLogin(): ClassDecorator & MethodDecorator {
  return (() => {
    /* no-op */
  }) as unknown as ClassDecorator & MethodDecorator;
}
