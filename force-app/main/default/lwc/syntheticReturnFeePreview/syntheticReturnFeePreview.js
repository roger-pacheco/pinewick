import { LightningElement } from 'lwc';
import kicker from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Kicker';
import title from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Title';
import intro from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Intro';
import badge from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Badge';
import policyHeading from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Policy_Heading';
import policyNote from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Policy_Note';
import scenarioLabel from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Scenario_Label';
import scenarioHeading from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Scenario_Heading';
import selectionNote from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Selection_Note';
import lineListLabel from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Line_List_Label';
import lineLabel from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Line_Label';
import quantityLabel from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Quantity_Label';
import extendedLabel from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Extended_Label';
import demoRateLabel from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Demo_Rate_Label';
import feeLabel from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Fee_Label';
import totalLabel from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Total_Label';
import totalCaption from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Total_Caption';
import accessHeading from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Access_Heading';
import accessNote from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Access_Note';
import footer from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Footer';
import mixedScenario from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Scenario_Mixed';
import standardScenario from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Scenario_Standard';
import zeroScenario from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Scenario_Zero';
import fiveScenario from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Scenario_Five';
import blankScenario from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Scenario_Blank';
import wrongScenario from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Scenario_Wrong';
import damagedScenario from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Scenario_Damaged';
import defectiveScenario from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Scenario_Defective';
import lineStandard from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Line_Standard';
import lineZero from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Line_Zero';
import lineFive from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Line_Five';
import lineBlank from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Line_Blank';
import lineWrong from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Line_Wrong';
import lineDamaged from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Line_Damaged';
import lineDefective from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Line_Defective';
import feeApplies from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Treatment_Applies';
import zeroRateTreatment from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Treatment_Zero';
import fallbackTreatment from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Treatment_Fallback';
import waivedTreatment from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Treatment_Waived';
import warrantyTreatment from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Treatment_Warranty';
import standardReason from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Reason_Standard';
import zeroReason from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Reason_Zero';
import fiveReason from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Reason_Five';
import blankReason from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Reason_Blank';
import wrongReason from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Reason_Wrong';
import damagedReason from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Reason_Damaged';
import defectiveReason from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Reason_Defective';
import noFeeTotal from '@salesforce/label/c.Synthetic_Return_Fee_Preview_No_Fee_Total';
import rateUnavailable from '@salesforce/label/c.Synthetic_Return_Fee_Preview_Rate_Unavailable';

// Exercise-only assumptions from stakeholder-reported examples; not approved fee policy or a production mapping.
const DEMO_STANDARD_RATE = 0.15;
const DEMO_SCENARIOS = Object.freeze({
    mixed: [
        { key: 'standard', name: lineStandard, quantity: 1, extendedPrice: 250, accountRate: 0.15, treatment: 'fee', reasonText: standardReason },
        { key: 'zero', name: lineZero, quantity: 2, extendedPrice: 1100, accountRate: '0', treatment: 'fee', reasonText: zeroReason },
        { key: 'blank', name: lineBlank, quantity: 1, extendedPrice: 120, accountRate: null, treatment: 'fee', reasonText: blankReason },
        { key: 'wrong', name: lineWrong, quantity: 1, extendedPrice: 150, treatment: 'companyError', reasonText: wrongReason }
    ],
    standard: [
        { key: 'standard', name: lineStandard, quantity: 2, extendedPrice: 500, accountRate: 0.15, treatment: 'fee', reasonText: standardReason }
    ],
    zero: [
        { key: 'zero', name: lineZero, quantity: 1, extendedPrice: 120, accountRate: 0, treatment: 'fee', reasonText: zeroReason }
    ],
    five: [
        { key: 'five', name: lineFive, quantity: 1, extendedPrice: 160, accountRate: 0.05, treatment: 'fee', reasonText: fiveReason }
    ],
    blank: [
        { key: 'blank', name: lineBlank, quantity: 1, extendedPrice: 100, accountRate: '   ', treatment: 'fee', reasonText: blankReason }
    ],
    wrong: [
        { key: 'wrong', name: lineWrong, quantity: 1, extendedPrice: 45, treatment: 'companyError', reasonText: wrongReason }
    ],
    damaged: [
        { key: 'damaged', name: lineDamaged, quantity: 1, extendedPrice: 90, treatment: 'companyError', reasonText: damagedReason }
    ],
    defective: [
        { key: 'defective', name: lineDefective, quantity: 1, extendedPrice: 75, treatment: 'warranty', reasonText: defectiveReason }
    ]
});

