// Makes web versions of the videos in media/videos/ (the originals, not deployed):
//   public/videos/<path>.mp4   H.264, at most 720 px on the long side, small bitrate,
//                              "faststart" so playback begins before the download ends
//   public/videos/<path>.webp  still frame shown until the visitor presses play
//   src/data/videos.json       size and duration of each, read by src/lib/videos.ts
//
// Needs ffmpeg, which Vercel doesn't have: run it by hand after adding or changing a
// video, and commit what it writes.
//   node scripts/optimize-videos.mjs            (ffmpeg on PATH)
//   FFMPEG_DIR=C:/path/to/ffmpeg/bin node scripts/optimize-videos.mjs

import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'media', 'videos');
const outDir = path.join(root, 'public', 'videos');
const manifestFile = path.join(root, 'src', 'data', 'videos.json');
const bin = (name) => (process.env.FFMPEG_DIR ? path.join(process.env.FFMPEG_DIR, name) : name);

async function* walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(mp4|mov|m4v)$/i.test(entry.name)) yield full;
  }
}

const probe = (file) => {
  const json = execFileSync(bin('ffprobe'), [
    '-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height:stream_side_data=rotation:format=duration',
    '-of', 'json', file,
  ]);
  return JSON.parse(json);
};

const manifest = {};
for await (const file of walk(srcDir)) {
  const rel = path.relative(srcDir, file).split(path.sep).join('/').replace(/\.\w+$/, '');
  const mp4 = path.join(outDir, `${rel}.mp4`);
  const poster = path.join(outDir, `${rel}.webp`);
  await fs.mkdir(path.dirname(mp4), { recursive: true });

  // ffmpeg applies the phone's rotation flag itself; scale the long side to 720 at most.
  execFileSync(bin('ffmpeg'), [
    '-v', 'error', '-y', '-i', file,
    '-vf', "scale='if(gt(iw,ih),min(720,iw),-2)':'if(gt(iw,ih),-2,min(720,ih))'",
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '96k', '-ac', '2',
    '-movflags', '+faststart',
    mp4,
  ]);
  execFileSync(bin('ffmpeg'), [
    '-v', 'error', '-y', '-ss', '1', '-i', mp4, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '70', poster,
  ]);

  const info = probe(mp4);
  const s = info.streams[0];
  const before = (await fs.stat(file)).size;
  const after = (await fs.stat(mp4)).size;
  manifest[`/videos/${rel}.mp4`] = {
    w: s.width,
    h: s.height,
    duration: Math.round(Number(info.format.duration)),
    poster: `/videos/${rel}.webp`,
  };
  console.log(`${rel}: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(2)} MB, ${s.width}x${s.height}`);
}

await fs.writeFile(manifestFile, JSON.stringify(manifest, null, 2) + '\n');
