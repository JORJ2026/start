/* Turns a film the browser cannot play into an MP4, on this device. Uses ffmpeg.wasm core 0.12.10
   (GPL version 2 or later, see SOURCE.txt). Produced by Jack Orville Rose Jr */
'use strict';
importScripts('ffmpeg-core.js');
onmessage = async e => {
  const { file } = e.data; let log = '', dur = 0; const say = (p, note) => postMessage({ p, note });
  try {
    say(0, 'Opening the converter'); const r = await fetch('https://raw.githubusercontent.com/jackrose2029/bk/app-data/freeplay/ffmpeg/ffmpeg-core.wasm'); if (!r.ok) throw new Error('The converter did not load.'); const M = await createFFmpegCore({ wasmBinary: await r.arrayBuffer(), locateFile: f => f });
    const secs = s => { const m = /(\d+):(\d+):([\d.]+)/.exec(s || ''); return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] : 0; };
    M.setLogger(({ message }) => { log += message + '\n'; if (log.length > 60000) log = log.slice(-40000); if (!dur) { const d = /Duration: (\S+?),/.exec(message); if (d) dur = secs(d[1]); } const t = /time=(\S+)/.exec(message); if (t && dur) say(Math.min(.99, secs(t[1]) / dur), 'Converting'); });
    M.FS.mkdir('/in'); M.FS.mount(M.FS.filesystems.WORKERFS, { blobs: [{ name: 'film', data: file }] }, '/in'); const run = (...a) => { const c = M.exec(...a); M.reset(); return c; };
    run('-hide_banner', '-i', '/in/film'); const h264 = /Video: h264[^\n]*yuvj?420p[ ,(]/.test(log), aac = /Audio: (aac|mp3)/.test(log), any = /Video: /.test(log); if (!any) throw new Error('There is no film in this file.');
    log = ''; say(.01, h264 ? 'Copying the film' : 'Converting'); const base = ['-hide_banner', '-i', '/in/film', '-map', '0:v:0', '-map', '0:a:0?'], A = aac ? ['-c:a', 'copy'] : ['-c:a', 'aac', '-b:a', '160k', '-ac', '2'], V = ['-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '22', '-pix_fmt', 'yuv420p', '-vf', "scale='trunc(min(1280,iw)/2)*2':-2"];
    let c = run(...base, ...(h264 ? ['-c:v', 'copy'] : V), ...A, '-movflags', '+faststart', '/out.mp4'); if (c !== 0 || !M.FS.analyzePath('/out.mp4').exists) c = run(...base, ...V, '-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-movflags', '+faststart', '-y', '/out.mp4'); if (c !== 0) throw new Error('This film could not be converted.');
    const o = M.FS.readFile('/out.mp4'); if (o.length < 1000) throw new Error('This film could not be converted.'); postMessage({ blob: new Blob([o], { type: 'video/mp4' }) });
  } catch (x) { postMessage({ err: /memory|allocation|RangeError/i.test(String(x && x.message)) ? 'This film is too large to convert in the browser.' : String(x && x.message || x) }); }
};
