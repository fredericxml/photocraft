/* Browser-local state for the static demonstration. No network requests or real authentication. */
const Demo = (() => {
  const key = 'photocraft-demo-v2';
  let state;
  try { state = JSON.parse(sessionStorage.getItem(key)) || structuredClone(DEMO_SEED); } catch { state = structuredClone(DEMO_SEED); }
  state.images ||= {};
  let route = '', flash = '', errors = {}, previous = {};
  const save = () => sessionStorage.setItem(key, JSON.stringify(state));
  const go = (path, message = '', errs = {}, oldValues = {}) => {
    state.flash = message; state.errors = errs; state.old = oldValues; save();
    location.href = new URL(path ? path.replace(/^\/+|\/+$/g,'') + '/' : './', document.baseURI).href;
  };
  const account = () => state.accounts.find(a => a.username === state.user);
  const photos = section => state.photos.filter(p => p.section === section).sort((a,b)=>b.id-a.id);
  function mount(path) {
    route = path;
    if (route.startsWith('admin') && !account()) { state.intended = route; go('login'); return; }
    if (route.startsWith('admin') && !account().verified) { go('email/verify'); return; }
    if (['login','forgot-password','reset-password/demo'].includes(route) && account()) { go('admin'); return; }
    if (route.startsWith('email/') && !account()) { go('login'); return; }
    if (route==='register/verified' && !state.registration) { go('register'); return; }
    flash=state.flash || ''; errors=state.errors || {}; previous=state.old || {};
    delete state.flash; delete state.errors; delete state.old;
    if (!route) state.visits.push(new Date().toISOString());
    save();
    const section=route.split('/').pop();
    const ctx={admin:state.admin,carousel:photos('carousel'),portfolio:photos('portfolio'),photos:photos(section),section,
      unread_count:state.messages.filter(m=>!m.seen).length,today_visitors:state.visits.filter(d=>new Date(d).toDateString()===new Date().toDateString()).length,
      unique_visitors:state.visits.length?1:0,total_visitors:state.visits.length,message:[...state.messages].sort((a,b)=>b.id-a.id),setting:{email_notification:state.notification},token:'demo',errors};
    document.write(renderers[route](ctx));
    if (!route) document.title=state.admin.first_name+state.admin.last_name+' - PhotoCraft';
  }
  // TopBox recognizes images by their file extension. Give local uploads an
  // object URL with an image extension in its fragment for gallery previews.
  const previewUrls = new Map();
  function photoAsset(filename, width, lightbox = false) {
    const uploaded = state.images[filename];
    if (uploaded) {
      if (!lightbox) return uploaded;
      if (!previewUrls.has(filename)) {
        const [header, payload] = uploaded.split(',');
        const mime = header.slice(5, header.indexOf(';'));
        const bytes = Uint8Array.from(atob(payload), char => char.charCodeAt(0));
        const blob = new Blob([bytes], { type: mime });
        const extension = mime === 'image/webp' ? 'webp' : 'jpg';
        previewUrls.set(filename, URL.createObjectURL(blob) + '#.' + extension);
      }
      return previewUrls.get(filename);
    }
    const section = filename.startsWith('slide-') ? 'carousel' : 'portfolio';
    return `assets/images/${section}/${filename.replace(/\.webp$/, '')}-${width}.webp`;
  }
  const profileAsset = filename => state.images[filename] || 'assets/images/about/profile.webp';
  const fileData = async file => {
    if (!file || !file.size) return null;
    if (!/^image\/(jpeg|png|gif|bmp|webp|x-ms-bmp)$/.test(file.type)) throw Error('The photo must be an image (JPEG, PNG, GIF, BMP or WebP).');
    const bitmap=await createImageBitmap(file); const scale=Math.min(1,1200/Math.max(bitmap.width,bitmap.height));
    const canvas=document.createElement('canvas'); canvas.width=Math.max(1,Math.round(bitmap.width*scale)); canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
    // WebP is smaller for typical photographs; retain JPEG as a browser fallback.
    let data = canvas.toDataURL('image/webp', 0.80);
    const webp = data.startsWith('data:image/webp;');
    if (!webp) data = canvas.toDataURL('image/jpeg', 0.78);
    const id = crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random();
    const name = 'local-' + id + (webp ? '.webp' : '.jpg');
    state.images[name] = data;
    return name;
  };
  return {state,save,go,mount,account,photos,photoAsset,profileAsset,fileData,get route(){return route},get flash(){return flash},get previous(){return previous}};
})();
const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const photoAsset = (filename, width, lightbox) => Demo.photoAsset(filename, width, lightbox);
const profileAsset = filename => Demo.profileAsset(filename);
const count = a => a.length;
const old = name => Demo.previous[name] || '';
const isRoute = path => Demo.route === path;
const hasFlash = () => !!Demo.flash;
const getFlash = () => Demo.flash;
