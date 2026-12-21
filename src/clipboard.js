// Local files and some classroom browsers lack the async Clipboard API.
export async function copyText(text) {
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Try a selection-based copy during the same button click.
    }
  }

  const input = document.createElement('textarea');
  const previous = document.activeElement;
  input.value = text;
  input.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
  document.body.append(input);
  input.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    input.remove();
    previous?.focus({ preventScroll: true });
  }
}

export function bindCopy(button, getText, fallback) {
  const label = button.textContent;
  let reset;
  button.addEventListener('click', async () => {
    const copied = await copyText(getText());
    clearTimeout(reset);
    button.textContent = copied ? 'คัดลอกแล้ว!' : fallback;
    reset = setTimeout(() => {
      button.textContent = label;
    }, 2200);
  });
}
