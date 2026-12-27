var assert = require('assert');
var formatter = require('..');
var options = { currency: 'MXN' };

assert.strictEqual(formatter.format(12345.6, options), '$12,345.60');
assert.strictEqual(formatter.parse('$12,345.60', options), 12345.6);
assert.strictEqual(formatter.format(-12345.6, { currency: 'MXN', locale: 'es_MX' }), '-$12,345.60');
assert.strictEqual(formatter.format(12345.6, { currency: 'MXN', locale: 'es_ES' }), '12.345,60\u00a0$');
