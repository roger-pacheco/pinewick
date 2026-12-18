import { LightningElement } from 'lwc';
import title from '@salesforce/label/c.Synthetic_Warranty_Approval_Title';
import badge from '@salesforce/label/c.Synthetic_Warranty_Approval_Badge';
import notice from '@salesforce/label/c.Synthetic_Warranty_Approval_Notice';
import summaryHeading from '@salesforce/label/c.Synthetic_Warranty_Approval_Summary';
import claimRefLabel from '@salesforce/label/c.Synthetic_Warranty_Approval_Claim_Ref_Label';
import claimRefValue from '@salesforce/label/c.Synthetic_Warranty_Approval_Claim_Ref_Value';
import orderLabel from '@salesforce/label/c.Synthetic_Warranty_Approval_Order_Label';
import orderValue from '@salesforce/label/c.Synthetic_Warranty_Approval_Order_Value';
import productLabel from '@salesforce/label/c.Synthetic_Warranty_Approval_Product_Label';
import productValue from '@salesforce/label/c.Synthetic_Warranty_Approval_Product_Value';
import serialLabel from '@salesforce/label/c.Synthetic_Warranty_Approval_Serial_Label';
import serialValue from '@salesforce/label/c.Synthetic_Warranty_Approval_Serial_Value';
import serviceDateLabel from '@salesforce/label/c.Synthetic_Warranty_Approval_Service_Date_Label';
import serviceDateValue from '@salesforce/label/c.Synthetic_Warranty_Approval_Service_Date_Value';
import evidenceLabel from '@salesforce/label/c.Synthetic_Warranty_Approval_Evidence_Label';
import evidenceValue from '@salesforce/label/c.Synthetic_Warranty_Approval_Evidence_Value';
import manufacturerLabel from '@salesforce/label/c.Synthetic_Warranty_Approval_Manufacturer_Label';
import manufacturerValue from '@salesforce/label/c.Synthetic_Warranty_Approval_Manufacturer_Value';
import ruleLabel from '@salesforce/label/c.Synthetic_Warranty_Approval_Rule_Label';
import ruleValue from '@salesforce/label/c.Synthetic_Warranty_Approval_Rule_Value';
import buyerStatusHeading from '@salesforce/label/c.Synthetic_Warranty_Approval_Buyer_Status_Heading';
import statusPending from '@salesforce/label/c.Synthetic_Warranty_Approval_Status_Pending';
import statusApproved from '@salesforce/label/c.Synthetic_Warranty_Approval_Status_Approved';
import statusRejected from '@salesforce/label/c.Synthetic_Warranty_Approval_Status_Rejected';
import staffHeading from '@salesforce/label/c.Synthetic_Warranty_Approval_Staff_Heading';
import reasonLabel from '@salesforce/label/c.Synthetic_Warranty_Approval_Reason_Label';
import reasonRequired from '@salesforce/label/c.Synthetic_Warranty_Approval_Reason_Required';
import approveButton from '@salesforce/label/c.Synthetic_Warranty_Approval_Approve_Button';
import rejectButton from '@salesforce/label/c.Synthetic_Warranty_Approval_Reject_Button';
import resetButton from '@salesforce/label/c.Synthetic_Warranty_Approval_Reset_Button';
import decisionPending from '@salesforce/label/c.Synthetic_Warranty_Approval_Decision_Pending';
import decisionApproved from '@salesforce/label/c.Synthetic_Warranty_Approval_Decision_Approved';
import decisionRejected from '@salesforce/label/c.Synthetic_Warranty_Approval_Decision_Rejected';
import approverLabel from '@salesforce/label/c.Synthetic_Warranty_Approval_Approver_Label';
import approverValue from '@salesforce/label/c.Synthetic_Warranty_Approval_Approver_Value';
import timeLabel from '@salesforce/label/c.Synthetic_Warranty_Approval_Time_Label';
import timeValue from '@salesforce/label/c.Synthetic_Warranty_Approval_Time_Value';
import gateHeading from '@salesforce/label/c.Synthetic_Warranty_Approval_Gate_Heading';
import gatePending from '@salesforce/label/c.Synthetic_Warranty_Approval_Gate_Pending';
import gateRejected from '@salesforce/label/c.Synthetic_Warranty_Approval_Gate_Rejected';
import gateApproved from '@salesforce/label/c.Synthetic_Warranty_Approval_Gate_Approved';
import gateButton from '@salesforce/label/c.Synthetic_Warranty_Approval_Gate_Button';
import footer from '@salesforce/label/c.Synthetic_Warranty_Approval_Footer';
import { canPrepareManufacturerSubmission, transitionApproval } from './warrantyApprovalGate';

const LABELS = Object.freeze({
    title, badge, notice, summaryHeading, claimRefLabel, claimRefValue, orderLabel,
    orderValue, productLabel, productValue, serialLabel, serialValue,
    serviceDateLabel, serviceDateValue, evidenceLabel, evidenceValue,
    manufacturerLabel, manufacturerValue, ruleLabel, ruleValue,
    buyerStatusHeading, staffHeading, reasonLabel, approveButton, rejectButton,
    resetButton, approverLabel, approverValue, timeLabel, timeValue,
    gateHeading, gateButton, footer
});

export default class SyntheticWarrantyApprovalReview extends LightningElement {
    approvalState = 'pending';
    decisionReason = '';
    validationMessage = '';
    gateMessage = '';

    get labels() {
        return LABELS;
    }

    get buyerStatus() {
        if (this.approvalState === 'approved') {
            return statusApproved;
        }
        if (this.approvalState === 'rejected') {
            return statusRejected;
        }
        return statusPending;
    }

    get decisionStatus() {
        if (this.approvalState === 'approved') {
            return decisionApproved;
        }
        if (this.approvalState === 'rejected') {
            return decisionRejected;
        }
        return decisionPending;
    }

    get decisionActionsDisabled() {
        return this.approvalState !== 'pending';
    }

    get showDecisionDetails() {
        return this.approvalState !== 'pending';
    }

    get hasValidationMessage() {
        return Boolean(this.validationMessage);
    }

    get gateStatus() {
        if (this.gateMessage) {
            return this.gateMessage;
        }
        if (this.approvalState === 'rejected') {
            return gateRejected;
        }
        if (!canPrepareManufacturerSubmission(this.approvalState)) {
            return gatePending;
        }
        return gateApproved;
    }

    handleReasonChange(event) {
        if (this.approvalState !== 'pending') {
            return;
        }
        this.decisionReason = event.target.value;
        this.validationMessage = '';
    }

    handleDecision(event) {
        const action = event.currentTarget.dataset.action;
        const nextStatus = transitionApproval(this.approvalState, action, this.decisionReason);
        if (nextStatus === this.approvalState) {
            if (!this.decisionReason.trim()) {
                this.validationMessage = reasonRequired;
            }
            return;
        }
        this.approvalState = nextStatus;
        this.validationMessage = '';
        this.gateMessage = '';
    }

    handleGateCheck() {
        this.gateMessage = canPrepareManufacturerSubmission(this.approvalState)
            ? gateApproved
            : (this.approvalState === 'rejected' ? gateRejected : gatePending);
    }

    handleReset() {
        this.approvalState = 'pending';
        this.decisionReason = '';
        this.validationMessage = '';
        this.gateMessage = '';
    }
}
