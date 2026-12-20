import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildUpstreamPhotoSearchUrls,
  isAllowedImageUrl,
  isAllowedRasterMime,
  isSpecificProductModel,
  normalizeProductQuery,
  parseWikimediaCommonsCandidates,
  parseWikipediaCandidates,
  scoreProductPhotoCandidate,
  selectBestProductPhoto,
} from './exact_model_photo.mjs';

test('normalizeProductQuery decodes USB VID:PID and ADB model codes into clean searchable product names', () => {
  assert.equal(normalizeProductQuery('Logitech HD Pro Webcam C920 (046d:082d)'), 'Logitech HD Pro Webcam C920');
  assert.equal(normalizeProductQuery('USB Device (046d:085e)'), 'Logitech Brio 4K');
  assert.equal(normalizeProductQuery('SM-S928B'), 'Samsung Galaxy S24 Ultra');
  assert.equal(normalizeProductQuery('📱 OnePlus 12'), 'OnePlus 12');
});

test('isSpecificProductModel distinguishes real hardware models from generic system placeholders', () => {
  assert.equal(isSpecificProductModel('Camera 0 (Browser / Host Webcam)'), false);
  assert.equal(isSpecificProductModel('Integrated Webcam'), false);
  assert.equal(isSpecificProductModel('USB Video Device'), false);
  assert.equal(isSpecificProductModel('OBS Virtual Camera'), false);
  assert.equal(isSpecificProductModel('Logitech C920'), true);
  assert.equal(isSpecificProductModel('Samsung Galaxy S24 Ultra'), true);
  assert.equal(isSpecificProductModel('iPhone 16 Pro'), true);
  assert.equal(isSpecificProductModel('Sony ZV-E10'), true);
});

test('isAllowedImageUrl and isAllowedRasterMime block non-HTTPS, private IPs, untrusted hosts, and SVGs', () => {
  assert.equal(isAllowedImageUrl('https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Galaxy_S24.jpg/640px-Galaxy_S24.jpg'), true);
  assert.equal(isAllowedImageUrl('https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Logitech.jpg/640px-Logitech.jpg'), true);
  assert.equal(isAllowedImageUrl('http://upload.wikimedia.org/test.jpg'), false);
  assert.equal(isAllowedImageUrl('https://127.0.0.1/secret.jpg'), false);
  assert.equal(isAllowedImageUrl('https://169.254.169.254/latest/meta-data'), false);
  assert.equal(isAllowedImageUrl('https://evil.example.com/photo.jpg'), false);
  assert.equal(isAllowedImageUrl('javascript:alert(1)'), false);

  assert.equal(isAllowedRasterMime('image/jpeg; charset=utf-8'), true);
  assert.equal(isAllowedRasterMime('image/png'), true);
  assert.equal(isAllowedRasterMime('image/webp'), true);
  assert.equal(isAllowedRasterMime('image/svg+xml'), false);
  assert.equal(isAllowedRasterMime('text/html'), false);
});

test('selectBestProductPhoto ranks exact raster photos above logos/SVGs and parses upstream payloads', () => {
  const commonsCandidates = parseWikimediaCommonsCandidates({
    query: {
      pages: {
        1: {
          title: 'File:Samsung Logo.svg',
          imageinfo: [{ thumburl: 'https://upload.wikimedia.org/logo.svg', mime: 'image/svg+xml', thumbwidth: 600, thumbheight: 200 }],
        },
        2: {
          title: 'File:SAMSUNG Galaxy S24 Ultra (5).jpg',
          imageinfo: [{ thumburl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/SAMSUNG_Galaxy_S24_Ultra_%285%29.jpg/640px-SAMSUNG_Galaxy_S24_Ultra_%285%29.jpg', mime: 'image/jpeg', thumbwidth: 640, thumbheight: 480 }],
        },
        3: {
          title: 'File:Samsung-Galaxy-S24-Ultra-Front.jpg',
          imageinfo: [{ thumburl: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Samsung-Galaxy-S24-Ultra-Front.jpg', mime: 'image/jpeg', thumbwidth: 1100, thumbheight: 733 }],
        },
      },
    },
  });
  const wikiCandidates = parseWikipediaCandidates({
    query: {
      pages: {
        10: {
          title: 'Samsung Galaxy S24',
          thumbnail: { source: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Galaxy_S24_series.jpg/640px-Galaxy_S24_series.jpg', width: 640, height: 420 },
        },
      },
    },
  });

  const best = selectBestProductPhoto('Samsung Galaxy S24 Ultra', [...commonsCandidates, ...wikiCandidates]);
  assert.ok(best);
  assert.match(best.title, /Samsung-Galaxy-S24-Ultra-Front/i);
  assert.equal(
    scoreProductPhotoCandidate('Logitech C920', {
      title: 'File:Logitech Logo.png',
      url: 'https://upload.wikimedia.org/logitech_logo.png',
      mime: 'image/png',
      width: 640,
      height: 480,
    }),
    -1
  );

  assert.equal(
    scoreProductPhotoCandidate('Logitech C920', {
      title: 'List of Logitech products',
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Logitech_mouse.jpg/640px-Logitech_mouse.jpg',
      mime: 'image/jpeg',
      width: 640,
      height: 480,
    }),
    -1
  );

  const urls = buildUpstreamPhotoSearchUrls('iPhone 16 Pro');
  assert.ok(urls.wikimediaCommons.startsWith('https://commons.wikimedia.org/w/api.php'));
  assert.ok(urls.wikipedia.startsWith('https://en.wikipedia.org/w/api.php'));
});
