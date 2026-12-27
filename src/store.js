// Keeps the state in this browser. One record holds everything, so what is saved is always whole.
// ponytail: the whole state is written on each change; split the review log out if islands pass some 100,000 reviews
const [NAME, SHELF, SLOT] = ['skerry', 'state', 'mine'];

const ask = (request) => new Promise((ok, no) => { request.onsuccess = () => ok(request.result); request.onerror = () => no(request.error); });
export async function openStore(onOtherTab) {
  const request = indexedDB.open(NAME, 1);
  request.onupgradeneeded = () => request.result.createObjectStore(SHELF);
  const db = await ask(request);
  const channel = new BroadcastChannel(NAME);
  const load = () => ask(db.transaction(SHELF).objectStore(SHELF).get(SLOT));
  channel.onmessage = async () => onOtherTab(await load());
  let last = Promise.resolve();
  return {
    load,
    /** Saves in order; resolves once the browser has really written it. */
    save(state) {
      last = last.catch(() => {}).then(() => new Promise((ok, no) => {
        const job = db.transaction(SHELF, 'readwrite', { durability: 'strict' });
        job.objectStore(SHELF).put(state, SLOT);
        job.oncomplete = () => { channel.postMessage('saved'); ok(); };
        job.onerror = job.onabort = () => no(job.error);
      }));
      return last;
    },
  };
}
