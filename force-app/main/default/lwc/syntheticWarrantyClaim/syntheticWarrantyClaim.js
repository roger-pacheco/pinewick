import { LightningElement } from 'lwc';
import title from '@salesforce/label/c.Synthetic_Warranty_Claim_Title';
import prototypeBadge from '@salesforce/label/c.Synthetic_Warranty_Claim_Badge';
import notice from '@salesforce/label/c.Synthetic_Warranty_Claim_Notice';
import orderHeading from '@salesforce/label/c.Synthetic_Warranty_Claim_Order_Heading';
import orderValue from '@salesforce/label/c.Synthetic_Warranty_Claim_Order_Value';
import modelLabel from '@salesforce/label/c.Synthetic_Warranty_Claim_Model_Label';
import modelValue from '@salesforce/label/c.Synthetic_Warranty_Claim_Model_Value';
import purchaseDateLabel from '@salesforce/label/c.Synthetic_Warranty_Claim_Purchase_Date_Label';
import purchaseDateValue from '@salesforce/label/c.Synthetic_Warranty_Claim_Purchase_Date_Value';
import serialLabel from '@salesforce/label/c.Synthetic_Warranty_Claim_Serial_Label';
import inServiceDateLabel from '@salesforce/label/c.Synthetic_Warranty_Claim_In_Service_Label';
import problemLabel from '@salesforce/label/c.Synthetic_Warranty_Claim_Problem_Label';
import evidenceLabel from '@salesforce/label/c.Synthetic_Warranty_Claim_Evidence_Label';
import evidenceNotice from '@salesforce/label/c.Synthetic_Warranty_Claim_Evidence_Notice';
import evidenceSelectedLabel from '@salesforce/label/c.Synthetic_Warranty_Claim_Evidence_Selected';
import submitButton from '@salesforce/label/c.Synthetic_Warranty_Claim_Submit_Button';
import validationMessage from '@salesforce/label/c.Synthetic_Warranty_Claim_Validation';
import submittedHeading from '@salesforce/label/c.Synthetic_Warranty_Claim_Submitted_Heading';
import submittedStatus from '@salesforce/label/c.Synthetic_Warranty_Claim_Submitted_Status';
import manufacturerStatus from '@salesforce/label/c.Synthetic_Warranty_Claim_Manufacturer_Status';
import approvalStatus from '@salesforce/label/c.Synthetic_Warranty_Claim_Approval_Status';
import resultNotice from '@salesforce/label/c.Synthetic_Warranty_Claim_Result_Notice';
import footer from '@salesforce/label/c.Synthetic_Warranty_Claim_Footer';

const LABELS = Object.freeze({
    title, prototypeBadge, notice, orderHeading, orderValue, modelLabel, modelValue,
    purchaseDateLabel, purchaseDateValue, serialLabel, inServiceDateLabel,
    problemLabel, evidenceLabel, evidenceNotice, evidenceSelectedLabel,
    submitButton, validationMessage, submittedHeading, submittedStatus,
    manufacturerStatus, approvalStatus, resultNotice, footer
});

export default class SyntheticWarrantyClaim extends LightningElement {
    serialNumber = '';
    inServiceDate = '';
    problemDescription = '';
    selectedEvidenceName = '';
    claimSubmitted = false;
    hasValidationError = false;

    get labels() {
        return LABELS;
    }

    get hasEvidenceName() {
        return Boolean(this.selectedEvidenceName);
    }

    get hasValidationMessage() {
        return this.hasValidationError;
    }

    handleFieldChange(event) {
        const field = event.currentTarget.dataset.field;
        if (field === 'serialNumber') {
            this.serialNumber = event.target.value;
        } else if (field === 'inServiceDate') {
            this.inServiceDate = event.target.value;
        } else if (field === 'problemDescription') {
            this.problemDescription = event.target.value;
        }
        this.hasValidationError = false;
    }

    handleEvidenceChange(event) {
        const file = event.target.files && event.target.files[0];
        this.selectedEvidenceName = file ? file.name : '';
    }

    handleSubmit(event) {
        event.preventDefault();
        if (this.claimSubmitted) {
            return;
        }
        const requiredFieldsValid = [
            ...this.template.querySelectorAll('lightning-input, lightning-textarea')
        ].reduce((valid, field) => field.reportValidity() && valid, true);
        if (!requiredFieldsValid || !this.serialNumber.trim() || !this.inServiceDate || !this.problemDescription.trim()) {
            this.hasValidationError = true;
            return;
        }
        this.hasValidationError = false;
        this.claimSubmitted = true;
    }
}
