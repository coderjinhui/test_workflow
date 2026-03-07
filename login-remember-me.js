// 登录页面记住密码功能
function setupRememberMe() {
  const checkbox = document.getElementById('remember-me');
  const emailInput = document.getElementById('email');
  
  // 页面加载时恢复保存的邮箱
  const savedEmail = localStorage.getItem('remembered_email');
  if (savedEmail) {
    emailInput.value = savedEmail;
    checkbox.checked = true;
  }
  
  // 登录时保存或清除
  document.getElementById('login-form').addEventListener('submit', () => {
    if (checkbox.checked) {
      localStorage.setItem('remembered_email', emailInput.value);
    } else {
      localStorage.removeItem('remembered_email');
    }
  });
}

module.exports = { setupRememberMe };
