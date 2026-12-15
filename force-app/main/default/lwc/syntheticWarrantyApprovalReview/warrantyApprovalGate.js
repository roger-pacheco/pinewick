const PENDING = 'pending';
const APPROVED = 'approved';
const REJECTED = 'rejected';

export function canPrepareManufacturerSubmission(status) {
    return status === APPROVED;
}

export function transitionApproval(status, action, reason) {
    if (status !== PENDING || !reason || !reason.trim()) {
        return status;
    }
    if (action === 'approve') {
        return APPROVED;
    }
    if (action === 'reject') {
        return REJECTED;
    }
    return status;
}
