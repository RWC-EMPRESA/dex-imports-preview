import { API } from '../js/api.js';

document.addEventListener('DOMContentLoaded', () => {
  if (API.isAdminAuthenticated()) {
    window.location.href = '../';
    return;
  }

  const form = document.getElementById('adminLoginForm');
  const errBox = document.getElementById('loginErrorBox');
  const passInput = document.getElementById('loginPassword');
  const toggleBtn = document.getElementById('togglePassBtn');
  const submitBtn = document.getElementById('btnLoginSubmit');

  toggleBtn?.addEventListener('click', () => {
    const isPass = passInput.type === 'password';
    passInput.type = isPass ? 'text' : 'password';
    toggleBtn.innerHTML = isPass
      ? '<i class="fa-regular fa-eye-slash"></i>'
      : '<i class="fa-regular fa-eye"></i>';
  });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    errBox.style.display = 'none';

    const identifier = document.getElementById('loginIdentifier').value.trim();
    const password = passInput.value;

    if (!identifier || !password) {
      errBox.textContent = 'Preencha usuário e senha.';
      errBox.style.display = 'block';
      return;
    }

    const originalHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Verificando...';

    const res = await API.adminLogin(identifier, password);
    if (res.success) {
      window.location.href = '../';
    } else {
      errBox.textContent = res.error || 'Usuário ou senha inválidos.';
      errBox.style.display = 'block';
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHtml;
    }
  });
});
