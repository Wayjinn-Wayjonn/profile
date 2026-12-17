const switcher = document.getElementById('language');
const version = new URL(location.href);
function setLanguage(language) {
  const chinese = language === 'zh';
  document.documentElement.lang = chinese ? 'zh-Hans' : 'en';
  document.querySelectorAll('[data-lang]').forEach(item => {
    item.hidden = item.dataset.lang !== language;
  });
  switcher.lang = chinese ? 'en' : 'zh-Hans';
  switcher.textContent = chinese ? 'English' : '中文';
  switcher.hidden = false;
  document.querySelector('nav').setAttribute('aria-label', chinese ? '联系方式与语言' : 'Contact and language');
}
setLanguage(version.searchParams.get('lang') === 'zh' ? 'zh' : 'en');
switcher.addEventListener('click', () => {
  const zh = document.documentElement.lang === 'en';
  setLanguage(zh ? 'zh' : 'en');
  if (location.protocol === 'https:' || location.protocol === 'http:') {
    const url = new URL(location.href);
    if (zh) url.searchParams.set('lang', 'zh');
    else url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
});
