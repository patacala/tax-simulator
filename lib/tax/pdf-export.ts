/**
 * PDF Export Utility
 * 
 * Generates a PDF-ready text format with watermarks for the tax simulation.
 * This creates a clean, formatted document that can be saved or printed.
 * 
 * Note: For actual PDF generation, consider using libraries like jsPDF or PDFKit.
 * This implementation creates a text-based format suitable for printing to PDF.
 */

import { Form1040Simulation } from './types';
import { DISCLAIMER_TEXT, TAX_YEAR } from './constants';

/**
 * Generate a PDF-ready formatted document with watermarks
 */
export function generatePDFDocument(form: Form1040Simulation): string {
  const lines: string[] = [];
  const pageWidth = 100;
  
  // Helper function to center text
  const center = (text: string, width: number = pageWidth): string => {
    const padding = Math.max(0, Math.floor((width - text.length) / 2));
    return ' '.repeat(padding) + text;
  };

  // Helper function to format currency
  const formatMoney = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  // Page 1: Cover with Watermark
  lines.push('');
  lines.push('');
  lines.push('');
  lines.push(center('═══════════════════════════════════════════════════════════════════════════════════════════════════'));
  lines.push(center('★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★'));
  lines.push(center(''));
  lines.push(center('ESTIMATED TAX SIMULATION'));
  lines.push(center(''));
  lines.push(center('NOT AN OFFICIAL IRS DOCUMENT'));
  lines.push(center(''));
  lines.push(center('FOR EDUCATIONAL PURPOSES ONLY'));
  lines.push(center(''));
  lines.push(center('★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★  ★'));
  lines.push(center('═══════════════════════════════════════════════════════════════════════════════════════════════════'));
  lines.push('');
  lines.push('');
  lines.push(center(`U.S. Individual Income Tax Return Simulation`));
  lines.push(center(`Form 1040`));
  lines.push(center(`Tax Year ${form.tax_year}`));
  lines.push('');
  lines.push('');
  lines.push(center('─────────────────────────────────────────────────────────────────────────────────────────────────'));
  lines.push('');
  lines.push(center('TAXPAYER INFORMATION'));
  lines.push('');
  lines.push(`    Filing Status:        ${form.filing_status}`);
  lines.push(`    Taxpayer Name:        ${form.taxpayer_name}`);
  if (form.spouse_name) {
    lines.push(`    Spouse Name:          ${form.spouse_name}`);
  }
  lines.push(`    Document Generated:   ${new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })}`);
  lines.push('');
  lines.push('');
  lines.push('');
  
  // Watermark footer for page 1
  lines.push(center('─────────────────────────────────────────────────────────────────────────────────────────────────'));
  lines.push(center('⚠️  SIMULATION ONLY - NOT FOR OFFICIAL FILING  ⚠️'));
  lines.push(center('─────────────────────────────────────────────────────────────────────────────────────────────────'));
  lines.push('');
  lines.push('');
  lines.push('');

  // Page 2: Form 1040 Details
  lines.push('');
  lines.push('═══════════════════════════════════════════════════════════════════════════════════════════════════');
  lines.push(center('FORM 1040 - U.S. INDIVIDUAL INCOME TAX RETURN (SIMULATED)'));
  lines.push(center(`Tax Year ${TAX_YEAR}`));
  lines.push('═══════════════════════════════════════════════════════════════════════════════════════════════════');
  lines.push('');
  lines.push('    ⚠️  WATERMARK: ESTIMATED SIMULATION ONLY  ⚠️');
  lines.push('');
  lines.push('─────────────────────────────────────────────────────────────────────────────────────────────────');
  lines.push('SECTION 1: INCOME');
  lines.push('─────────────────────────────────────────────────────────────────────────────────────────────────');
  lines.push('');
  lines.push(`    Line 1z   Wages, salaries, tips, etc. ............................ ${formatMoney(form.line_1z_total_wages).padStart(20)}`);
  lines.push('');
  lines.push(`              [Additional income lines would appear here]`);
  lines.push('');
  lines.push(`    Line 11   Adjusted Gross Income (AGI) ........................... ${formatMoney(form.line_11_adjusted_gross_income).padStart(20)}`);
  lines.push('');
  lines.push('');
  lines.push('─────────────────────────────────────────────────────────────────────────────────────────────────');
  lines.push('SECTION 2: ADJUSTED GROSS INCOME AND DEDUCTIONS');
  lines.push('─────────────────────────────────────────────────────────────────────────────────────────────────');
  lines.push('');
  lines.push(`    Line 11   Adjusted Gross Income (from above) .................... ${formatMoney(form.line_11_adjusted_gross_income).padStart(20)}`);
  lines.push('');
  lines.push(`    Line 12   Standard deduction or itemized deductions ............. ${formatMoney(form.line_12_standard_deduction).padStart(20)}`);
  lines.push('              (Using Standard Deduction)');
  lines.push('');
  lines.push(`    Line 15   TAXABLE INCOME (Line 11 minus Line 12) ................ ${formatMoney(form.line_15_taxable_income).padStart(20)}`);
  lines.push('');
  lines.push('');
  lines.push('─────────────────────────────────────────────────────────────────────────────────────────────────');
  lines.push('SECTION 3: TAX AND CREDITS');
  lines.push('─────────────────────────────────────────────────────────────────────────────────────────────────');
  lines.push('');
  lines.push(`    Line 16   Tax (from tax tables or computation) .................. ${formatMoney(form.line_16_tax).padStart(20)}`);
  lines.push('');
  
  if (form.line_19_child_tax_credit > 0) {
    lines.push(`    Line 19   Child tax credit and credit for other dependents ..... ${formatMoney(form.line_19_child_tax_credit).padStart(20)}`);
  }
  
  if (form.line_20_other_credits > 0) {
    lines.push(`    Line 20   Other credits .......................................... ${formatMoney(form.line_20_other_credits).padStart(20)}`);
  }
  
  lines.push('');
  lines.push(`    Line 24   TOTAL TAX .............................................. ${formatMoney(form.line_24_total_tax).padStart(20)}`);
  lines.push('');
  lines.push('');
  lines.push('─────────────────────────────────────────────────────────────────────────────────────────────────');
  lines.push('SECTION 4: PAYMENTS');
  lines.push('─────────────────────────────────────────────────────────────────────────────────────────────────');
  lines.push('');
  lines.push(`    Line 25d  Federal income tax withheld from W-2 and 1099 ......... ${formatMoney(form.line_25d_federal_withholding).padStart(20)}`);
  lines.push('');
  lines.push(`              [Additional payment lines would appear here]`);
  lines.push('');
  lines.push(`    Line 33   TOTAL PAYMENTS ......................................... ${formatMoney(form.line_33_total_payments).padStart(20)}`);
  lines.push('');
  lines.push('');
  lines.push('─────────────────────────────────────────────────────────────────────────────────────────────────');
  lines.push('SECTION 5: REFUND OR AMOUNT YOU OWE');
  lines.push('─────────────────────────────────────────────────────────────────────────────────────────────────');
  lines.push('');
  
  if (form.line_34_overpaid_refund > 0) {
    lines.push(`    Line 34   AMOUNT OVERPAID (REFUND) .............................. ${formatMoney(form.line_34_overpaid_refund).padStart(20)}`);
    lines.push('');
    lines.push('');
    lines.push(center('╔═══════════════════════════════════════════════════════════════════════════════════════════╗'));
    lines.push(center(`║                                                                                           ║`));
    lines.push(center(`║              ★  ESTIMATED REFUND: ${formatMoney(form.line_34_overpaid_refund).padStart(15)}  ★                            ║`));
    lines.push(center(`║                                                                                           ║`));
    lines.push(center('╚═══════════════════════════════════════════════════════════════════════════════════════════╝'));
  } else if (form.line_37_amount_owed > 0) {
    lines.push(`    Line 37   AMOUNT YOU OWE ......................................... ${formatMoney(form.line_37_amount_owed).padStart(20)}`);
    lines.push('');
    lines.push('');
    lines.push(center('╔═══════════════════════════════════════════════════════════════════════════════════════════╗'));
    lines.push(center(`║                                                                                           ║`));
    lines.push(center(`║              ★  ESTIMATED AMOUNT OWED: ${formatMoney(form.line_37_amount_owed).padStart(15)}  ★                       ║`));
    lines.push(center(`║                                                                                           ║`));
    lines.push(center('╚═══════════════════════════════════════════════════════════════════════════════════════════╝'));
  } else {
    lines.push('              Tax exactly matches withholding - no refund or balance due');
  }
  
  lines.push('');
  lines.push('');
  lines.push('');
  
  // Watermark footer
  lines.push('═══════════════════════════════════════════════════════════════════════════════════════════════════');
  lines.push(center('⚠️  ⚠️  ⚠️  SIMULATION WATERMARK  ⚠️  ⚠️  ⚠️'));
  lines.push('═══════════════════════════════════════════════════════════════════════════════════════════════════');
  lines.push('');
  lines.push('');
  
  // Page 3: Disclaimer
  lines.push('');
  lines.push('');
  lines.push('═══════════════════════════════════════════════════════════════════════════════════════════════════');
  lines.push(center('IMPORTANT LEGAL DISCLAIMER'));
  lines.push('═══════════════════════════════════════════════════════════════════════════════════════════════════');
  lines.push('');
  lines.push(DISCLAIMER_TEXT.full.split('\n').join('\n    '));
  lines.push('');
  lines.push('');
  lines.push('─────────────────────────────────────────────────────────────────────────────────────────────────');
  lines.push(center('END OF SIMULATION DOCUMENT'));
  lines.push(center(`Generated: ${new Date().toLocaleString('en-US')}`));
  lines.push('─────────────────────────────────────────────────────────────────────────────────────────────────');
  lines.push('');
  lines.push(center('For official tax filing, please visit:'));
  lines.push(center('https://www.irs.gov'));
  lines.push('');
  lines.push('');

  return lines.join('\n');
}

/**
 * Trigger download of the PDF document
 */
export function downloadPDFDocument(form: Form1040Simulation): void {
  const content = generatePDFDocument(form);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `tax-simulation-${form.tax_year}-${form.taxpayer_name.replace(/\s+/g, '_')}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

