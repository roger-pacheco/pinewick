import { LightningElement } from 'lwc';
import header from '@salesforce/label/c.Synthetic_Return_Selector_Header';
import title from '@salesforce/label/c.Synthetic_Return_Selector_Title';
import badge from '@salesforce/label/c.Synthetic_Return_Selector_Badge';
import intro from '@salesforce/label/c.Synthetic_Return_Selector_Intro';
import orderLabel from '@salesforce/label/c.Synthetic_Return_Selector_Order_Label';
import orderNumber from '@salesforce/label/c.Synthetic_Return_Selector_Order_Number';
import orderNumberValue from '@salesforce/label/c.Synthetic_Return_Selector_Order_Number_Value';
import orderDate from '@salesforce/label/c.Synthetic_Return_Selector_Order_Date';
import lineTemplate from '@salesforce/label/c.Synthetic_Return_Selector_Line_Template';
import partNumberLabel from '@salesforce/label/c.Synthetic_Return_Selector_Part_Number';
import productLabel from '@salesforce/label/c.Synthetic_Return_Selector_Product';
import categoryLabel from '@salesforce/label/c.Synthetic_Return_Selector_Category';
import shipDateLabel from '@salesforce/label/c.Synthetic_Return_Selector_Ship_Date';
import shippedLabel from '@salesforce/label/c.Synthetic_Return_Selector_Shipped';
import availableLabel from '@salesforce/label/c.Synthetic_Return_Selector_Available';
import requestedLabel from '@salesforce/label/c.Synthetic_Return_Selector_Requested';
import windowLabel from '@salesforce/label/c.Synthetic_Return_Selector_Window';
import eligibilityLabel from '@salesforce/label/c.Synthetic_Return_Selector_Eligibility';
import eligibleLabel from '@salesforce/label/c.Synthetic_Return_Selector_Eligible';
import ineligibleLabel from '@salesforce/label/c.Synthetic_Return_Selector_Ineligible';
import reasonEligible from '@salesforce/label/c.Synthetic_Return_Selector_Reason_Eligible';
import reasonHazmat from '@salesforce/label/c.Synthetic_Return_Selector_Reason_Hazmat';
import reasonExcluded from '@salesforce/label/c.Synthetic_Return_Selector_Reason_Excluded';
import reasonExpired from '@salesforce/label/c.Synthetic_Return_Selector_Reason_Expired';
import reasonNoQuantity from '@salesforce/label/c.Synthetic_Return_Selector_Reason_No_Quantity';
import standardWindowLabel from '@salesforce/label/c.Synthetic_Return_Selector_Standard_Window';
import blanketWindowLabel from '@salesforce/label/c.Synthetic_Return_Selector_Blanket_Window';
import policyNote from '@salesforce/label/c.Synthetic_Return_Selector_Policy_Note';
import exclusionNote from '@salesforce/label/c.Synthetic_Return_Selector_Exclusion_Note';
import hazmatNote from '@salesforce/label/c.Synthetic_Return_Selector_Hazmat_Note';
import warrantyNote from '@salesforce/label/c.Synthetic_Return_Selector_Warranty_Note';
import selectionAria from '@salesforce/label/c.Synthetic_Return_Selector_Selection_Aria';
import lineSelectionAria from '@salesforce/label/c.Synthetic_Return_Selector_Line_Selection_Aria';
import quantityAria from '@salesforce/label/c.Synthetic_Return_Selector_Quantity_Aria';
import reviewButton from '@salesforce/label/c.Synthetic_Return_Selector_Review_Button';
import resetButton from '@salesforce/label/c.Synthetic_Return_Selector_Reset_Button';
import selectionSummary from '@salesforce/label/c.Synthetic_Return_Selector_Selection_Summary';
import reviewHeading from '@salesforce/label/c.Synthetic_Return_Selector_Review_Heading';
import reviewBody from '@salesforce/label/c.Synthetic_Return_Selector_Review_Body';
import submitLocal from '@salesforce/label/c.Synthetic_Return_Selector_Submit_Local';
import submittedHeading from '@salesforce/label/c.Synthetic_Return_Selector_Submitted_Heading';
import submittedBody from '@salesforce/label/c.Synthetic_Return_Selector_Submitted_Body';
import localReferenceLabel from '@salesforce/label/c.Synthetic_Return_Selector_Local_Reference_Label';
import localReferenceValue from '@salesforce/label/c.Synthetic_Return_Selector_Local_Reference_Value';
import noSelection from '@salesforce/label/c.Synthetic_Return_Selector_No_Selection';
import sampleSku from '@salesforce/label/c.Synthetic_Return_Selector_Sample_Sku';
import sampleSkuPattern from '@salesforce/label/c.Synthetic_Return_Selector_Sample_Sku_Pattern';
import sampleProduct from '@salesforce/label/c.Synthetic_Return_Selector_Sample_Product';
import categoryStandard from '@salesforce/label/c.Synthetic_Return_Selector_Category_Standard';
import categoryCutLength from '@salesforce/label/c.Synthetic_Return_Selector_Category_Cut_Length';
import categoryHose from '@salesforce/label/c.Synthetic_Return_Selector_Category_Hose';
import categoryCable from '@salesforce/label/c.Synthetic_Return_Selector_Category_Cable';
import categoryChain from '@salesforce/label/c.Synthetic_Return_Selector_Category_Chain';
import categorySpecialOrder from '@salesforce/label/c.Synthetic_Return_Selector_Category_Special_Order';
import categoryOpenedSafetyGear from '@salesforce/label/c.Synthetic_Return_Selector_Category_Opened_Safety_Gear';
import categoryUsedPowerTools from '@salesforce/label/c.Synthetic_Return_Selector_Category_Used_Power_Tools';
import categoryHazmat from '@salesforce/label/c.Synthetic_Return_Selector_Category_Hazmat';
import specialOrderProduct from '@salesforce/label/c.Synthetic_Return_Selector_Special_Order_Product';
import specialOrderSku from '@salesforce/label/c.Synthetic_Return_Selector_Special_Order_Sku';
import scenarioAccountLabel from '@salesforce/label/c.Synthetic_Return_Selector_Scenario_Account_Label';
import scenarioAccountValue from '@salesforce/label/c.Synthetic_Return_Selector_Scenario_Account_Value';
import scenarioTermsLabel from '@salesforce/label/c.Synthetic_Return_Selector_Scenario_Terms_Label';
import scenarioTermsValue from '@salesforce/label/c.Synthetic_Return_Selector_Scenario_Terms_Value';
import scenarioFeeLabel from '@salesforce/label/c.Synthetic_Return_Selector_Scenario_Fee_Label';
import scenarioFeeValue from '@salesforce/label/c.Synthetic_Return_Selector_Scenario_Fee_Value';
import fittingsProduct from '@salesforce/label/c.Synthetic_Return_Selector_Fittings_Product';
import chemicalProduct from '@salesforce/label/c.Synthetic_Return_Selector_Chemical_Product';
import cutHoseProduct from '@salesforce/label/c.Synthetic_Return_Selector_Cut_Hose_Product';
import powerToolProduct from '@salesforce/label/c.Synthetic_Return_Selector_Power_Tool_Product';
import fittingsSku from '@salesforce/label/c.Synthetic_Return_Selector_Fittings_Sku';
import chemicalSku from '@salesforce/label/c.Synthetic_Return_Selector_Chemical_Sku';
import cutHoseSku from '@salesforce/label/c.Synthetic_Return_Selector_Cut_Hose_Sku';
import powerToolSku from '@salesforce/label/c.Synthetic_Return_Selector_Power_Tool_Sku';
import footer from '@salesforce/label/c.Synthetic_Return_Selector_Footer';
import orderDateExamples from '@salesforce/label/c.Synthetic_Return_Selector_Order_Date_Examples';
import feePreviewHeading from '@salesforce/label/c.Synthetic_Return_Selector_Fee_Preview_Heading';
import feeLineFormat from '@salesforce/label/c.Synthetic_Return_Selector_Fee_Line_Format';
import feeTotalLabel from '@salesforce/label/c.Synthetic_Return_Selector_Fee_Total_Label';
import feeFallbackNote from '@salesforce/label/c.Synthetic_Return_Selector_Fee_Fallback_Note';
import feeBlankComparison from '@salesforce/label/c.Synthetic_Return_Selector_Fee_Blank_Comparison';
import feeNotAvailable from '@salesforce/label/c.Synthetic_Return_Selector_Fee_Not_Available';

