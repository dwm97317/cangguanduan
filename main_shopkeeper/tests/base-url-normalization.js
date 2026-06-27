const assert = require('assert');
const { normalizeBaseUrl } = require('../utils/base-url');

assert.strictEqual(normalizeBaseUrl('http://localhost:8080/'), 'http://127.0.0.1:8080/');
assert.strictEqual(normalizeBaseUrl('http://localhost/'), 'http://127.0.0.1/');
assert.strictEqual(normalizeBaseUrl('https://example.com/'), 'https://example.com/');
assert.strictEqual(normalizeBaseUrl(''), '');

console.log('Base URL normalization passed.');
