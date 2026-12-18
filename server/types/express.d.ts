import 'express';

declare global {
  namespace Express {
    interface Request {
      userContext: {
        userId: string;
        userName?: string;
        name?: string;
        email?: string;
        avatar?: string;
        tenantId?: string;
        appId?: string;
        env?: string;
        loginUrl?: string;
        userRoles?: string[];
      };
      __platform_data__?: Record<string, unknown>;
    }
  }
}
