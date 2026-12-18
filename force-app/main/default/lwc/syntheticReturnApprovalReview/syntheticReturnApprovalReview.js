import { LightningElement } from 'lwc';
import title from '@salesforce/label/c.Synthetic_Return_Approval_Title';
import prototypeBadge from '@salesforce/label/c.Synthetic_Return_Approval_Badge';
import fixtureHeading from '@salesforce/label/c.Synthetic_Return_Approval_Fixture_Heading';
import fixtureNotice from '@salesforce/label/c.Synthetic_Return_Approval_Fixture_Notice';
import requestSummaryLabel from '@salesforce/label/c.Synthetic_Return_Approval_Request_Summary_Label';
import requestSummaryHeading from '@salesforce/label/c.Synthetic_Return_Approval_Request_Summary_Heading';
import referenceLabel from '@salesforce/label/c.Synthetic_Return_Approval_Reference_Label';
import referenceValue from '@salesforce/label/c.Synthetic_Return_Approval_Reference_Value';
import submitterLabel from '@salesforce/label/c.Synthetic_Return_Approval_Submitter_Label';
import submitterValue from '@salesforce/label/c.Synthetic_Return_Approval_Submitter_Value';
import approvalRequirementLabel from '@salesforce/label/c.Synthetic_Return_Approval_Requirement_Label';
import approvalRequirementValue from '@salesforce/label/c.Synthetic_Return_Approval_Requirement_Value';
import currentDecisionLabel from '@salesforce/label/c.Synthetic_Return_Approval_Current_Decision_Label';
import pendingDecision from '@salesforce/label/c.Synthetic_Return_Approval_Pending_Decision';
import approvedDecision from '@salesforce/label/c.Synthetic_Return_Approval_Approved_Decision';
import rejectedDecision from '@salesforce/label/c.Synthetic_Return_Approval_Rejected_Decision';
import linesLabel from '@salesforce/label/c.Synthetic_Return_Approval_Lines_Label';
import linesHeading from '@salesforce/label/c.Synthetic_Return_Approval_Lines_Heading';
import itemColumn from '@salesforce/label/c.Synthetic_Return_Approval_Item_Column';
import quantityColumn from '@salesforce/label/c.Synthetic_Return_Approval_Quantity_Column';
import reasonColumn from '@salesforce/label/c.Synthetic_Return_Approval_Reason_Column';
import eligibilityColumn from '@salesforce/label/c.Synthetic_Return_Approval_Eligibility_Column';
import feeColumn from '@salesforce/label/c.Synthetic_Return_Approval_Fee_Column';
import demoItem from '@salesforce/label/c.Synthetic_Return_Approval_Demo_Item';
import demoReason from '@salesforce/label/c.Synthetic_Return_Approval_Demo_Reason';
import demoEligibility from '@salesforce/label/c.Synthetic_Return_Approval_Demo_Eligibility';
import demoFee from '@salesforce/label/c.Synthetic_Return_Approval_Demo_Fee';
import exceptionLabel from '@salesforce/label/c.Synthetic_Return_Approval_Exception_Label';
import exceptionHeading from '@salesforce/label/c.Synthetic_Return_Approval_Exception_Heading';
import exceptionNotice from '@salesforce/label/c.Synthetic_Return_Approval_Exception_Notice';
import exceptionReasonLabel from '@salesforce/label/c.Synthetic_Return_Approval_Exception_Reason_Label';
import noFeeEditNotice from '@salesforce/label/c.Synthetic_Return_Approval_No_Fee_Edit_Notice';
import decisionLabel from '@salesforce/label/c.Synthetic_Return_Approval_Decision_Label';
import decisionHeading from '@salesforce/label/c.Synthetic_Return_Approval_Decision_Heading';
import decisionReasonLabel from '@salesforce/label/c.Synthetic_Return_Approval_Decision_Reason_Label';
import decisionActionsLabel from '@salesforce/label/c.Synthetic_Return_Approval_Decision_Actions_Label';
import approveButton from '@salesforce/label/c.Synthetic_Return_Approval_Approve_Button';
import rejectButton from '@salesforce/label/c.Synthetic_Return_Approval_Reject_Button';
import resetButton from '@salesforce/label/c.Synthetic_Return_Approval_Reset_Button';
import reasonRequired from '@salesforce/label/c.Synthetic_Return_Approval_Reason_Required';
import recordedDecisionLabel from '@salesforce/label/c.Synthetic_Return_Approval_Recorded_Decision_Label';
import recordedDecisionHeading from '@salesforce/label/c.Synthetic_Return_Approval_Recorded_Decision_Heading';
import approverLabel from '@salesforce/label/c.Synthetic_Return_Approval_Approver_Label';
import demoApproverValue from '@salesforce/label/c.Synthetic_Return_Approval_Demo_Approver_Value';
import decisionDateLabel from '@salesforce/label/c.Synthetic_Return_Approval_Decision_Date_Label';
import localDecisionDateValue from '@salesforce/label/c.Synthetic_Return_Approval_Local_Decision_Date_Value';
import rmaGateHeading from '@salesforce/label/c.Synthetic_Return_Approval_Rma_Gate_Heading';
import rmaPending from '@salesforce/label/c.Synthetic_Return_Approval_Rma_Pending';
import rmaRejected from '@salesforce/label/c.Synthetic_Return_Approval_Rma_Rejected';
import rmaApproved from '@salesforce/label/c.Synthetic_Return_Approval_Rma_Approved';
import rmaSimulated from '@salesforce/label/c.Synthetic_Return_Approval_Rma_Simulated';
import simulateRmaButton from '@salesforce/label/c.Synthetic_Return_Approval_Simulate_Rma_Button';
import footer from '@salesforce/label/c.Synthetic_Return_Approval_Footer';

