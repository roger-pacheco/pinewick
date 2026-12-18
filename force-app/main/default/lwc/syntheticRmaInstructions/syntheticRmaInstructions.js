import { LightningElement } from 'lwc';
import kicker from '@salesforce/label/c.Synthetic_Rma_Instructions_Kicker';
import title from '@salesforce/label/c.Synthetic_Rma_Instructions_Title';
import intro from '@salesforce/label/c.Synthetic_Rma_Instructions_Intro';
import demoBadge from '@salesforce/label/c.Synthetic_Rma_Instructions_Demo_Badge';
import demoNoticeHeading from '@salesforce/label/c.Synthetic_Rma_Instructions_Demo_Notice_Heading';
import demoNotice from '@salesforce/label/c.Synthetic_Rma_Instructions_Demo_Notice';
import scenarioLabel from '@salesforce/label/c.Synthetic_Rma_Instructions_Scenario_Label';
import scenarioSuccess from '@salesforce/label/c.Synthetic_Rma_Instructions_Scenario_Success';
import scenarioAmbiguous from '@salesforce/label/c.Synthetic_Rma_Instructions_Scenario_Ambiguous';
import scenarioFailure from '@salesforce/label/c.Synthetic_Rma_Instructions_Scenario_Failure';
import scenarioApprovalPending from '@salesforce/label/c.Synthetic_Rma_Instructions_Scenario_Approval_Pending';
import sameDayNote from '@salesforce/label/c.Synthetic_Rma_Instructions_Same_Day_Note';
import approvalLabel from '@salesforce/label/c.Synthetic_Rma_Instructions_Approval_Label';
import approvalApproved from '@salesforce/label/c.Synthetic_Rma_Instructions_Approval_Approved';
import approvalPending from '@salesforce/label/c.Synthetic_Rma_Instructions_Approval_Pending';
import approvalNote from '@salesforce/label/c.Synthetic_Rma_Instructions_Approval_Note';
import linesLabel from '@salesforce/label/c.Synthetic_Rma_Instructions_Lines_Label';
import linesHeading from '@salesforce/label/c.Synthetic_Rma_Instructions_Lines_Heading';
import lineLabel from '@salesforce/label/c.Synthetic_Rma_Instructions_Line_Label';
import quantityLabel from '@salesforce/label/c.Synthetic_Rma_Instructions_Quantity_Label';
import methodLabel from '@salesforce/label/c.Synthetic_Rma_Instructions_Method_Label';
import shippingItem from '@salesforce/label/c.Synthetic_Rma_Instructions_Shipping_Item';
import hazmatItem from '@salesforce/label/c.Synthetic_Rma_Instructions_Hazmat_Item';
import shippingMethodTitle from '@salesforce/label/c.Synthetic_Rma_Instructions_Shipping_Method_Title';
import shippingMethodDetails from '@salesforce/label/c.Synthetic_Rma_Instructions_Shipping_Method_Details';
import dropOffMethodTitle from '@salesforce/label/c.Synthetic_Rma_Instructions_Dropoff_Method_Title';
import dropOffMethodDetails from '@salesforce/label/c.Synthetic_Rma_Instructions_Dropoff_Method_Details';
import homeBranchLabel from '@salesforce/label/c.Synthetic_Rma_Instructions_Home_Branch_Label';
import homeBranchValue from '@salesforce/label/c.Synthetic_Rma_Instructions_Home_Branch_Value';
import expectedArrivalLabel from '@salesforce/label/c.Synthetic_Rma_Instructions_Expected_Arrival_Label';
import expectedArrivalNotSet from '@salesforce/label/c.Synthetic_Rma_Instructions_Expected_Arrival_Not_Set';
import branchNoticeText from '@salesforce/label/c.Synthetic_Rma_Instructions_Branch_Notice_Text';
import requestStatusHeading from '@salesforce/label/c.Synthetic_Rma_Instructions_Request_Status_Heading';
import statusReady from '@salesforce/label/c.Synthetic_Rma_Instructions_Status_Ready';
import statusRequested from '@salesforce/label/c.Synthetic_Rma_Instructions_Status_Requested';
import statusIssued from '@salesforce/label/c.Synthetic_Rma_Instructions_Status_Issued';
import statusAmbiguous from '@salesforce/label/c.Synthetic_Rma_Instructions_Status_Ambiguous';
import statusFailed from '@salesforce/label/c.Synthetic_Rma_Instructions_Status_Failed';
import statusBlocked from '@salesforce/label/c.Synthetic_Rma_Instructions_Status_Blocked';
import messageReady from '@salesforce/label/c.Synthetic_Rma_Instructions_Message_Ready';
import messageRequested from '@salesforce/label/c.Synthetic_Rma_Instructions_Message_Requested';
import messageIssued from '@salesforce/label/c.Synthetic_Rma_Instructions_Message_Issued';
import messageAmbiguous from '@salesforce/label/c.Synthetic_Rma_Instructions_Message_Ambiguous';
import messageFailed from '@salesforce/label/c.Synthetic_Rma_Instructions_Message_Failed';
import messageBlocked from '@salesforce/label/c.Synthetic_Rma_Instructions_Message_Blocked';
import requestReferenceLabel from '@salesforce/label/c.Synthetic_Rma_Instructions_Request_Reference_Label';
import requestReferenceValue from '@salesforce/label/c.Synthetic_Rma_Instructions_Request_Reference_Value';
import rmaNumberLabel from '@salesforce/label/c.Synthetic_Rma_Instructions_Rma_Number_Label';
import rmaNumberValue from '@salesforce/label/c.Synthetic_Rma_Instructions_Rma_Number_Value';
import submitButton from '@salesforce/label/c.Synthetic_Rma_Instructions_Submit_Button';
import submittingButton from '@salesforce/label/c.Synthetic_Rma_Instructions_Submitting_Button';
import responseButton from '@salesforce/label/c.Synthetic_Rma_Instructions_Response_Button';
import reconcileButton from '@salesforce/label/c.Synthetic_Rma_Instructions_Reconcile_Button';
import resetButton from '@salesforce/label/c.Synthetic_Rma_Instructions_Reset_Button';
import creditHeading from '@salesforce/label/c.Synthetic_Rma_Instructions_Credit_Heading';
import creditNote from '@salesforce/label/c.Synthetic_Rma_Instructions_Credit_Note';
import footer from '@salesforce/label/c.Synthetic_Rma_Instructions_Footer';

