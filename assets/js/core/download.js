// The header button links straight to this computer's installer, as on schemo.app.
document.addEventListener('DOMContentLoaded', () => {
    const link = document.querySelector('.docs-download');
    const names = { windows: 'Windows', macos: 'macOS', linux: 'Linux' };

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
    const installer = detected && link?.dataset[detected];
    if (!installer) {
        return;
    }

    link.href = installer;
    link.title = `Download for ${names[detected]}`;
    link.querySelector(`[data-platform="${detected}"]`).hidden = false;
});
