// 사이드바 네비게이션 버튼 클릭 시 부드러운 스크롤
document
  .querySelectorAll('.sidebar-nav button[data-target]')
  .forEach((button) => {
    button.addEventListener('click', () => {
      const selector = button.getAttribute('data-target');
      if (!selector) return;
      const target = document.querySelector(selector);
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

// 테마 토글 (다크 / 라이트)
const THEME_KEY = 'intro-theme';
const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme) {
  if (theme === 'light') {
    document.documentElement.classList.add('light');
    if (themeToggle) themeToggle.textContent = '☀️';
  } else {
    document.documentElement.classList.remove('light');
    if (themeToggle) themeToggle.textContent = '🌙';
  }
}

const savedTheme = window.localStorage.getItem(THEME_KEY);
applyTheme(savedTheme || 'dark');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isLight = document.documentElement.classList.contains('light');
    const nextTheme = isLight ? 'dark' : 'light';
    applyTheme(nextTheme);
    window.localStorage.setItem(THEME_KEY, nextTheme);
  });
}

// 스크롤 스파이: 현재 보고 있는 섹션의 네비게이션 활성화
const sections = document.querySelectorAll('main .section');
const navButtons = document.querySelectorAll('.sidebar-nav button[data-target]');

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = `#${entry.target.id}`;
      navButtons.forEach((btn) => {
        const target = btn.getAttribute('data-target');
        btn.classList.toggle('is-active', target === id);
      });
    });
  },
  {
    threshold: 0.4,
  }
);

sections.forEach((section) => spyObserver.observe(section));

