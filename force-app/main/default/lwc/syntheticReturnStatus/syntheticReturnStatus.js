import { LightningElement, api } from 'lwc';
import title from '@salesforce/label/c.Synthetic_Return_Status_Title';
import prototypeBadge from '@salesforce/label/c.Synthetic_Return_Status_Badge';
import notice from '@salesforce/label/c.Synthetic_Return_Status_Notice';
import pendingScenarioButton from '@salesforce/label/c.Synthetic_Return_Status_Scenario_Pending';
import creditedScenarioButton from '@salesforce/label/c.Synthetic_Return_Status_Scenario_Credited';
import currentLabel from '@salesforce/label/c.Synthetic_Return_Status_Current_Label';
import pendingNote from '@salesforce/label/c.Synthetic_Return_Status_Pending_Note';
import creditedNote from '@salesforce/label/c.Synthetic_Return_Status_Credited_Note';
import requested from '@salesforce/label/c.Synthetic_Return_Status_Requested';
import rmaIssued from '@salesforce/label/c.Synthetic_Return_Status_Rma_Issued';
import inTransit from '@salesforce/label/c.Synthetic_Return_Status_In_Transit';
import received from '@salesforce/label/c.Synthetic_Return_Status_Received';
import credited from '@salesforce/label/c.Synthetic_Return_Status_Credited';
import refreshLabel from '@salesforce/label/c.Synthetic_Return_Status_Refresh_Label';
import refreshValue from '@salesforce/label/c.Synthetic_Return_Status_Refresh_Value';
import linesHeading from '@salesforce/label/c.Synthetic_Return_Status_Lines_Heading';
import itemLabel from '@salesforce/label/c.Synthetic_Return_Status_Item_Label';
import itemValue from '@salesforce/label/c.Synthetic_Return_Status_Item_Value';
import receiptLabel from '@salesforce/label/c.Synthetic_Return_Status_Receipt_Label';
import receiptPending from '@salesforce/label/c.Synthetic_Return_Status_Receipt_Pending';
import receiptConfirmed from '@salesforce/label/c.Synthetic_Return_Status_Receipt_Confirmed';
import creditLabel from '@salesforce/label/c.Synthetic_Return_Status_Credit_Label';
import creditPending from '@salesforce/label/c.Synthetic_Return_Status_Credit_Pending';
import creditMemoNumberLabel from '@salesforce/label/c.Synthetic_Return_Status_Credit_Memo_Number_Label';
import creditMemoNumber from '@salesforce/label/c.Synthetic_Return_Status_Credit_Memo_Number';
import creditAmountLabel from '@salesforce/label/c.Synthetic_Return_Status_Credit_Amount_Label';
import creditAmount from '@salesforce/label/c.Synthetic_Return_Status_Credit_Amount';
import footer from '@salesforce/label/c.Synthetic_Return_Status_Footer';

const STATUS_STEPS = Object.freeze([
    Object.freeze({ key: 'requested', label: requested, index: 0 }),
    Object.freeze({ key: 'rmaIssued', label: rmaIssued, index: 1 }),
    Object.freeze({ key: 'inTransit', label: inTransit, index: 2 }),
    Object.freeze({ key: 'received', label: received, index: 3 }),
    Object.freeze({ key: 'credited', label: credited, index: 4 })
]);

const LABELS = Object.freeze({
    title, prototypeBadge, notice, pendingScenarioButton, creditedScenarioButton,
    currentLabel, linesHeading, itemLabel, itemValue, receiptLabel, creditLabel,
    creditPending, creditMemoNumberLabel, creditMemoNumber, creditAmountLabel,
    creditAmount, refreshLabel, refreshValue, footer
});

export default class SyntheticReturnStatus extends LightningElement {
    @api scenario = 'pending';

    get labels() {
        return LABELS;
    }

    get isPendingScenario() {
        return this.scenario === 'pending';
    }

    get isCreditedScenario() {
        return this.scenario === 'credited';
    }

    get currentIndex() {
        return this.isCreditedScenario ? 4 : 1;
    }

    get timelineSteps() {
        return STATUS_STEPS.map((step) => ({
            ...step,
            cssClass: step.index <= this.currentIndex ? 'timeline-step complete' : 'timeline-step',
            ariaCurrent: step.index === this.currentIndex ? 'step' : null
        }));
    }

    get currentStatusLabel() {
        return STATUS_STEPS[this.currentIndex].label;
    }

    get currentStatusNote() {
        return this.isCreditedScenario ? creditedNote : pendingNote;
    }

    get receiptStatus() {
        return this.isCreditedScenario ? receiptConfirmed : receiptPending;
    }

    get hasConfirmedCredit() {
        return this.isCreditedScenario;
    }

    handleScenarioChange(event) {
        const scenario = event.currentTarget.dataset.scenario;
        if (scenario === 'pending' || scenario === 'credited') {
            this.scenario = scenario;
        }
    }
}
