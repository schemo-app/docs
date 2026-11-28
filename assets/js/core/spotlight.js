// Cards light up under the pointer, as the feature cards on schemo.app do.
document.addEventListener('pointermove', (event) => {
    const card = event.target.closest?.('.docs-visual-card, .docs-guide-tracks a');
    const frame = card?.querySelector('.docs-visual-frame');
    if (!frame) {
        return;
    }

    const bounds = frame.getBoundingClientRect();
    frame.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
    frame.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
});
