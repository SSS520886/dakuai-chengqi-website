var SITE_CONFIG = {
  owner: 'SSS520886',
  repo: 'dakuai-chengqi-website',
  issuesUrl: 'https://github.com/SSS520886/dakuai-chengqi-website/issues',
  changelogUrl: 'https://aka.doubaocdn.com/s/TGze2hPU1R'
};

document.addEventListener('DOMContentLoaded', function () {
  var links = document.querySelectorAll('.nav-links a');
  var current = location.pathname.split('/').pop() || 'index.html';
  links.forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === current) link.classList.add('active');
  });

  var issueLink = document.querySelector('[data-issues-link]');
  var issueNote = document.querySelector('[data-issues-note]');
  var repoInfo = getGitHubRepoInfo();

  if (issueLink) {
    issueLink.href = repoInfo ? repoInfo.issuesUrl : SITE_CONFIG.issuesUrl;
    issueLink.textContent = '打开 GitHub Issues 反馈';
    issueLink.removeAttribute('disabled');
  }

  if (issueNote) {
    issueNote.textContent = '问题、建议和作品反馈会进入公开仓库 Issues；本站点为静态托管，不使用自建后端保存留言。';
  }

  updateCanonicalUrl();
  setupRevealAnimations();
  setupHeaderScroll();

  var changelogList = document.querySelector('#changelog-list');
  if (changelogList) {
    fetch('assets/data/changelog.json')
      .then(function (response) {
        if (!response.ok) throw new Error('local changelog unavailable');
        return response.json();
      })
      .catch(function () { return fetch(SITE_CONFIG.changelogUrl).then(function (response) { return response.json(); }); })
      .then(function (data) { renderChangelog(data.entries || []); })
      .catch(function () {
        changelogList.innerHTML = '<div class="card empty-state">更新日志数据暂时加载失败，请稍后刷新页面重试。</div>';
      });
  }
});

function getGitHubRepoInfo() {
  var host = location.hostname;
  if (!host || host.indexOf('.github.io') === -1) return null;

  var owner = host.replace('.github.io', '');
  var pathParts = location.pathname.split('/').filter(Boolean);
  var repo = pathParts[0] || SITE_CONFIG.repo;
  if (!owner) owner = SITE_CONFIG.owner;

  return {
    owner: owner,
    repo: repo,
    issuesUrl: 'https://github.com/' + owner + '/' + repo + '/issues'
  };
}

function updateCanonicalUrl() {
  var canonical = document.querySelector('link[rel="canonical"]');
  var ogUrl = document.querySelector('meta[property="og:url"]');
  if (!canonical) return;

  var pageUrl = location.origin + location.pathname;
  canonical.href = pageUrl;
  if (ogUrl) ogUrl.setAttribute('content', pageUrl);
}

function setupRevealAnimations() {
  var targets = document.querySelectorAll('.card, .section-title, .metric, .notice');
  targets.forEach(function (target) { target.classList.add('reveal'); });

  if (!('IntersectionObserver' in window)) {
    targets.forEach(function (target) { target.classList.add('in-view'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(function (target) { observer.observe(target); });
}

function setupHeaderScroll() {
  var header = document.querySelector('.site-header');
  if (!header) return;

  var update = function () {
    header.classList.toggle('scrolled', window.scrollY > 12);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function renderChangelog(entries) {
  var list = document.querySelector('#changelog-list');
  if (!list) return;
  list.innerHTML = '';

  if (!entries.length) {
    list.innerHTML = '<div class="card empty-state">暂时没有可展示的版本记录。</div>';
    return;
  }

  entries.forEach(function (entry) {
    var card = document.createElement('article');
    card.className = 'changelog-entry reveal';

    var head = document.createElement('div');
    head.className = 'changelog-head';
    var title = document.createElement('h3');
    title.textContent = 'V' + entry.version;
    var date = document.createElement('span');
    date.className = 'changelog-date';
    date.textContent = entry.date + (entry.title ? ' · ' + entry.title : '');
    head.appendChild(title);
    head.appendChild(date);
    card.appendChild(head);

    (entry.sections || []).forEach(function (section) {
      var sectionBox = document.createElement('div');
      sectionBox.className = 'changelog-section';
      var h4 = document.createElement('h4');
      h4.textContent = section.heading;
      sectionBox.appendChild(h4);
      var ul = document.createElement('ul');
      (section.items || []).forEach(function (item) {
        var li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
      });
      sectionBox.appendChild(ul);
      card.appendChild(sectionBox);
    });

    list.appendChild(card);
  });
}
