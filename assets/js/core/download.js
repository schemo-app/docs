// The header button links straight to this computer's installer, as on schemo.app.
document.addEventListener('DOMContentLoaded', () => {
    const desktop = () => {
        const platform = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();
        // iPadOS reports a Mac platform, so touch support tells it apart.
        if (/android|iphone|ipad|ipod/i.test(navigator.userAgent) || (platform.startsWith('mac') && navigator.maxTouchPoints > 1)) {
            return null;
        }
        if (platform.startsWith('win')) {
            return 'windows';
        }
        if (platform.startsWith('mac')) {
            return 'macos';
        }
        // The Linux package is amd64 only.
        return platform.includes('linux') && !/arm|aarch64/.test(platform) ? 'linux' : null;
    };

    const detected = desktop();
    const link = document.querySelector('.docs-download');
    const icon = detected && link?.querySelector(`[data-platform="${detected}"]`);
    if (!icon) {
        return;
    }

    link.href = link.dataset[detected];
    link.title = `Download for ${icon.dataset.name}`;
    icon.hidden = false;
});
