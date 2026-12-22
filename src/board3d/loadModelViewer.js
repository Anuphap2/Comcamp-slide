// Injects the separately-bundled <model-viewer> library once, on demand.
// It keeps three.js out of deck.js / companion.js.
let pending = null;

function scriptUrl() {
  // Reuse the page's own cache-busting stamp: <script src="./deck.js?v=xyz">.
  const own = document.querySelector('script[src*="deck.js"], script[src*="companion.js"]');
  const src = own?.getAttribute('src') ?? './deck.js';
  return src.replace(/[^/?#]+\.js/, 'model-viewer.js');
}

export function loadModelViewer() {
  if (customElements.get('model-viewer')) return Promise.resolve();
  // Each <model-viewer> reads this global when it is created. The default decoder is on
  // www.gstatic.com; ours ships with the site so 3D works without internet.
  self.ModelViewerElement = {
    ...self.ModelViewerElement,
    dracoDecoderLocation: new URL('draco/', document.baseURI).href,
  };
  pending ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = scriptUrl();
    s.async = true;
    s.onload = () => customElements.whenDefined('model-viewer').then(resolve, reject);
    s.onerror = () => {
      pending = null;
      reject(new Error('model-viewer failed to load'));
    };
    document.head.appendChild(s);
  });
  return pending;
}
