document.querySelectorAll('.videos__video').forEach((video) => {
    video.style.cursor = 'pointer';

    video.addEventListener('click', () => {
        video.paused ? video.play() : video.pause();
    });
});