const DEMO_RETURN_LINES = Object.freeze([
    Object.freeze({
        key: 'demo-line-1',
        item: demoItem,
        quantity: 2,
        reason: demoReason,
        eligibility: demoEligibility,
        fee: demoFee
    })
]);

const LABELS = {
    title, prototypeBadge, fixtureHeading, fixtureNotice, requestSummaryLabel,
    requestSummaryHeading, referenceLabel, referenceValue, submitterLabel,
    submitterValue, approvalRequirementLabel, approvalRequirementValue,
    currentDecisionLabel, linesLabel, linesHeading, itemColumn, quantityColumn,
    reasonColumn, eligibilityColumn, feeColumn, exceptionLabel, exceptionHeading,
    exceptionNotice, exceptionReasonLabel, noFeeEditNotice, decisionLabel,
    decisionHeading, decisionReasonLabel, decisionActionsLabel, approveButton,
    rejectButton, resetButton, recordedDecisionLabel, recordedDecisionHeading,
    approverLabel, demoApproverValue, decisionDateLabel, localDecisionDateValue,
    rmaGateHeading, simulateRmaButton, footer
};

export default class SyntheticReturnApprovalReview extends LightningElement {
    recordedDecision = 'pending';
    decisionReason = '';
    feeExceptionReason = '';
    validationMessage = '';
    rmaGateSimulated = false;

    get labels() {
        return LABELS;
    }

    get reviewLines() {
        return DEMO_RETURN_LINES;
    }

    get decisionStatusDisplay() {
        if (this.recordedDecision === 'approved') {
            return approvedDecision;
        }
        if (this.recordedDecision === 'rejected') {
            return rejectedDecision;
        }
        return pendingDecision;
    }

    get decisionActionsDisabled() {
        return this.recordedDecision !== 'pending';
    }

    get showDecisionDetails() {
        return this.recordedDecision !== 'pending';
    }

    get hasValidationMessage() {
        return Boolean(this.validationMessage);
    }

    get canRecordDecision() {
        return this.recordedDecision === 'pending'
            && this.decisionReason.trim().length > 0
            && this.feeExceptionReason.trim().length > 0;
    }

    get rmaGateDisabled() {
        return this.recordedDecision !== 'approved'
            || this.decisionReason.trim().length === 0
            || this.feeExceptionReason.trim().length === 0
            || this.rmaGateSimulated;
    }

    get rmaGateStatus() {
        if (this.recordedDecision === 'rejected') {
            return rmaRejected;
        }
        if (this.recordedDecision !== 'approved') {
            return rmaPending;
        }
        return this.rmaGateSimulated ? rmaSimulated : rmaApproved;
    }

    handleFeeExceptionReasonChange(event) {
        if (this.recordedDecision !== 'pending') {
            return;
        }
        this.feeExceptionReason = event.target.value;
        this.validationMessage = '';
    }

    handleDecisionReasonChange(event) {
        if (this.recordedDecision !== 'pending') {
            return;
        }
        this.decisionReason = event.target.value;
        this.validationMessage = '';
    }

    handleDecision(event) {
        if (!this.canRecordDecision) {
            this.validationMessage = reasonRequired;
            return;
        }
        const action = event.currentTarget.dataset.action;
        if (action !== 'approve' && action !== 'reject') {
            return;
        }
        this.recordedDecision = action === 'approve' ? 'approved' : 'rejected';
        this.validationMessage = '';
        this.rmaGateSimulated = false;
    }

    handleSimulateRma() {
        if (!this.rmaGateDisabled) {
            this.rmaGateSimulated = true;
        }
    }

    handleReset() {
        this.recordedDecision = 'pending';
        this.decisionReason = '';
        this.feeExceptionReason = '';
        this.validationMessage = '';
        this.rmaGateSimulated = false;
    }
}