const LABELS = {
    header,
    title,
    badge,
    intro,
    orderLabel,
    orderNumber,
    orderNumberValue,
    orderDate,
    orderDateExamples,
    lineTemplate,
    partNumberLabel,
    productLabel,
    categoryLabel,
    shipDateLabel,
    shippedLabel,
    availableLabel,
    requestedLabel,
    windowLabel,
    eligibilityLabel,
    eligibleLabel,
    ineligibleLabel,
    policyNote,
    exclusionNote,
    hazmatNote,
    selectionAria,
    reviewButton,
    resetButton,
    reviewHeading,
    reviewBody,
    submitLocal,
    submittedHeading,
    submittedBody,
    localReferenceLabel,
    localReferenceValue,
    noSelection,
    scenarioAccountLabel,
    scenarioAccountValue,
    scenarioTermsLabel,
    scenarioTermsValue,
    scenarioFeeLabel,
    scenarioFeeValue,
    feePreviewHeading,
    feeLineFormat,
    feeTotalLabel,
    feeFallbackNote,
    feeBlankComparison,
    feeNotAvailable,
    footer
};

const SKU_LABELS = {
    fittings: fittingsSku,
    chemical: chemicalSku,
    cutHose: cutHoseSku,
    powerTool: powerToolSku,
    specialOrder: specialOrderSku
};

