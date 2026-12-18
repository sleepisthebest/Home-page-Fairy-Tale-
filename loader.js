const components = [
  ['header-root', 'components/header.html'],
  ['hero-root', 'components/hero.html'],
  ['stories-root', 'components/stories.html'],
  ['footer-root', 'components/footer.html'],
  ['player-root', 'shared/audio-player.html']
];

Promise.all(components.map(async ([rootId, file]) => {
  const response = await fetch(file);
  if (!response.ok) throw new Error(`Could not load ${file}: ${response.status}`);
  const documentSource = await response.text();
  const parsed = new DOMParser().parseFromString(documentSource, 'text/html');
  const root = parsed.querySelector('[data-component-root]');
  if (!root) throw new Error(`Missing component root in ${file}`);
  root.innerHTML = root.innerHTML.replaceAll('../assets/', 'assets/');
  document.getElementById(rootId).innerHTML = root.outerHTML;
})).then(() => {
  const app = document.createElement('script');
  app.src = 'script.js';
  document.body.appendChild(app);
}).catch(error => {
  console.error(error);
  document.body.insertAdjacentHTML('afterbegin', '<p style="padding:1rem;color:#b91c1c">Component loading failed. Open the root index.html with Live Server.</p>');
});
