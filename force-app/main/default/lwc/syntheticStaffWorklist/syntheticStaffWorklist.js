import { LightningElement } from 'lwc';
import title from '@salesforce/label/c.Synthetic_Staff_Worklist_Title';
import badge from '@salesforce/label/c.Synthetic_Staff_Worklist_Badge';
import notice from '@salesforce/label/c.Synthetic_Staff_Worklist_Notice';
import filterType from '@salesforce/label/c.Synthetic_Staff_Worklist_Filter_Type';
import filterAll from '@salesforce/label/c.Synthetic_Staff_Worklist_Filter_All';
import filterReturn from '@salesforce/label/c.Synthetic_Staff_Worklist_Filter_Return';
import filterWarranty from '@salesforce/label/c.Synthetic_Staff_Worklist_Filter_Warranty';
import filterBranch from '@salesforce/label/c.Synthetic_Staff_Worklist_Filter_Branch';
import branchAll from '@salesforce/label/c.Synthetic_Staff_Worklist_Branch_All';
import branchNorth from '@salesforce/label/c.Synthetic_Staff_Worklist_Branch_North';
import branchWest from '@salesforce/label/c.Synthetic_Staff_Worklist_Branch_West';
import columnType from '@salesforce/label/c.Synthetic_Staff_Worklist_Column_Type';
import columnReference from '@salesforce/label/c.Synthetic_Staff_Worklist_Column_Reference';
import columnBranch from '@salesforce/label/c.Synthetic_Staff_Worklist_Column_Branch';
import columnStatus from '@salesforce/label/c.Synthetic_Staff_Worklist_Column_Status';
import columnApproval from '@salesforce/label/c.Synthetic_Staff_Worklist_Column_Approval';
import columnAge from '@salesforce/label/c.Synthetic_Staff_Worklist_Column_Age';
import typeReturn from '@salesforce/label/c.Synthetic_Staff_Worklist_Type_Return';
import typeWarranty from '@salesforce/label/c.Synthetic_Staff_Worklist_Type_Warranty';
import refReturn from '@salesforce/label/c.Synthetic_Staff_Worklist_Ref_Return';
import refDropoff from '@salesforce/label/c.Synthetic_Staff_Worklist_Ref_Dropoff';
import refWarranty from '@salesforce/label/c.Synthetic_Staff_Worklist_Ref_Warranty';
import statusRma from '@salesforce/label/c.Synthetic_Staff_Worklist_Status_Rma';
import statusWarranty from '@salesforce/label/c.Synthetic_Staff_Worklist_Status_Warranty';
import statusDropoff from '@salesforce/label/c.Synthetic_Staff_Worklist_Status_Dropoff';
import approvalReturn from '@salesforce/label/c.Synthetic_Staff_Worklist_Approval_Return';
import approvalWarranty from '@salesforce/label/c.Synthetic_Staff_Worklist_Approval_Warranty';
import approvalNone from '@salesforce/label/c.Synthetic_Staff_Worklist_Approval_None';
import age12 from '@salesforce/label/c.Synthetic_Staff_Worklist_Age_12';
import age4 from '@salesforce/label/c.Synthetic_Staff_Worklist_Age_4';
import age2 from '@salesforce/label/c.Synthetic_Staff_Worklist_Age_2';
import agingNote from '@salesforce/label/c.Synthetic_Staff_Worklist_Aging_Note';
import footer from '@salesforce/label/c.Synthetic_Staff_Worklist_Footer';

const LABELS = Object.freeze({
    title, badge, notice, filterType, filterBranch, columnType, columnReference,
    columnBranch, columnStatus, columnApproval, columnAge, agingNote, footer
});

const FIXTURE_ROWS = Object.freeze([
    Object.freeze({
        key: 'demo-return-21',
        workType: 'return',
        type: typeReturn,
        reference: refReturn,
        branch: 'north',
        branchName: branchNorth,
        status: statusRma,
        approval: approvalReturn,
        age: age12
    }),
    Object.freeze({
        key: 'demo-claim-08',
        workType: 'warranty',
        type: typeWarranty,
        reference: refWarranty,
        branch: 'west',
        branchName: branchWest,
        status: statusWarranty,
        approval: approvalWarranty,
        age: age4
    }),
    Object.freeze({
        key: 'demo-dropoff-03',
        workType: 'return',
        type: typeReturn,
        reference: refDropoff,
        branch: 'north',
        branchName: branchNorth,
        status: statusDropoff,
        approval: approvalNone,
        age: age2
    })
]);

export default class SyntheticStaffWorklist extends LightningElement {
    workType = 'all';
    branch = 'all';

    get labels() {
        return LABELS;
    }

    get workTypeOptions() {
        return [
            { label: filterAll, value: 'all' },
            { label: filterReturn, value: 'return' },
            { label: filterWarranty, value: 'warranty' }
        ];
    }

    get branchOptions() {
        return [
            { label: branchAll, value: 'all' },
            { label: branchNorth, value: 'north' },
            { label: branchWest, value: 'west' }
        ];
    }

    get columns() {
        return [
            { label: columnType, fieldName: 'type', type: 'text' },
            { label: columnReference, fieldName: 'reference', type: 'text' },
            { label: columnBranch, fieldName: 'branchName', type: 'text' },
            { label: columnStatus, fieldName: 'status', type: 'text' },
            { label: columnApproval, fieldName: 'approval', type: 'text' },
            { label: columnAge, fieldName: 'age', type: 'text' }
        ];
    }

    get visibleRows() {
        return FIXTURE_ROWS.filter((row) =>
            (this.workType === 'all' || row.workType === this.workType)
            && (this.branch === 'all' || row.branch === this.branch)
        );
    }

    handleWorkTypeChange(event) {
        this.workType = event.detail.value;
    }

    handleBranchChange(event) {
        this.branch = event.detail.value;
    }
}