const DEMO_LINES = Object.freeze([
    Object.freeze({
        key: 'ship-line',
        item: shippingItem,
        quantity: 1,
        route: 'ship',
        methodTitle: shippingMethodTitle,
        methodDetails: shippingMethodDetails,
        isDropOff: false
    }),
    Object.freeze({
        key: 'hazmat-line',
        item: hazmatItem,
        quantity: 1,
        route: 'dropoff',
        methodTitle: dropOffMethodTitle,
        methodDetails: dropOffMethodDetails,
        branchNoticeText,
        isDropOff: true
    })
]);

const SCENARIO_OPTIONS = [
    { value: 'success', label: scenarioSuccess },
    { value: 'ambiguous', label: scenarioAmbiguous },
    { value: 'failure', label: scenarioFailure },
    { value: 'approvalPending', label: scenarioApprovalPending }
];

const LABELS = {
    kicker, title, intro, demoBadge, demoNoticeHeading, demoNotice, scenarioLabel,
    sameDayNote, approvalLabel, approvalNote, linesLabel, linesHeading, lineLabel,
    quantityLabel, methodLabel, homeBranchLabel, expectedArrivalLabel, requestStatusHeading,
    requestReferenceLabel, requestReferenceValue, rmaNumberLabel, submitButton,
    responseButton, reconcileButton, resetButton, creditHeading, creditNote, footer
};

export default class SyntheticRmaInstructions extends LightningElement {
    selectedScenario = 'success';
    requestState = 'notSubmitted';
    requestSequence = 1;
    expectedArrivalDate = '';
    rmaNumber = '';
    submitAttempts = 0;

    get labels() {
        return LABELS;
    }

    get scenarioOptions() {
        return SCENARIO_OPTIONS;
    }