const PRODUCT_LABELS = {
    fittings: fittingsProduct,
    chemical: chemicalProduct,
    cutHose: cutHoseProduct,
    powerTool: powerToolProduct,
    specialOrder: specialOrderProduct
};

const CATEGORY_LABELS = {
    standard: categoryStandard,
    cutLength: categoryCutLength,
    hose: categoryHose,
    cable: categoryCable,
    chain: categoryChain,
    specialOrder: categorySpecialOrder,
    openedSafetyGear: categoryOpenedSafetyGear,
    usedPowerTools: categoryUsedPowerTools,
    hazmat: categoryHazmat
};

// Exercise-only policy and fixture inputs. These are not Pinewick production policy or field mappings.
const SCENARIO_POLICY = Object.freeze({
    standardWindowDays: 30,
    blanketWindowDays: 90,
    excludedCategoryKeys: Object.freeze([
        'cutLength',
        'hose',
        'cable',
        'chain',
        'specialOrder',
        'openedSafetyGear',
        'usedPowerTools'
    ])
});

const SCENARIO_FEE = Object.freeze({ standardRate: 0.15 });

const FIXTURE_LINES = [
    { categoryKey: 'standard', daysAgo: 12, shippedQty: 8, availableQty: 8, blanket: false, skuKind: 'repeat', productKey: 'fittings', unitPrice: 137.5, accountRestockRate: 0, initialRequestedQty: 8, selected: true },
    { categoryKey: 'standard', daysAgo: 12, shippedQty: 10, availableQty: 10, blanket: false, skuKind: 'repeat', productKey: 'fittings', unitPrice: 137.5, accountRestockRate: 0, selected: false },
    { categoryKey: 'standard', daysAgo: 70, shippedQty: 8, availableQty: 5, blanket: true, skuKind: 'repeat', productKey: 'fittings', unitPrice: 137.5, accountRestockRate: 0, selected: false },
    { categoryKey: 'hazmat', daysAgo: 12, shippedQty: 4, availableQty: 4, blanket: false, skuKind: 'unique', productKey: 'chemical' },
    { categoryKey: 'standard', daysAgo: 40, shippedQty: 1, availableQty: 1, blanket: false, skuKind: 'unique', productKey: 'powerTool' },
    { categoryKey: 'cutLength', daysAgo: 12, shippedQty: 30, availableQty: 30, blanket: false, skuKind: 'unique', productKey: 'cutHose' },
    { categoryKey: 'hose', daysAgo: 8, shippedQty: 2, availableQty: 2, blanket: false, skuKind: 'unique' },
    { categoryKey: 'cable', daysAgo: 8, shippedQty: 4, availableQty: 4, blanket: false, skuKind: 'unique' },
    { categoryKey: 'chain', daysAgo: 8, shippedQty: 2, availableQty: 2, blanket: false, skuKind: 'unique' },
    { categoryKey: 'specialOrder', daysAgo: 8, shippedQty: 1, availableQty: 1, blanket: false, skuKind: 'unique', productKey: 'specialOrder' },
    { categoryKey: 'openedSafetyGear', daysAgo: 8, shippedQty: 2, availableQty: 2, blanket: false, skuKind: 'unique' },
    { categoryKey: 'usedPowerTools', daysAgo: 8, shippedQty: 1, availableQty: 1, blanket: false, skuKind: 'unique' },
    { categoryKey: 'standard', daysAgo: 45, shippedQty: 5, availableQty: 2, blanket: false, skuKind: 'unique' },
    { categoryKey: 'standard', daysAgo: 10, shippedQty: 5, availableQty: 0, blanket: false, skuKind: 'unique' }
];

