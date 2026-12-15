const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const componentPath = path.join(__dirname, '../force-app/main/default/lwc/syntheticRmaInstructions/syntheticRmaInstructions.js');
const componentSource = fs.readFileSync(componentPath, 'utf8');
const labelImports = [...componentSource.matchAll(/^import\s+(\w+)\s+from\s+'@salesforce\/label\/c\.([\w]+)';\s*$/gm)];
const labelStubs = labelImports.map(([, localName, apiName]) => {
    const value = apiName === 'Synthetic_Rma_Instructions_Request_Reference_Value'
        ? 'DEMO-REQ-{0} · local fixture only'
        : apiName;
    return `const ${localName} = ${JSON.stringify(value)};`;
}).join('\n');
const withoutImports = componentSource
    .replace(/^import\s+\{\s*LightningElement\s*\}\s+from\s+'lwc';\s*$/m, '')
    .replace(/^import\s+\w+\s+from\s+'@salesforce\/label\/c\.[\w]+';\s*$/gm, '')
    .replace('export default class SyntheticRmaInstructions', 'class SyntheticRmaInstructions');
const testableSource = `class LightningElement {}\n${labelStubs}\n${withoutImports}\nmodule.exports = SyntheticRmaInstructions;`;
const sandbox = { module: { exports: {} }, Object };
vm.runInNewContext(testableSource, sandbox, { filename: componentPath });
const Component = sandbox.module.exports;
const component = new Component();

assert.equal(component.labels.methodLabel, 'Synthetic_Rma_Instructions_Method_Label');
assert.equal(component.returnLines[0].route, 'ship');
assert.equal(component.returnLines[1].route, 'dropoff');
assert.equal(component.returnLines[1].isDropOff, true);
assert.equal(component.submitDisabled, false);
component.handleSubmitDemo();
assert.equal(component.requestState, 'requested');
assert.equal(component.submitDisabled, true);
const initialRequestReference = component.requestReferenceDisplay;
assert.equal(initialRequestReference, 'DEMO-REQ-01 · local fixture only');
component.handleSubmitDemo();
assert.equal(component.requestState, 'requested');
assert.equal(component.requestReferenceDisplay, initialRequestReference);
component.handleResolveResponse();
assert.equal(component.requestState, 'issued');
assert.equal(component.rmaNumber, 'Synthetic_Rma_Instructions_Rma_Number_Value');

component.handleReset();
assert.equal(component.requestReferenceDisplay, 'DEMO-REQ-02 · local fixture only');
component.handleScenarioChange({ currentTarget: { value: 'ambiguous' } });
component.handleSubmitDemo();
component.handleResolveResponse();
assert.equal(component.requestState, 'ambiguous');
assert.equal(component.submitDisabled, true);
assert.equal(component.showReconcileAction, true);
const ambiguousRequestReference = component.requestReferenceDisplay;
const ambiguousSubmitAttempts = component.submitAttempts;
component.handleReset();
component.handleScenarioChange({ currentTarget: { value: 'success' } });
assert.equal(component.requestState, 'ambiguous');
assert.equal(component.selectedScenario, 'ambiguous');
assert.equal(component.requestReferenceDisplay, ambiguousRequestReference);
component.handleSubmitDemo();
assert.equal(component.submitAttempts, ambiguousSubmitAttempts);
assert.equal(component.requestState, 'ambiguous');
component.handleReconcile();
assert.equal(component.requestState, 'issued');
assert.equal(component.requestReferenceDisplay, ambiguousRequestReference);

component.handleReset();
assert.equal(component.requestReferenceDisplay, 'DEMO-REQ-03 · local fixture only');
component.handleScenarioChange({ currentTarget: { value: 'failure' } });
component.handleSubmitDemo();
component.handleResolveResponse();
assert.equal(component.requestState, 'failed');
assert.equal(component.submitDisabled, true);

component.handleReset();
component.handleScenarioChange({ currentTarget: { value: 'approvalPending' } });
assert.equal(component.submitDisabled, true);
component.handleSubmitDemo();
assert.equal(component.requestState, 'notSubmitted');

console.log('RPA-4 synthetic RMA checks passed (Requested first, duplicate lock, ambiguous reconciliation, failure, approval gate, line-level shipping/drop-off).');
