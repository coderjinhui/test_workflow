import CryptoJS from 'crypto-js';

// 用于传输加密的密钥（实际项目中应从环境变量获取）
const ENCRYPTION_KEY = 'todo-app-secret-key-2024';

/**
 * 使用 AES 加密密码进行安全传输
 */
export const encryptPassword = (password: string): string => {
  return CryptoJS.AES.encrypt(password, ENCRYPTION_KEY).toString();
};

/**
 * 解密密码（后端使用）
 */
export const decryptPassword = (encryptedPassword: string): string => {
  const bytes = CryptoJS.AES.decrypt(encryptedPassword, ENCRYPTION_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
};
