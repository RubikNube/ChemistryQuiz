import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { ELEMENTS } from '../src/elements.js';
import { ELEMENT_IMAGES } from '../src/element-images.js';

test('all elements have a credited local photo or an explicit placeholder', async () => {
  assert.equal(Object.keys(ELEMENT_IMAGES).length, 118);
  const attribution = await readFile('ATTRIBUTION.md', 'utf8');
  const photos = [];
  for (const element of ELEMENTS) {
    const image = ELEMENT_IMAGES[element.number];
    assert.ok(image.caption);
    if (image.kind === 'placeholder') {
      assert.ok(image.caption.includes(element.name));
      assert.equal(image.src, undefined);
      continue;
    }
    assert.ok(['specimen', 'compound', 'mineral', 'experiment'].includes(image.kind));
    assert.equal(image.src, `images/elements/${element.number}.webp`);
    assert.ok(image.alt && image.author && image.license);
    assert.ok(image.originalTitle && image.date);
    if (image.licenseFile) {
      assert.match(image.licenseFile, /^licenses\/[\w.-]+\.txt$/);
      const license = await readFile(new URL(`../${image.licenseFile}`, import.meta.url), 'utf8');
      assert.match(license, /Free Art License 1\.3|GNU Free Documentation License/);
      assert.ok(license.length > 5000);
    }
    assert.equal(new URL(image.source).hostname, 'commons.wikimedia.org');
    assert.match(image.licenseUrl, /^https?:\/\//);
    assert.ok(attribution.includes(image.source) && attribution.includes(image.author));
    const file = await readFile(new URL(`../src/${image.src}`, import.meta.url));
    assert.equal(file.toString('ascii', 0, 4), 'RIFF');
    assert.equal(file.toString('ascii', 8, 12), 'WEBP');
    assert.ok(file.length <= 30 * 1024);
    photos.push(`${element.number}.webp`);
  }
  assert.equal(photos.length, 99);
  for (let number = 1; number <= 99; number++) assert.ok(ELEMENT_IMAGES[number].src);
  assert.equal(ELEMENT_IMAGES[61].kind, 'compound');
  assert.equal(ELEMENT_IMAGES[87].kind, 'mineral');
  assert.equal(ELEMENT_IMAGES[96].kind, 'compound');
  assert.deepEqual((await readdir('src/images/elements')).sort(), photos.sort());
});
