export function getStatusColor(status: string) {
  const success = [
    'Active',
    'Approved',
    'Passed the first trial of risk control',
    'Loans have been released',
    'Passed the second review of risk control',
    'Signed',
    'Disbursed',
    'On RDL Disbursement Success',
    'Signed By Lender',
    'Signed By Platform',
    'Signed By Borrower',
    'Success',
    'RDL Success',
    'Settled',
    'Cash In'
  ]

  const waiting = [
    'On Compliance Verification',
    'Submit Loan',
    'Submitted to risk control for first review',
    'User confirms loan',
    'User confirms loan pending review',
    'On Signing',
    'On Disbursement',
    'Initiated',
    'On Activation',
    'On Virtual Account Request',
    'On Virtual Account Created',
    'On RDL Disbursement Request',
    'During Approval',
    'Request to Vendor',
    'Waiting for Callback',
    'RDL Request'
  ]

  const failed = [
    'Inactive',
    'Rejected',
    'Threshold Rejection',
    'Ban Denied',
    'Cancel Loan',
    'Invalid Loan',
    'Failed the first review of risk control',
    'Loan Failure',
    'Failed the second review of risk control',
    'Risk control first instance revoked',
    'Risk control revoked in the second instance',
    'Canceled',
    'Failed',
    'Overdue',
    'On RDL Disbursement Failed',
    'Disbursement Failed',
    'Failed (Callback)',
    'Failed (Request)',
    'RDL Failed',
    'Unsettled',
    'Cash Out'
  ]

  const done = ['Closed', 'Closed (Restructured)', 'Closed (Write-Off)']

  if (success.includes(status)) return 'success'
  if (waiting.includes(status)) return 'warning'
  if (failed.includes(status)) return 'danger'
  if (done.includes(status)) return 'info'
  return ''
}
