(() => {
  for (const figure of document.querySelectorAll('[data-production-video]')) {
    const video = figure.querySelector('video');
    const start = figure.querySelector('.cell-video-start');
    const status = figure.querySelector('.cell-video-status');
    const playlist = new URL(video.dataset.playlist, document.baseURI);
    const codec = 'video/mp4; codecs="avc1.640028, mp4a.40.2"';
    let active = false, objectURL = null, switching = false, mode = '';
    const message = text => { status.textContent = text; status.hidden = !text; };
    async function request(url) {
      const res = await fetch(url);
      if (!res.ok) throw Error('Unable to load video (' + res.status + ')');
      return res;
    }
    async function manifest() {
      const body = await (await request(playlist)).text();
      const match = body.match(/#EXT-X-MAP:URI="([^"]+)"/);
      const parts = body.split(/\r?\n/).map(s => s.trim()).filter(s => /^part-\d+\.m4s$/.test(s));
      if (!match || !parts.length || match[1] !== 'init.mp4') throw Error('Invalid video manifest');
      return [match[1], ...parts].map(s => new URL(s, playlist));
    }
    async function bytes(url) { return (await request(url)).arrayBuffer(); }
    function attachObject(obj) {
      if (objectURL) URL.revokeObjectURL(objectURL);
      objectURL = URL.createObjectURL(obj);
      video.src = objectURL;
    }
    function play() {
      video.play().catch(() => {
        if (video.readyState >= 2 && video.paused) message('Press play to continue.');
      });
    }
    function append(buffer, data) {
      return new Promise((resolve, reject) => {
        const done = () => { cleanup(); resolve(); };
        const fail = () => { cleanup(); reject(Error('Video buffer failed')); };
        const cleanup = () => {
          buffer.removeEventListener('updateend', done);
          buffer.removeEventListener('error', fail);
          buffer.removeEventListener('abort', fail);
        };
        buffer.addEventListener('updateend', done, {once:true});
        buffer.addEventListener('error', fail, {once:true});
        buffer.addEventListener('abort', fail, {once:true});
        try { buffer.appendBuffer(data); } catch (e) { cleanup(); reject(e); }
      });
    }
    async function loadWhole() {
      switching = true;
      mode = 'whole';
      message('Preparing video…');
      try {
        const urls = await manifest(), data = [];
        for (let i=0; i<urls.length; i+=4) {
          data.push(...await Promise.all(urls.slice(i,i+4).map(bytes)));
          message('Preparing video… ' + Math.round(100*data.length/urls.length) + '%');
        }
        attachObject(new Blob(data,{type:'video/mp4'}));
        switching = false;
        message('');
        play();
      } catch (e) { retry(e); }
    }
    function retry(e) {
      console.warn('Production video:', e);
      switching = true;
      video.removeAttribute('src');
      video.load();
      if(objectURL){URL.revokeObjectURL(objectURL);objectURL=null;}
      active = false;
      start.hidden = false;
      video.controls = false;
      message('Video could not load. Please try again.');
      switching = false;
    }
    function stream() {
      const media = new MediaSource();
      let failed = false;
      media.addEventListener('sourceopen', async () => {
        try {
          const urls = await manifest();
          const buffer = media.addSourceBuffer(codec);
          for (const url of urls) {
            if (media.readyState !== 'open' || failed || mode !== 'stream') return;
            await append(buffer, await bytes(url));
            if (url === urls[0]) media.duration = 116.926;
          }
          if (media.readyState === 'open') media.endOfStream();
        } catch(e) {
          failed = true;
          if (!switching && mode === 'stream') loadWhole();
        }
      },{once:true});
      attachObject(media);
      play();
    }
    video.addEventListener('playing', () => message(''));
    video.addEventListener('error', () => {
      if (!active || switching) return;
      // Retry from the same site, combining the fragments if streaming is unavailable.
      if (mode === 'whole') retry(video.error);
      else loadWhole();
    });
    start.addEventListener('click', () => {
      if (active) return;
      active = true;
      video.controls = true;
      start.hidden = true;
      message('Loading video…');
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        mode = 'native';
        video.src = playlist.href;
        play();
      } else if (typeof MediaSource !== 'undefined' && MediaSource.isTypeSupported(codec)) {
        mode = 'stream';
        stream();
      } else {
        loadWhole();
      }
    });
    window.addEventListener('pagehide', event => {if(objectURL && !event.persisted) URL.revokeObjectURL(objectURL);});
  }
})();
