// SPDX-License-Identifier: MIT
// Load component explorer content and behavior only after a component is opened.
const loaded = new Set();
let behavior;
const componentId = () => location.hash.replace(/^#c-/, '');
const addStyles = () => {
  if (document.querySelector('link[data-cx-drafts]')) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = '../../egds-drafts.css';
  link.dataset.cxDrafts = '';
  document.head.append(link);
};
async function openComponent(id) {
  if (!id || loaded.has(id)) return;
  const placeholder = document.querySelector(`[data-cx-item="${CSS.escape(id)}"]`);
  if (!placeholder?.dataset.cxSrc) return;
  addStyles();
  const response = await fetch(placeholder.dataset.cxSrc);
  if (!response.ok) throw new Error(`Could not load component ${id}`);
  const wrapper = document.createElement('div');
  wrapper.innerHTML = await response.text();
  placeholder.replaceWith(wrapper.firstElementChild);
  loaded.add(id);
  behavior ??= import('./components.js');
  await behavior;
  window.dispatchEvent(new Event('cx:item-loaded'));
}
const loadFromHash = () => openComponent(componentId()).catch((error) => console.error(error));
window.addEventListener('hashchange', loadFromHash);
loadFromHash();
