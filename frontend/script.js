const API_URL = 'http://localhost:3000';

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const errorDiv = document.getElementById('errorMessage');
  const successDiv = document.getElementById('successMessage');
  const submitBtn = document.querySelector('.login-btn');

  // 隐藏之前的消息
  errorDiv.style.display = 'none';
  successDiv.style.display = 'none';

  // 禁用按钮防止重复提交
  submitBtn.disabled = true;
  submitBtn.textContent = '登录中...';

  try {
    const response = await fetch(`${API_URL}/api/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (data.success) {
      // 登录成功
      successDiv.textContent = data.message;
      successDiv.style.display = 'block';
      // 清空表单
      document.getElementById('loginForm').reset();
    } else {
      // 登录失败 - 显示统一的错误消息
      errorDiv.textContent = data.message;
      errorDiv.style.display = 'block';
      // 用户可以重新输入，表单不清空
    }
  } catch (error) {
    // 网络错误
    errorDiv.textContent = '网络错误，请稍后重试';
    errorDiv.style.display = 'block';
  } finally {
    // 恢复按钮状态，允许用户重新尝试
    submitBtn.disabled = false;
    submitBtn.textContent = '登录';
  }
});

// 当用户开始输入时，隐藏错误消息
document.getElementById('username').addEventListener('input', hideMessages);
document.getElementById('password').addEventListener('input', hideMessages);

function hideMessages() {
  document.getElementById('errorMessage').style.display = 'none';
  document.getElementById('successMessage').style.display = 'none';
}
