const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const componentPath = path.join(__dirname, '../force-app/main/default/lwc/syntheticRmaInstructions/syntheticRmaInstructions.js');
const templatePath = path.join(__dirname, '../force-app/main/default/lwc/syntheticRmaInstructions/syntheticRmaInstructions.html');
const labelsPath = path.join(__dirname, '../force-app/main/default/labels/CustomLabels.labels-meta.xml');
const componentSource = fs.readFileSync(componentPath, 'utf8');
const templateSource = fs.readFileSync(templatePath, 'utf8');
const labelsSource = fs.readFileSync(labelsPath, 'utf8');
const labelImports = [...componentSource.matchAll(/^import\s+(\w+)\s+from\s+'@salesforce\/label\/c\.([\w]+)';\s*$/gm)];

function labelValue(apiName) {
    const escapedName = apiName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = labelsSource.match(new RegExp(`<labels><fullName>${escapedName}</fullName>.*?<value>(.*?)</value></labels>`, 's'));
    assert.ok(match, `Expected Custom Label ${apiName} to exist`);
    return match[1];
}

const labelStubs = labelImports
    .map(([, localName, apiName]) => `const ${localName} = ${JSON.stringify(labelValue(apiName))};`)
    .join('\n');
const withoutImports = componentSource
    .replace(/^import\s+\{\s*LightningElement\s*\}\s+from\s+'lwc';\s*$/m, '')
    .replace(/^import\s+\w+\s+from\s+'@salesforce\/label\/c\.[\w]+';\s*$/gm, '')
    .replace('export default class SyntheticRmaInstructions', 'class SyntheticRmaInstructions');
const testableSource = `class LightningElement {}\n${labelStubs}\n${withoutImports}\nmodule.exports = SyntheticRmaInstructions;`;
const sandbox = { module: { exports: {} }, Object };
vm.runInNewContext(testableSource, sandbox, { filename: componentPath });
const Component = sandbox.module.exports;
const component = new Component();

assert.match(templateSource, /disabled=\{submitDisabled\}/);
assert.match(templateSource, /\{submitButtonDisplay\}/);
assert.equal(component.submitButtonDisplay, 'Submit demo return');
assert.equal(component.submitDisabled, false);

component.handleSubmitDemo();
assert.equal(component.requestState, 'requested');
assert.equal(component.submitButtonDisplay, 'Submitting return…');
assert.equal(component.submitDisabled, true);
assert.equal(component.statusDisplay, 'Requested · demo');
const firstRequestReference = component.requestReferenceDisplay;
const firstSubmitAttempts = component.submitAttempts;

component.handleSubmitDemo();
assert.equal(component.submitAttempts, firstSubmitAttempts);
assert.equal(component.requestState, 'requested');
assert.equal(component.submitButtonDisplay, 'Submitting return…');
assert.equal(component.requestReferenceDisplay, firstRequestReference);

component.handleResolveResponse();
assert.equal(component.requestState, 'issued');
assert.equal(component.submitButtonDisplay, 'Submit demo return');
assert.equal(component.submitDisabled, true);

console.log('RPA-10 pending feedback checks passed (immediate pending button label, disabled state, duplicate-click guard, and label reset after response).');