    get requestReferenceDisplay() {
        return requestReferenceValue.replace('{0}', String(this.requestSequence).padStart(2, '0'));
    }

    get isRequestLocked() {
        return this.requestState === 'requested' || this.requestState === 'ambiguous';
    }

    get returnLines() {
        return DEMO_LINES.map((line) => ({
            ...line,
            arrivalInputId: `${line.key}-arrival`,
            branchNoticeText: line.isDropOff ? branchNoticeText : ''
        }));
    }

    get approvalDisplay() {
        return this.selectedScenario === 'approvalPending' ? approvalPending : approvalApproved;
    }

    get homeBranchDisplay() {
        return this.expectedArrivalDate || expectedArrivalNotSet
            ? `${homeBranchValue} · ${this.expectedArrivalDate || expectedArrivalNotSet}`
            : homeBranchValue;
    }

    get statusDisplay() {
        if (this.selectedScenario === 'approvalPending' && this.requestState === 'notSubmitted') {
            return statusBlocked;
        }
        const statusLabels = {
            notSubmitted: statusReady,
            requested: statusRequested,
            issued: statusIssued,
            ambiguous: statusAmbiguous,
            failed: statusFailed
        };
        return statusLabels[this.requestState] || statusReady;
    }

    get statusMessage() {
        if (this.selectedScenario === 'approvalPending' && this.requestState === 'notSubmitted') {
            return messageBlocked;
        }
        const messageLabels = {
            notSubmitted: messageReady,
            requested: messageRequested,
            issued: messageIssued,
            ambiguous: messageAmbiguous,
            failed: messageFailed
        };
        return messageLabels[this.requestState] || messageReady;
    }

    get statusClass() {
        if (this.requestState === 'issued') {
            return 'status status-success';
        }
        if (this.requestState === 'failed' || this.requestState === 'ambiguous') {
            return 'status status-attention';
        }
        return 'status';
    }

    get submitDisabled() {
        return this.selectedScenario === 'approvalPending'
            || this.requestState !== 'notSubmitted';
    }

    get submitButtonDisplay() {
        return this.requestState === 'requested' ? submittingButton : submitButton;
    }

    get showResponseAction() {
        return this.requestState === 'requested';
    }

    get showReconcileAction() {
        return this.requestState === 'ambiguous';
    }

    get hasRmaNumber() {
        return this.rmaNumber.length > 0;
    }

    get rmaNumberDisplay() {
        return this.rmaNumber || rmaNumberValue;
    }

    handleScenarioChange(event) {
        if (this.isRequestLocked) {
            return;
        }
        const nextScenario = event.currentTarget.value;
        if (!SCENARIO_OPTIONS.some((option) => option.value === nextScenario)) {
            return;
        }
        const startsNewRequest = this.requestState !== 'notSubmitted';
        this.selectedScenario = nextScenario;
        this.resetWorkflow(startsNewRequest);
    }

    handleExpectedArrivalChange(event) {
        this.expectedArrivalDate = event.currentTarget.value;
    }

    handleSubmitDemo() {
        if (this.submitDisabled) {
            return;
        }
        this.submitAttempts += 1;
        this.requestState = 'requested';
        this.rmaNumber = '';
    }

    handleResolveResponse() {
        if (this.requestState !== 'requested') {
            return;
        }
        if (this.selectedScenario === 'ambiguous') {
            this.requestState = 'ambiguous';
        } else if (this.selectedScenario === 'failure') {
            this.requestState = 'failed';
        } else {
            this.requestState = 'issued';
            this.rmaNumber = rmaNumberValue;
        }
    }

    handleReconcile() {
        if (this.requestState !== 'ambiguous') {
            return;
        }
        this.requestState = 'issued';
        this.rmaNumber = rmaNumberValue;
    }

    handleReset() {
        if (this.isRequestLocked) {
            return;
        }
        this.resetWorkflow(this.requestState !== 'notSubmitted');
    }

    resetWorkflow(startNewRequest = false) {
        if (startNewRequest) {
            this.requestSequence += 1;
        }
        this.requestState = 'notSubmitted';
        this.rmaNumber = '';
        this.submitAttempts = 0;
    }
}
