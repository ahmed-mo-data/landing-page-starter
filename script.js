const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = form.elements.email;
    if (!form.checkValidity()) {
      status.textContent = 'راجع الحقول الناقصة أو البريد غير الصحيح.';
      return;
    }
    status.textContent = 'تم التحقق من البيانات. اربط الفورم بعنوانك لإرسالها.';
    email.value = '';
  });
}
