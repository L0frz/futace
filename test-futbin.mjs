const res = await fetch('https://www.futbin.com/', {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
    'Accept': 'text/html',
  },
});
const html = await res.text();
console.log('STATUS:', res.status);
console.log('LEN:', html.length);
console.log('BLOCKED:', res.status === 403 || html.includes('challenge-platform') || html.includes('Just a moment'));
console.log('SNIPPET:', html.slice(0, 200).replace(/\s+/g, ' '));
