const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const CryptoJS = require('crypto-js');

const app = express();
const PORT = 3001;

// 用于解密传输密码的密钥（需与前端保持一致）
const ENCRYPTION_KEY = 'todo-app-secret-key-2024';

// 中间件
app.use(cors());
app.use(express.json());

// 模拟用户数据库（实际项目中应使用真实数据库）
const users = [
  {
    id: 1,
    username: 'admin',
    // 密码: password123 的 bcrypt 哈希值
    passwordHash: bcrypt.hashSync('password123', 10),
  },
  {
    id: 2,
    username: 'user',
    // 密码: user123 的 bcrypt 哈希值
    passwordHash: bcrypt.hashSync('user123', 10),
  },
];

/**
 * 解密前端传输的加密密码
 */
function decryptPassword(encryptedPassword) {
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedPassword, ENCRYPTION_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    return null;
  }
}

/**
 * 生成简单的 JWT-like token（实际项目中应使用 jsonwebtoken 库）
 */
function generateToken(userId, username) {
  const payload = {
    userId,
    username,
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24小时后过期
  };
  return Buffer.from(JSON.stringify(payload)).toString('base64');
}

// 登录接口
app.post('/api/login', (req, res) => {
  const { username, password: encryptedPassword } = req.body;

  // 参数校验
  if (!username || !encryptedPassword) {
    return res.status(400).json({
      success: false,
      message: '用户名和密码不能为空',
    });
  }

  // 解密密码
  const password = decryptPassword(encryptedPassword);
  if (!password) {
    return res.status(400).json({
      success: false,
      message: '密码解密失败',
    });
  }

  // 查找用户
  const user = users.find(u => u.username === username);
  if (!user) {
    return res.status(401).json({
      success: false,
      message: '用户名或密码错误',
    });
  }

  // 验证密码
  const isPasswordValid = bcrypt.compareSync(password, user.passwordHash);
  if (!isPasswordValid) {
    return res.status(401).json({
      success: false,
      message: '用户名或密码错误',
    });
  }

  // 生成 token
  const token = generateToken(user.id, user.username);

  // 登录成功
  res.json({
    success: true,
    message: '登录成功',
    token,
    user: {
      id: user.id,
      username: user.username,
    },
  });
});

// 健康检查接口
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`后端服务器运行在 http://localhost:${PORT}`);
  console.log('测试账号:');
  console.log('  - admin / password123');
  console.log('  - user / user123');
});