function formatMessage(template, ...values) {
    return values.reduce((message, value, index) => message.split(`{${index}}`).join(String(value)), template);
}

function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

function dateDaysAgo(daysAgo) {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - daysAgo);
    return date;
}

function daysBetweenLocalDates(earlier, later) {
    const earlierUtc = Date.UTC(earlier.getFullYear(), earlier.getMonth(), earlier.getDate());
    const laterUtc = Date.UTC(later.getFullYear(), later.getMonth(), later.getDate());
    return Math.floor((laterUtc - earlierUtc) / 86400000);
}

function maxReturnQuantity(line) {
    const shippedQty = Number(line.shippedQty);
    const availableQty = Number(line.availableQty);
    if (!Number.isFinite(shippedQty) || !Number.isFinite(availableQty)) {
        return 0;
    }
    return Math.max(0, Math.floor(Math.min(shippedQty, availableQty)));
}

function calculateSelectedFeeTotal(selectedLines) {
    if (selectedLines.some((line) => !line.feeDetailsAvailable)) {
        return feeNotAvailable;
    }
    const total = selectedLines.reduce((sum, line) => sum + line.feeAmount, 0);
    return formatCurrency(total);
}

export default class SyntheticReturnSelector extends LightningElement {
    lineState = FIXTURE_LINES.map((fixture, index) => ({
        ...fixture,
        id: `fixture-line-${index + 1}`,
        requestedQty: fixture.initialRequestedQty ?? 1
    }));

    hasReviewed = false;

    hasSubmitted = false;

    get labels() {
        return LABELS;
    }

    get policyMessage() {
        return formatMessage(
            LABELS.policyNote,
            SCENARIO_POLICY.standardWindowDays,
            SCENARIO_POLICY.blanketWindowDays
        );
    }

    get orderDateDisplay() {
        return orderDateExamples;
    }

    get lines() {
        const today = new Date();
        const excludedCategoryKeys = new Set(SCENARIO_POLICY.excludedCategoryKeys);

        return this.lineState.map((line, index) => {
            const shipDate = dateDaysAgo(line.daysAgo);
            const daysSinceShip = daysBetweenLocalDates(shipDate, today);
            const category = CATEGORY_LABELS[line.categoryKey];
            const windowDays = line.blanket
                ? SCENARIO_POLICY.blanketWindowDays
                : SCENARIO_POLICY.standardWindowDays;
            const windowName = line.blanket ? blanketWindowLabel : standardWindowLabel;
            const categoryExcluded = excludedCategoryKeys.has(line.categoryKey);
            const maxReturnQty = maxReturnQuantity(line);
            const hasAvailableQuantity = maxReturnQty > 0;
            const eligible = !categoryExcluded && hasAvailableQuantity && daysSinceShip <= windowDays;
            const requestedQty = hasAvailableQuantity
                ? Math.max(1, Math.min(Math.floor(Number(line.requestedQty) || 1), maxReturnQty))
                : 0;
            const feeDetailsAvailable = Number.isFinite(line.unitPrice);
            const extendedAmount = feeDetailsAvailable ? line.unitPrice * requestedQty : null;
            const feeRate = line.accountRestockRate === null || typeof line.accountRestockRate === 'undefined'
                ? SCENARIO_FEE.standardRate
                : line.accountRestockRate;
            const feeAmount = feeDetailsAvailable
                ? Math.round(extendedAmount * feeRate * 100) / 100
                : null;
            const feeRateDisplay = new Intl.NumberFormat('en-US', {
                style: 'percent',
                maximumFractionDigits: 0
            }).format(feeRate);
            let reason;

            if (categoryExcluded) {
                reason = formatMessage(reasonExcluded, category, warrantyNote);
            } else if (!hasAvailableQuantity) {
                reason = reasonNoQuantity;
            } else if (daysSinceShip > windowDays) {
                reason = formatMessage(reasonExpired, daysSinceShip, windowDays, windowName);
            } else if (line.categoryKey === 'hazmat') {
                reason = reasonHazmat;
            } else {
                reason = formatMessage(reasonEligible, windowDays, windowName);
            }

            const lineNumber = formatMessage(lineTemplate, index + 1);
            const sku = SKU_LABELS[line.productKey] || (line.skuKind === 'repeat'
                ? sampleSku
                : formatMessage(sampleSkuPattern, index + 1));
            const product = PRODUCT_LABELS[line.productKey] || sampleProduct;
            const statusLabel = eligible ? eligibleLabel : ineligibleLabel;
            const inputDisabled = !eligible;
            const feeSummaryText = feeDetailsAvailable
                ? formatMessage(
                    LABELS.feeLineFormat,
                    lineNumber,
                    formatCurrency(extendedAmount),
                    feeRateDisplay,
                    formatCurrency(feeAmount)
                )
                : LABELS.feeNotAvailable;

            return {
                ...line,
                category,
                shipDateDisplay: new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(shipDate),
                lineNumber,
                sku,
                product,
                windowName,
                windowDays,
                daysSinceShip,
                eligible,
                statusLabel,
                reason,
                disabled: inputDisabled,
                rowClass: eligible ? 'line-card' : 'line-card line-card-ineligible',
                statusClass: eligible ? 'status status-eligible' : 'status status-ineligible',
                checkboxId: `${line.id}-checkbox`,
                quantityId: `${line.id}-quantity`,
                selectionAriaLabel: formatMessage(lineSelectionAria, lineNumber, sku),
                quantityAriaLabel: formatMessage(quantityAria, lineNumber),
                maxReturnQty,
                requestedQty,
                feeDetailsAvailable,
                extendedAmount,
                feeAmount,
                feeSummaryText
            };
        });
    }

