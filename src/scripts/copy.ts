/** Copies `text` and says so on the button for a moment. */
export async function copy(button: HTMLButtonElement, text: string, done: string) {
  const label = button.textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    return; // Not allowed to: the text can still be selected.
  }
  if (label === done) return;
  button.textContent = done;
  setTimeout(() => (button.textContent = label), 2500);
}
