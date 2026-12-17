(function () {
  if (window.self !== window.top) return;

  var cssLink = document.querySelector('link[href*="wiki.css"]');
  var href = cssLink ? cssLink.getAttribute('href') : './wiki.css';
  var prefix = href && href.indexOf('../') === 0 ? '../' : './';

  var GROUPS = [
    {
      label: '01 · AI Start Guide',
      items: [
        { title: 'Static Wiki Index', path: 'index.html' },
        { title: 'AI Start Guide', path: 'ai-start.html' },
      ],
    },
    {
      label: '02 · Core Engine (14)',
      items: [
        { title: 'Reticulum Orchestrator', path: 'core/reticulum.html' },
        { title: 'Identity', path: 'core/identity.html' },
        { title: 'Destination', path: 'core/destination.html' },
        { title: 'Packet', path: 'core/packet.html' },
        { title: 'Transport', path: 'core/transport.html' },
        { title: 'Link', path: 'core/link.html' },
        { title: 'Channel', path: 'core/channel.html' },
        { title: 'Buffer', path: 'core/buffer.html' },
        { title: 'Resource', path: 'core/resource.html' },
        { title: 'Stamps', path: 'core/stamps.html' },
        { title: 'Storage', path: 'core/storage.html' },
        { title: 'Discovery', path: 'core/discovery.html' },
        { title: 'Resolver', path: 'core/resolver.html' },
        { title: 'Known-Good Test Vectors', path: 'core/test-vectors.html' },
      ],
    },
    {
      label: '03 · Cryptography (4)',
      items: [
        { title: 'X25519 Key Exchange', path: 'crypto/x25519.html' },
        { title: 'Ed25519 Signatures', path: 'crypto/ed25519.html' },
        { title: 'HKDF & SHA-256', path: 'crypto/hkdf-sha256.html' },
        { title: 'Token (AES-256-CBC + HMAC)', path: 'crypto/token-aes-hmac.html' },
      ],
    },
    {
      label: '04 · Interfaces (11)',
      items: [
        { title: 'Interface Base', path: 'interfaces/interface-base.html' },
        { title: 'Local Interface', path: 'interfaces/local.html' },
        { title: 'Auto Interface', path: 'interfaces/auto.html' },
        { title: 'TCP Interface', path: 'interfaces/tcp.html' },
        { title: 'Backbone Interface', path: 'interfaces/backbone.html' },
        { title: 'UDP Interface', path: 'interfaces/udp.html' },
        { title: 'RNode & RNode Multi', path: 'interfaces/rnode.html' },
        { title: 'Serial, KISS & AX.25', path: 'interfaces/serial-kiss.html' },
        { title: 'Pipe Interface', path: 'interfaces/pipe.html' },
        { title: 'I2P Interface + Setup', path: 'interfaces/i2p.html' },
        { title: 'Weave Interface', path: 'interfaces/weave.html' },
      ],
    },
    {
      label: '05 · CLI Utilities (1)',
      items: [{ title: 'Built-In RNS Utilities', path: 'utilities/utilities.html' }],
    },
  ];

  var main = document.querySelector('main.page');
  if (!main) return;

  var curPath = window.location.pathname.replace(/\/+$/, '');
  function isCurrent(relPath) {
    if (relPath === 'index.html' && (curPath.endsWith('/wiki') || curPath.endsWith('/wiki/index.html'))) {
      return true;
    }
    return curPath.endsWith('/' + relPath) || (prefix === './' && curPath.endsWith('/' + relPath));
  }

  var shell = document.createElement('div');
  shell.className = 'wiki-shell';

  var sidebar = document.createElement('aside');
  sidebar.className = 'wiki-sidebar';
  sidebar.setAttribute('aria-label', 'Wiki folder navigation');

  var searchWrap = document.createElement('div');
  searchWrap.className = 'wiki-sidebar-search';
  var searchInput = document.createElement('input');
  searchInput.type = 'search';
  searchInput.placeholder = 'Filter 32 wiki files...';
  searchInput.setAttribute('aria-label', 'Filter wiki files');
  searchWrap.appendChild(searchInput);
  sidebar.appendChild(searchWrap);

  var navList = document.createElement('nav');
  navList.className = 'wiki-sidebar-groups';

  function renderGroups(query) {
    navList.innerHTML = '';
    var q = (query || '').trim().toLowerCase();
    GROUPS.forEach(function (group) {
      var matches = group.items.filter(function (item) {
        return !q || item.title.toLowerCase().indexOf(q) !== -1 || item.path.toLowerCase().indexOf(q) !== -1;
      });
      if (!matches.length) return;

      var sec = document.createElement('div');
      sec.className = 'wiki-sidebar-group';

      var heading = document.createElement('div');
      heading.className = 'wiki-sidebar-heading';
      heading.textContent = group.label;
      sec.appendChild(heading);

      matches.forEach(function (item) {
        var link = document.createElement('a');
        link.className = 'wiki-sidebar-link' + (isCurrent(item.path) ? ' is-active' : '');
        link.href = prefix + item.path;
        link.textContent = item.title;
        sec.appendChild(link);
      });

      navList.appendChild(sec);
    });
  }

  renderGroups('');
  searchInput.addEventListener('input', function () {
    renderGroups(searchInput.value);
  });

  sidebar.appendChild(navList);

  var topbarInner = document.querySelector('.topbar-inner');
  if (topbarInner) {
    var toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'wiki-sidebar-toggle';
    toggleBtn.textContent = 'Folders';
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.addEventListener('click', function () {
      var open = sidebar.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggleBtn.textContent = open ? 'Close' : 'Folders';
    });
    topbarInner.insertBefore(toggleBtn, topbarInner.firstChild);
  }

  main.parentNode.insertBefore(shell, main);
  shell.appendChild(sidebar);
  shell.appendChild(main);
})();
