// ========== 音乐播放器 ==========
(function() {
        var playlist = [
    { title: 'hot house', artist: 'Unknown Artist', src: 'public/music/hot house.mp3', cover: '' },
    { title: 'Summer\'s End', artist: 'At Dawn We Rage', src: 'public/music/At Dawn We Rage - Summer\'s End(2).mp3', cover: '' },
    { title: 'Lowride Cruiser', artist: 'Unknown Artist', src: 'public/music/Lowride Cruiser.mp3', cover: '' }
  ];

  var current = 0, audio = null, isPlaying = false;
  var playerEl, progressFill, titleEl, artistEl, playBtn, coverEl, timeEl;

  function createPlayer() {
    if (playlist.length === 0) return;

    var html = '';
    html += '<div class="music-player" id="musicPlayer">';
    html += '  <div class="mp-toggle" id="mpToggle"><svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg></div>';
    html += '  <div class="mp-body" id="mpBody">';
    html += '    <div class="mp-cover" id="mpCover"><div class="mp-cover-icon">&#9835;</div></div>';
    html += '    <div class="mp-info">';
    html += '      <div class="mp-title" id="mpTitle">音乐播放器</div>';
    html += '      <div class="mp-artist" id="mpArtist">添加歌曲开始播放</div>';
    html += '    </div>';
    html += '    <div class="mp-controls">';
    html += '      <button class="mp-btn" id="mpPrev" title="上一首"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg></button>';
    html += '      <button class="mp-btn mp-play-btn" id="mpPlayBtn" title="播放"><svg id="mpPlayIcon" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M8 5v14l11-7z"/></svg></button>';
    html += '      <button class="mp-btn" id="mpNext" title="下一首"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg></button>';
    html += '    </div>';
    html += '    <div class="mp-progress" id="mpProgress"><div class="mp-progress-fill" id="mpProgressFill"></div></div>';
    html += '    <div class="mp-time" id="mpTime">--:-- / --:--</div>';
    html += '  </div>';
    html += '</div>';

    document.body.insertAdjacentHTML('beforeend', html);

    playerEl = document.getElementById('musicPlayer');
    var progressBar = document.getElementById('mpProgress');
    progressFill = document.getElementById('mpProgressFill');
    titleEl = document.getElementById('mpTitle');
    artistEl = document.getElementById('mpArtist');
    playBtn = document.getElementById('mpPlayBtn');
    coverEl = document.getElementById('mpCover');
    timeEl = document.getElementById('mpTime');

    // Event bindings
    document.getElementById('mpToggle').addEventListener('click', function() {
      playerEl.classList.toggle('mp-expanded');
    });
    document.getElementById('mpPrev').addEventListener('click', prevSong);
    document.getElementById('mpNext').addEventListener('click', nextSong);
    playBtn.addEventListener('click', togglePlay);
    progressBar.addEventListener('click', seekAudio);

    audio = new Audio();
    audio.volume = 0.7;
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextSong);
    audio.addEventListener('play', function() { updatePlayState(true); });
    audio.addEventListener('pause', function() { updatePlayState(false); });
    audio.addEventListener('error', function() { updatePlayState(false); });

    loadSong(0);
  }

  function loadSong(index) {
    if (index < 0 || index >= playlist.length) return;
    current = index;
    var song = playlist[current];
    titleEl.textContent = song.title || '未知歌曲';
    artistEl.textContent = song.artist || '未知歌手';

    if (song.cover) {
      coverEl.innerHTML = '<img src="' + song.cover + '" alt="cover" onerror="this.parentElement.innerHTML=\'<div class=mp-cover-icon>&#9835;</div>\'">';
    } else {
      coverEl.innerHTML = '<div class="mp-cover-icon">&#9835;</div>';
    }

    if (song.src) {
      audio.src = song.src;
      audio.load();
    }
  }

  function togglePlay() {
    if (!audio || !audio.src) return;
    if (isPlaying) { audio.pause(); }
    else { audio.play().catch(function() {}); }
  }

  function prevSong() {
    var prev = current - 1;
    if (prev < 0) prev = playlist.length - 1;
    loadSong(prev);
    if (audio.src) audio.play().catch(function() {});
  }

  function nextSong() {
    var next = current + 1;
    if (next >= playlist.length) next = 0;
    loadSong(next);
    if (audio.src) audio.play().catch(function() {});
  }

  function seekAudio(e) {
    if (!audio || !audio.duration) return;
    var pct = (e.offsetX / this.offsetWidth);
    audio.currentTime = pct * audio.duration;
  }

  function updatePlayState(playing) {
    isPlaying = playing;
    var icon = document.getElementById('mpPlayIcon');
    if (playing) {
      icon.innerHTML = '<path fill="currentColor" d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';
      playBtn.classList.add('playing');
      playerEl.classList.add('mp-active');
    } else {
      icon.innerHTML = '<path fill="currentColor" d="M8 5v14l11-7z"/>';
      playBtn.classList.remove('playing');
      playerEl.classList.remove('mp-active');
    }
  }

  function updateProgress() {
    if (!audio || !audio.duration) return;
    var pct = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = pct + '%';
    timeEl.textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration);
  }

  function fmt(s) {
    var m = Math.floor(s / 60), sec = Math.floor(s % 60);
    return (m < 10 ? '0' : '') + m + ':' + (sec < 10 ? '0' : '') + sec;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createPlayer);
  } else { createPlayer(); }
})();
