const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const componentPath = path.join(__dirname, '../force-app/main/default/lwc/syntheticReturnApprovalReview/syntheticReturnApprovalReview.js');
const componentSource = fs.readFileSync(componentPath, 'utf8');
const labelImports = [...componentSource.matchAll(/^import\s+(\w+)\s+from\s+'@salesforce\/label\/c\.([\w]+)';\s*$/gm)];
const labelStubs = labelImports.map(([, localName, apiName]) => `const ${localName} = ${JSON.stringify(apiName)};`).join('\n');
const withoutImports = componentSource
    .replace(/^import\s+\{\s*LightningElement\s*\}\s+from\s+'lwc';\s*$/m, '')
    .replace(/^import\s+\w+\s+from\s+'@salesforce\/label\/c\.[\w]+';\s*$/gm, '')
    .replace('export default class SyntheticReturnApprovalReview', 'class SyntheticReturnApprovalReview');
const testableSource = `class LightningElement {}\n${labelStubs}\n${withoutImports}\nmodule.exports = SyntheticReturnApprovalReview;`;
const sandbox = { module: { exports: {} }, Object, Boolean };
vm.runInNewContext(testableSource, sandbox, { filename: componentPath });
const Component = sandbox.module.exports;
const component = new Component();

assert.equal(component.recordedDecision, 'pending');
assert.equal(component.rmaGateDisabled, true);
component.handleSimulateRma();
assert.equal(component.rmaGateSimulated, false);

component.handleDecision({ currentTarget: { dataset: { action: 'approve' } } });
assert.equal(component.recordedDecision, 'pending');
assert.equal(component.hasValidationMessage, true);

component.handleFeeExceptionReasonChange({ target: { value: 'Synthetic exception reason' } });
component.handleDecisionReasonChange({ target: { value: 'Synthetic approval reason' } });
assert.equal(component.canRecordDecision, true);
component.handleDecision({ currentTarget: { dataset: { action: 'approve' } } });
assert.equal(component.recordedDecision, 'approved');
assert.equal(component.rmaGateDisabled, false);
component.handleDecisionReasonChange({ target: { value: 'Changed after decision' } });
component.handleFeeExceptionReasonChange({ target: { value: 'Changed after decision' } });
assert.equal(component.decisionReason, 'Synthetic approval reason');
assert.equal(component.feeExceptionReason, 'Synthetic exception reason');
component.handleSimulateRma();
assert.equal(component.rmaGateSimulated, true);

component.handleReset();
component.handleFeeExceptionReasonChange({ target: { value: 'Synthetic exception reason' } });
component.handleDecisionReasonChange({ target: { value: 'Synthetic rejection reason' } });
component.handleDecision({ currentTarget: { dataset: { action: 'reject' } } });
assert.equal(component.recordedDecision, 'rejected');
assert.equal(component.rmaGateDisabled, true);
component.handleSimulateRma();
assert.equal(component.rmaGateSimulated, false);

console.log('RPA-2 synthetic approval checks passed (reason required, approval gate, rejection block, local-only simulated next step).');
