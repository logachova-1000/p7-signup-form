const EMAIL_REGEX = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

const form = document.getElementById('subscribe-form');
const emailInput = document.getElementById('email');
const errorEl = document.getElementById('email-error');
const card = document.getElementById('subscribe-card');
const dialogEl = document.getElementById('success-dialog');
const userEmailEl = document.getElementById('user-email');

function setError(message){
  emailInput.setAttribute('aria-invalid','true');
  errorEl.textContent = message;
}
function clearError(){
  emailInput.setAttribute('aria-invalid','false');
  errorEl.textContent = '';
}

emailInput.addEventListener('input', () => {
  if (emailInput.value.trim() === '') { clearError(); return; }
  if (EMAIL_REGEX.test(emailInput.value.trim())) clearError();
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = emailInput.value.trim();

  if (!EMAIL_REGEX.test(value)) {
    setError('Please enter the valid email');
    emailInput.focus();
    return;
  }

  clearError();

  try { localStorage.setItem('subscribedEmail', value); } catch {}

  // ✅ Скрываем форму — остаётся только success-карточка на розовом фоне
  card.style.display = 'none';

  
  userEmailEl.textContent = value;
  if (typeof dialogEl.showModal === 'function') {
    dialogEl.showModal();
  } else {
    dialogEl.setAttribute('open', '');
  }
});

dialogEl.addEventListener('close', () => {
  // ✅ Возвращаем форму после закрытия success
  card.style.display = '';
  form.reset();
  clearError();
  emailInput.focus();
});
