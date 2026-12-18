const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const componentPath = path.join(__dirname, '../force-app/main/default/lwc/syntheticReturnFeePreview/syntheticReturnFeePreview.js');
const componentSource = fs.readFileSync(componentPath, 'utf8');
const labelImports = [...componentSource.matchAll(/^import\s+(\w+)\s+from\s+'@salesforce\/label\/c\.([\w]+)';\s*$/gm)];
const labelStubs = labelImports.map(([, localName, apiName]) => `const ${localName} = ${JSON.stringify(apiName)};`).join('\n');
const withoutImports = componentSource
    .replace(/^import\s+\{\s*LightningElement\s*\}\s+from\s+'lwc';\s*$/m, '')
    .replace(/^import\s+\w+\s+from\s+'@salesforce\/label\/c\.[\w]+';\s*$/gm, '')
    .replace('export default class SyntheticReturnFeePreview', 'class SyntheticReturnFeePreview');
const testableSource = `class LightningElement {}\n${labelStubs}\n${withoutImports}\nmodule.exports = SyntheticReturnFeePreview;`;
const sandbox = { module: { exports: {} }, Intl, Object, Number, Math };
vm.runInNewContext(testableSource, sandbox, { filename: componentPath });
const Component = sandbox.module.exports;
const component = new Component();

assert.equal(Array.from(component.feeLines, (line) => line.amount).join(','), '37.5,0,18,0');
assert.equal(component.totalFeeDisplay, '$55.50');

component.handleScenarioChange({ currentTarget: { value: 'zero' } });
assert.equal(component.feeLines[0].amount, 0);
assert.equal(component.totalFeeDisplay, '$0.00');

component.handleScenarioChange({ currentTarget: { value: 'blank' } });
assert.equal(component.feeLines[0].amount, 15);
assert.match(component.feeLines[0].rateDisplay, /15%/);

component.handleScenarioChange({ currentTarget: { value: 'five' } });
assert.equal(component.feeLines[0].amount, 8);

component.handleScenarioChange({ currentTarget: { value: 'wrong' } });
assert.equal(component.feeLines[0].amount, 0);
assert.equal(component.feeLines[0].rateDisplay, 'Synthetic_Return_Fee_Preview_Treatment_Waived');

component.handleScenarioChange({ currentTarget: { value: 'defective' } });
assert.equal(component.feeLines[0].amount, null);
assert.equal(component.totalFeeDisplay, 'Synthetic_Return_Fee_Preview_No_Fee_Total');

console.log('RPA-5 synthetic fee preview checks passed (mixed, explicit zero, blank fallback, 5%, company-error waiver, warranty route).');
