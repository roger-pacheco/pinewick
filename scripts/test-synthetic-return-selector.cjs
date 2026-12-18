const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const componentPath = 'force-app/main/default/lwc/syntheticReturnSelector/syntheticReturnSelector.js';
const templatePath = 'force-app/main/default/lwc/syntheticReturnSelector/syntheticReturnSelector.html';
const source = fs.readFileSync(componentPath, 'utf8');
const template = fs.readFileSync(templatePath, 'utf8');

const helperSource = source.match(/function maxReturnQuantity\(line\) \{[\s\S]*?\n\}/);
assert.ok(helperSource, 'maxReturnQuantity helper is present');
const maxReturnQuantity = vm.runInNewContext(`(${helperSource[0]})`);

const quantityCases = [
    [{ shippedQty: 8, availableQty: 8 }, 8, 'caps at 8 shipped and available'],
    [{ shippedQty: 8, availableQty: 12 }, 8, 'never exceeds shipped quantity'],
    [{ shippedQty: 8, availableQty: 5 }, 5, 'respects smaller remaining quantity'],
    [{ shippedQty: 8, availableQty: 0 }, 0, 'blocks when nothing remains'],
    [{ shippedQty: -1, availableQty: 5 }, 0, 'fails closed for negative shipped quantity'],
    [{ shippedQty: 8.8, availableQty: 5.9 }, 5, 'returns a whole-unit cap'],
    [{ shippedQty: 'invalid', availableQty: 5 }, 0, 'fails closed for invalid shipped quantity'],
    [{ shippedQty: 8 }, 0, 'fails closed when available quantity is missing']
];

for (const [input, expected, description] of quantityCases) {
    assert.equal(maxReturnQuantity(input), expected, description);
}

const excludedBlock = source.match(/excludedCategoryKeys: Object\.freeze\(\[([\s\S]*?)\]\)/);
assert.ok(excludedBlock, 'exercise-only excluded category keys are present');
assert.match(excludedBlock[1], /'specialOrder'/, 'special-order category is excluded in the exercise fixture');
assert.match(source, /const categoryExcluded = excludedCategoryKeys\.has\(line\.categoryKey\);/);
assert.match(source, /const eligible = !categoryExcluded && hasAvailableQuantity && daysSinceShip <= windowDays;/);
assert.match(source, /Math\.min\(Math\.floor\(safeValue\), maxReturnQty\)/, 'input changes are clamped to the same cap');
assert.match(template, /max=\{line\.maxReturnQty\}/, 'rendered numeric input receives the computed maximum');
assert.match(source, /productKey: 'specialOrder'/, 'special-order bearing fixture is present');

const feeTotalSource = source.match(/function calculateSelectedFeeTotal\(selectedLines\) \{[\s\S]*?\n\}/);
assert.ok(feeTotalSource, 'calculateSelectedFeeTotal helper is present');
const calculateSelectedFeeTotal = vm.runInNewContext(`(${feeTotalSource[0]})`, {
    feeNotAvailable: 'Fee total unavailable',
    formatCurrency: (value) => `USD ${value.toFixed(2)}`
});
assert.equal(
    calculateSelectedFeeTotal([
        { feeDetailsAvailable: true, feeAmount: 1.25 },
        { feeDetailsAvailable: true, feeAmount: 2.5 }
    ]),
    'USD 3.75',
    'complete selected fees are totaled'
);
assert.equal(
    calculateSelectedFeeTotal([
        { feeDetailsAvailable: true, feeAmount: 1.25 },
        { feeDetailsAvailable: false, feeAmount: null }
    ]),
    'Fee total unavailable',
    'mixed selections do not present a partial fee total as complete'
);
assert.equal(calculateSelectedFeeTotal([]), 'USD 0.00', 'empty fee list has a neutral total');
assert.match(source, /return calculateSelectedFeeTotal\(this\.selectedLines\);/, 'component delegates to the exercised fee-total helper');

console.log(`Passed ${quantityCases.length} quantity cases, 3 executed fee-total cases, and the exercise special-order/rendered-cap checks.`);
