import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import CryptoJS from 'crypto-js';
import './Login.css';

// 加密密钥（实际项目中应从环境变量获取）
const ENCRYPTION_KEY = 'todo-app-secret-key-2024';

interface LoginFormData {
  username: string;
  password: string;
}

interface FormErrors {
  username?: string;
  password?: string;
}

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<LoginFormData>({
    username: '',
    password: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // 前端基础校验
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = '请输入用户名';
    }

    if (!formData.password) {
      newErrors.password = '请输入密码';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 密码加密函数
  const encryptPassword = (password: string): string => {
    return CryptoJS.AES.encrypt(password, ENCRYPTION_KEY).toString();
  };

  // 处理输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // 清除对应字段的错误
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
    // 清除登录错误
    if (loginError) {
      setLoginError('');
    }
  };

  // 处理表单提交
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setLoginError('');

    try {
      // 加密密码
      const encryptedPassword = encryptPassword(formData.password);

      // 发送登录请求
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username,
          password: encryptedPassword,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // 登录成功，保存 token 并跳转
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('username', formData.username);
        navigate('/todo');
      } else {
        setLoginError(data.message || '登录失败，请检查用户名和密码');
      }
    } catch (error) {
      setLoginError('网络错误，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">待办事项</h1>
        <h2 className="login-subtitle">用户登录</h2>

        <form onSubmit={handleSubmit} className="login-form">
          {/* 用户名输入框 */}
          <div className="form-group">
            <label htmlFor="username" className="form-label">
              用户名
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              className={`form-input ${errors.username ? 'input-error' : ''}`}
              placeholder="请输入用户名"
              autoComplete="username"
            />
            {errors.username && (
              <span className="error-message">{errors.username}</span>
            )}
          </div>

          {/* 密码输入框 */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              密码
            </label>
            <div className="password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className={`form-input ${errors.password ? 'input-error' : ''}`}
                placeholder="请输入密码"
                autoComplete="current-password"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? '隐藏密码' : '显示密码'}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {errors.password && (
              <span className="error-message">{errors.password}</span>
            )}
          </div>

          {/* 登录错误提示 */}
          {loginError && (
            <div className="login-error">
              {loginError}
            </div>
          )}

          {/* 登录按钮 */}
          <button
            type="submit"
            className="login-button"
            disabled={isLoading}
          >
            {isLoading ? '登录中...' : '登录'}
          </button>
        </form>

        {/* 测试账号提示 */}
        <div className="test-account">
          <p>测试账号：admin / admin123</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
