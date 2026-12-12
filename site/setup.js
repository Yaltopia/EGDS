// SPDX-License-Identifier: MIT
// Setup guide: the "Copy prompt" button.
for (const btn of document.querySelectorAll('[data-copy]')) {
  btn.addEventListener('click', async () => {
    const text = document.getElementById(btn.dataset.copy).textContent;
    const status = document.querySelector('[data-copied]');
    const label = btn.querySelector('span');
    try {
      await navigator.clipboard.writeText(text);
      label.textContent = 'Copied';
      status.textContent = 'Prompt copied. Paste it into your AI assistant.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById(btn.dataset.copy));
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      status.textContent = 'Copying is blocked here: the prompt is selected, press Ctrl+C or ⌘C.';
    }
    setTimeout(() => (label.textContent = 'Copy prompt'), 2500);
  });
}
