import assert from 'node:assert/strict';
import test from 'node:test';
import strategies from '../src/strategies.js';

test('provides the known strategy and the default advice', () => {
    const person = { traits: 'sakin' };
    assert.equal(strategies.getStrategy('apology', person).steps.length, 4);
    assert.equal(strategies.getStrategy('unknown', person).steps.length, 1);
});

test('adds a warning only when relevant to the person', () => {
    const sensitive = strategies.getStrategy('support', { traits: 'alıngan' });
    assert.ok(sensitive.warning);
    assert.equal(strategies.getStrategy('support', { traits: 'sakin' }).warning, undefined);
});