    get selectedLines() {
        return this.lines.filter((line) => line.selected && line.eligible);
    }

    get selectedFeeTotalDisplay() {
        return calculateSelectedFeeTotal(this.selectedLines);
    }

    get blankFeeComparisonText() {
        const selectedLines = this.selectedLines;
        if (selectedLines.some((selectedLine) => !selectedLine.feeDetailsAvailable)) {
            return feeNotAvailable;
        }
        const line = selectedLines[0];
        if (!line) {
            return feeNotAvailable;
        }
        const standardFee = line.extendedAmount * SCENARIO_FEE.standardRate;
        return formatMessage(
            LABELS.feeBlankComparison,
            formatCurrency(line.extendedAmount),
            formatCurrency(standardFee)
        );
    }

    get selectedQuantity() {
        return this.selectedLines.reduce((total, line) => total + line.requestedQty, 0);
    }

    get selectionSummaryText() {
        return this.selectedLines.length
            ? formatMessage(selectionSummary, this.selectedLines.length, this.selectedQuantity)
            : noSelection;
    }

    get canReview() {
        return this.selectedLines.length > 0;
    }

    get reviewDisabled() {
        return !this.canReview;
    }

    handleSelectionChange(event) {
        const lineId = event.currentTarget.dataset.lineId;
        const checked = event.currentTarget.checked;
        this.lineState = this.lineState.map((line) => (
            line.id === lineId ? { ...line, selected: checked } : line
        ));
        this.hasReviewed = false;
        this.hasSubmitted = false;
    }

    handleQuantityChange(event) {
        const lineId = event.currentTarget.dataset.lineId;
        const inputValue = Number(event.currentTarget.value);
        this.lineState = this.lineState.map((line) => {
            if (line.id !== lineId) {
                return line;
            }
            const maxReturnQty = maxReturnQuantity(line);
            const safeValue = Number.isFinite(inputValue) ? inputValue : 1;
            const requestedQty = maxReturnQty > 0
                ? Math.max(1, Math.min(Math.floor(safeValue), maxReturnQty))
                : 0;
            return { ...line, requestedQty };
        });
        this.hasReviewed = false;
        this.hasSubmitted = false;
    }

    handleReview() {
        if (this.canReview) {
            this.hasReviewed = true;
            this.hasSubmitted = false;
        }
    }

    handleLocalSubmit() {
        if (this.hasReviewed && this.canReview) {
            this.hasSubmitted = true;
        }
    }

    handleReset() {
        this.lineState = FIXTURE_LINES.map((fixture, index) => ({
            ...fixture,
            id: `fixture-line-${index + 1}`,
            requestedQty: fixture.initialRequestedQty ?? 1
        }));
        this.hasReviewed = false;
        this.hasSubmitted = false;
    }
}
