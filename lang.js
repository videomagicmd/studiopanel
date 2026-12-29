// Русский текст стоит в разметке, английский — в data-en. Язык берём у браузера.
if (!/^(ru|uk|be|ro|kk)/i.test(navigator.language || 'ru')) {
  document.documentElement.lang = 'en';
  document.querySelectorAll('[data-en]').forEach(function (e) { e.textContent = e.dataset.en; });
}
var RELEASE = 'https://github.com/videomagicmd/studiopanel/releases/latest/download/';
document.querySelectorAll('[data-file]').forEach(function (a) { a.href = RELEASE + a.dataset.file; });
