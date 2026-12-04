const players = document.querySelectorAll('.player');
for (const player of players) {
    const video = player.querySelector('video');
    const start = player.querySelector('button');
    const status = player.nextElementSibling;
    function showPoster() {
        video.hidden = true;
        start.hidden = false;
    }
    function showError() {
        showPoster();
        status.textContent = 'Плеер не смог открыть видео. Скачай MP4 под кадром и открой его отдельно.';
        status.hidden = false;
    }
    start.addEventListener('click', () => {
        for (const other of players) {
            if (other !== player) other.querySelector('video').pause();
        }
        status.hidden = true;
        start.querySelector('span').textContent = 'Загрузка…';
        start.disabled = true;
        video.hidden = false;
        if (video.error) video.load();
        video.play().catch(error => {
            if (error.name !== 'AbortError') showError();
        }).finally(() => {
            start.disabled = false;
            start.querySelector('span').textContent = '▶ Смотреть';
        });
    });
    video.addEventListener('playing', () => { start.hidden = true; });
    video.addEventListener('ended', showPoster);
    video.addEventListener('error', showError);
}
