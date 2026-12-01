/**
 * Tag picker test block.
 *
 * Shows the raw tag IDs authored in the single and the multiple tag field.
 * No taxonomy lookup: whatever the Universal Editor stored is printed as is,
 * so the tag picker itself can be tested in isolation.
 *
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const labels = ['Tag (single)', 'Tags (multiple)'];

  [...block.children].forEach((row, index) => {
    row.classList.add('tag-test-row');

    const value = row.lastElementChild;
    if (value) {
      value.classList.add('tag-test-value');
      if (!value.textContent.trim()) {
        value.classList.add('tag-test-empty');
        value.dataset.empty = 'nothing authored';
      }
    }

    const name = document.createElement('div');
    name.className = 'tag-test-label';
    name.textContent = labels[index] || `Field ${index + 1}`;
    row.prepend(name);
  });
}
