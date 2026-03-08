const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// 模拟用户数据库
const users = {
  'admin': 'admin123',
  'user1': 'password1',
  'test': 'test123'
};

// 统一的错误消息 - 安全最佳实践
const INVALID_CREDENTIALS_MESSAGE = '用户名或密码错误';

// 登录接口
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  // 验证请求参数
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: '请输入用户名和密码'
    });
  }

  // 检查用户名是否存在
  const storedPassword = users[username];

  // 安全策略：无论是用户名不存在还是密码错误，都返回相同的错误消息
  // 这样可以防止恶意用户通过错误消息探测有效用户名
  if (!storedPassword || storedPassword !== password) {
    return res.status(401).json({
      success: false,
      message: INVALID_CREDENTIALS_MESSAGE
    });
  }

  // 登录成功
  return res.status(200).json({
    success: true,
    message: '登录成功',
    user: {
      username: username
    }
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
