// Little World: menu interaction and optional social link.
const menuButton = document.querySelector('.menu-toggle');
const menuPanel = document.querySelector('#site-menu');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? '메뉴 열기' : '메뉴 닫기');
  menuPanel.hidden = isOpen;
});

menuPanel.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuPanel.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', '메뉴 열기');
  });
});

// SNS 주소를 정하면 아래 빈 문자열을 실제 공개 링크로 바꾸세요.
const SOCIAL_URL = '';
const socialLink = document.querySelector('#social-link');
if (SOCIAL_URL.trim()) {
  socialLink.href = SOCIAL_URL;
  socialLink.target = '_blank';
  socialLink.rel = 'noopener noreferrer';
  socialLink.classList.remove('is-disabled');
  socialLink.removeAttribute('aria-disabled');
  socialLink.removeAttribute('title');
} else {
  socialLink.addEventListener('click', (event) => event.preventDefault());
}
