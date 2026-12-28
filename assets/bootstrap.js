if (location.hash !== '#welcome') document.documentElement.classList.add('az-loading');
setTimeout(() => document.documentElement.classList.remove('az-loading'), 4000);

// Use each image fallback once, even if the replacement also fails.
document.addEventListener('error', event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement)) return;
  if (image.getAttribute('srcset')?.startsWith('/.netlify/images?')) {
    image.removeAttribute('srcset'); // Retry the original JPEG outside Netlify.
    return;
  }
  const fallback = image.dataset.fallback;
  if (!fallback) return;
  delete image.dataset.fallback;
  image.src = fallback;
}, true);
