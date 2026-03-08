import CryptoJS from 'crypto-js';

// 加密密钥（与前端保持一致）
const ENCRYPTION_KEY = 'todo-app-secret-key-2024';

// 模拟用户数据
const MOCK_USERS = [
  { username: 'admin', password: 'admin123' },
  { username: 'user', password: 'user123' },
];

// 解密密码
const decryptPassword = (encryptedPassword: string): string => {
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedPassword, ENCRYPTION_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch {
    return '';
  }
};

// 生成模拟 token
const generateToken = (username: string): string => {
  const payload = {
    username,
    timestamp: Date.now(),
  };
  return btoa(JSON.stringify(payload));
};

// 模拟登录 API
export const mockLogin = async (
  username: string,
  encryptedPassword: string
): Promise<{ success: boolean; message: string; token?: string }> => {
  // 模拟网络延迟
  await new Promise((resolve) => setTimeout(resolve, 800));

  // 解密密码
  const password = decryptPassword(encryptedPassword);

  if (!password) {
    return {
      success: false,
      message: '密码解密失败',
    };
  }

  // 验证用户
  const user = MOCK_USERS.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    return {
      success: true,
      message: '登录成功',
      token: generateToken(username),
    };
  }

  return {
    success: false,
    message: '用户名或密码错误',
  };
};

// 模拟 fetch 拦截
export const setupMockApi = () => {
  const originalFetch = window.fetch;

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input.toString();

    // 拦截登录请求
    if (url === '/api/login' && init?.method === 'POST') {
      const body = JSON.parse(init.body as string);
      const result = await mockLogin(body.username, body.password);

      return new Response(JSON.stringify(result), {
        status: result.success ? 200 : 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 其他请求正常处理
    return originalFetch(input, init);
  };
};
