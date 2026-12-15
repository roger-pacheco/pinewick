const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const gatePath = path.join(__dirname, '../force-app/main/default/lwc/syntheticWarrantyApprovalReview/warrantyApprovalGate.js');
const source = fs.readFileSync(gatePath, 'utf8')
    .replace(/^export\s+/gm, '')
    + '\nmodule.exports = { canPrepareManufacturerSubmission, transitionApproval };';
const sandbox = { module: { exports: {} } };
vm.runInNewContext(source, sandbox, { filename: gatePath });
const { canPrepareManufacturerSubmission, transitionApproval } = sandbox.module.exports;

assert.equal(canPrepareManufacturerSubmission('pending'), false, 'pending approval must block packaging');
assert.equal(canPrepareManufacturerSubmission('rejected'), false, 'rejected approval must block packaging');
assert.equal(canPrepareManufacturerSubmission('approved'), true, 'only an approved local decision may pass the demo gate');
assert.equal(transitionApproval('pending', 'approve', '   '), 'pending', 'a blank reason must not record a decision');
assert.equal(transitionApproval('pending', 'approve', 'Synthetic approval reason'), 'approved');
assert.equal(transitionApproval('pending', 'reject', 'Synthetic rejection reason'), 'rejected');
assert.equal(transitionApproval('approved', 'reject', 'Synthetic reason'), 'approved', 'a recorded decision cannot be changed without reset');

const componentPath = path.join(__dirname, '../force-app/main/default/lwc/syntheticWarrantyApprovalReview/syntheticWarrantyApprovalReview.js');
const componentSource = fs.readFileSync(componentPath, 'utf8');
assert.match(componentSource, /canPrepareManufacturerSubmission\(this\.approvalState\)/, 'component must use the tested gate');
assert.doesNotMatch(componentSource, /fetch\s*\(|createRecord|updateRecord|submit\w*Manufacturer/i, 'prototype must not issue external or Salesforce writes');

console.log('RPA-9 synthetic approval checks passed: pending/rejected block, approved demo passes, reasons are required and recorded decisions lock.');
