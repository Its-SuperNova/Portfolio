const MAX_ACTIVE_LOOP_VIDEOS = 4;

const active = new Set<HTMLVideoElement>();
const waiting: HTMLVideoElement[] = [];

const playSafely = (video: HTMLVideoElement) => {
  const attempt = video.play();
  if (attempt) attempt.catch(() => undefined);
};

const enqueue = (video: HTMLVideoElement) => {
  if (!waiting.includes(video)) waiting.push(video);
};

const dequeue = (video: HTMLVideoElement) => {
  const index = waiting.indexOf(video);
  if (index !== -1) waiting.splice(index, 1);
};

const promoteWaiting = () => {
  while (active.size < MAX_ACTIVE_LOOP_VIDEOS && waiting.length) {
    const next = waiting.shift();
    if (!next || next.ended) continue;
    active.add(next);
    playSafely(next);
  }
};

export const requestLoopPlayback = (video: HTMLVideoElement) => {
  dequeue(video);
  if (active.has(video)) {
    playSafely(video);
    return;
  }
  if (active.size >= MAX_ACTIVE_LOOP_VIDEOS) {
    enqueue(video);
    return;
  }
  active.add(video);
  playSafely(video);
};

export const releaseLoopPlayback = (video: HTMLVideoElement) => {
  dequeue(video);
  if (active.has(video)) {
    video.pause();
    active.delete(video);
  }
  promoteWaiting();
};