const SCENARIO_OPTIONS = [
    { value: 'mixed', label: mixedScenario },
    { value: 'standard', label: standardScenario },
    { value: 'zero', label: zeroScenario },
    { value: 'five', label: fiveScenario },
    { value: 'blank', label: blankScenario },
    { value: 'wrong', label: wrongScenario },
    { value: 'damaged', label: damagedScenario },
    { value: 'defective', label: defectiveScenario }
];

function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

function formatRate(value) {
    return new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 0 }).format(value);
}

function formatRateDisplay(result) {
    if (result.treatment === 'waived') {
        return waivedTreatment;
    }
    if (result.rate === null) {
        return rateUnavailable;
    }
    return result.treatment === 'fallback'
        ? `${formatRate(result.rate)} · ${fallbackTreatment}`
        : formatRate(result.rate);
}

function calculateDemoFee(line) {
    if (line.treatment === 'warranty') {
        return { rate: null, amount: null, treatment: 'warranty' };
    }
    if (line.treatment === 'companyError') {
        return { rate: 0, amount: 0, treatment: 'waived' };
    }

    // Capstone assumption: an explicit rate may arrive as numeric text across a serialization boundary; QA representation is unverified.
    const rawRate = typeof line.accountRate === 'string' ? line.accountRate.trim() : line.accountRate;
    const normalizedRate = typeof rawRate === 'string' && rawRate !== '' ? Number(rawRate) : rawRate;
    const hasContractRate = typeof normalizedRate === 'number' && Number.isFinite(normalizedRate);
    const rate = hasContractRate ? normalizedRate : DEMO_STANDARD_RATE;
    const amount = Math.round(line.extendedPrice * rate * 100) / 100;
    return {
        rate,
        amount,
        treatment: hasContractRate && rate === 0 ? 'zero' : hasContractRate ? 'applies' : 'fallback'
    };
}

export default class SyntheticReturnFeePreview extends LightningElement {
    selectedScenario = 'mixed';

    get labels() {
        return {
            kicker, title, intro, badge, policyHeading, policyNote, scenarioLabel,
            scenarioHeading, selectionNote, lineListLabel, lineLabel, quantityLabel,
            extendedLabel, demoRateLabel, feeLabel, totalLabel, totalCaption,
            accessHeading, accessNote, footer
        };
    }

    get scenarioOptions() {
        return SCENARIO_OPTIONS;
    }

    get selectedScenarioLabel() {
        return SCENARIO_OPTIONS.find((option) => option.value === this.selectedScenario)?.label || mixedScenario;
    }

    get feeLines() {
        const scenario = DEMO_SCENARIOS[this.selectedScenario] || DEMO_SCENARIOS.mixed;
        return scenario.map((line) => {
            const result = calculateDemoFee(line);
            const treatmentLabels = {
                applies: feeApplies,
                zero: zeroRateTreatment,
                fallback: fallbackTreatment,
                waived: waivedTreatment,
                warranty: warrantyTreatment
            };
            const amountDisplay = result.amount === null ? rateUnavailable : formatCurrency(result.amount);
            const rateDisplay = formatRateDisplay(result);
            return {
                ...line,
                key: `${this.selectedScenario}-${line.key}`,
                extendedDisplay: formatCurrency(line.extendedPrice),
                rateDisplay,
                feeDisplay: amountDisplay,
                treatmentLabel: treatmentLabels[result.treatment],
                reasonText: line.reasonText,
                statusClass: result.treatment === 'warranty' ? 'status status-warranty' : 'status',
                amount: result.amount
            };
        });
    }

    get totalFeeDisplay() {
        const amounts = this.feeLines.map((line) => line.amount).filter((amount) => amount !== null);
        if (amounts.length === 0) {
            return noFeeTotal;
        }
        const total = amounts.reduce((sum, amount) => sum + amount, 0);
        return formatCurrency(Math.round(total * 100) / 100);
    }

    handleScenarioChange(event) {
        const nextScenario = event.currentTarget.value;
        if (Object.prototype.hasOwnProperty.call(DEMO_SCENARIOS, nextScenario)) {
            this.selectedScenario = nextScenario;
        }
    }
}
