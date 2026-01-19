/**
 * Form 1040 Simulation Generator
 * 
 * This module generates a simulated Form 1040 output based on calculation results.
 * The output is clearly marked as a SIMULATION and is designed to be copy-paste friendly.
 */

import { SimulationInput, SimulationResult, Form1040Simulation } from './types';
import { TAX_YEAR, FILING_STATUS_LABELS, DISCLAIMER_TEXT } from './constants';
import { formatCurrency } from './calculator';

/**
 * Generate a Form 1040 simulation object from calculation results
 */
export function generateForm1040Simulation(
  input: SimulationInput,
  result: SimulationResult
): Form1040Simulation {
  const { breakdown } = result;

  // Build taxpayer name
  const taxpayer_name = `${input.taxpayer.first_name} ${input.taxpayer.last_name}`;
  
  // Build spouse name if married filing jointly
  const spouse_name = input.spouse
    ? `${input.spouse.first_name} ${input.spouse.last_name}`
    : undefined;

  // Map filing status to display label
  const filing_status = FILING_STATUS_LABELS[input.filing_status];

  return {
    tax_year: TAX_YEAR,
    filing_status,
    taxpayer_name,
    spouse_name,
    
    // Income
    line_1z_total_wages: breakdown.gross_income,
    
    // AGI
    line_11_adjusted_gross_income: breakdown.adjusted_gross_income,
    
    // Deductions and taxable income
    line_12_standard_deduction: breakdown.standard_deduction,
    line_15_taxable_income: breakdown.taxable_income,
    
    // Tax and credits
    line_16_tax: breakdown.tax_before_credits,
    line_19_child_tax_credit: breakdown.child_tax_credit,
    line_20_other_credits: breakdown.other_credits,
    line_24_total_tax: breakdown.estimated_tax,
    
    // Payments
    line_25d_federal_withholding: breakdown.total_withholding,
    line_33_total_payments: breakdown.total_withholding,
    
    // Refund or amount owed
    line_34_overpaid_refund: breakdown.refund_or_balance > 0 ? breakdown.refund_or_balance : 0,
    line_37_amount_owed: breakdown.refund_or_balance < 0 ? Math.abs(breakdown.refund_or_balance) : 0,
  };
}

/**
 * Generate a formatted text version of the Form 1040 simulation
 * Designed to be copy-paste friendly and clearly marked as a simulation
 */
export function generateForm1040Text(form: Form1040Simulation): string {
  const lines: string[] = [];

  // Header with prominent disclaimer
  lines.push('═'.repeat(80));
  lines.push('★ '.repeat(40));
  lines.push('        ESTIMATED TAX SIMULATION - NOT AN OFFICIAL IRS DOCUMENT');
  lines.push('★ '.repeat(40));
  lines.push('═'.repeat(80));
  lines.push('');
  
  // Form header
  lines.push(`U.S. Individual Income Tax Return - ${form.tax_year} (SIMULATED)`);
  lines.push('Form 1040 - ESTIMATED CALCULATION');
  lines.push('');
  lines.push('─'.repeat(80));
  lines.push('');
  
  // Taxpayer information
  lines.push('FILING INFORMATION:');
  lines.push(`  Filing Status: ${form.filing_status}`);
  lines.push(`  Taxpayer Name: ${form.taxpayer_name}`);
  if (form.spouse_name) {
    lines.push(`  Spouse Name: ${form.spouse_name}`);
  }
  lines.push('');
  lines.push('─'.repeat(80));
  lines.push('');
  
  // Income section
  lines.push('INCOME:');
  lines.push(`  Line 1z - Total wages, salaries, tips ........... ${formatCurrency(form.line_1z_total_wages).padStart(15)}`);
  lines.push('');
  lines.push(`  Line 11 - Adjusted Gross Income (AGI) ........... ${formatCurrency(form.line_11_adjusted_gross_income).padStart(15)}`);
  lines.push('');
  lines.push('─'.repeat(80));
  lines.push('');
  
  // Deductions section
  lines.push('STANDARD DEDUCTION AND TAXABLE INCOME:');
  lines.push(`  Line 12 - Standard deduction .................... ${formatCurrency(form.line_12_standard_deduction).padStart(15)}`);
  lines.push(`  Line 15 - Taxable income ........................ ${formatCurrency(form.line_15_taxable_income).padStart(15)}`);
  lines.push('');
  lines.push('─'.repeat(80));
  lines.push('');
  
  // Tax and credits section
  lines.push('TAX AND CREDITS:');
  lines.push(`  Line 16 - Tax (before credits) .................. ${formatCurrency(form.line_16_tax).padStart(15)}`);
  if (form.line_19_child_tax_credit > 0) {
    lines.push(`  Line 19 - Child tax credit ...................... ${formatCurrency(form.line_19_child_tax_credit).padStart(15)}`);
  }
  if (form.line_20_other_credits > 0) {
    lines.push(`  Line 20 - Other credits ......................... ${formatCurrency(form.line_20_other_credits).padStart(15)}`);
  }
  lines.push(`  Line 24 - TOTAL TAX ............................. ${formatCurrency(form.line_24_total_tax).padStart(15)}`);
  lines.push('');
  lines.push('─'.repeat(80));
  lines.push('');
  
  // Payments section
  lines.push('PAYMENTS:');
  lines.push(`  Line 25d - Federal income tax withheld .......... ${formatCurrency(form.line_25d_federal_withholding).padStart(15)}`);
  lines.push(`  Line 33 - Total payments ........................ ${formatCurrency(form.line_33_total_payments).padStart(15)}`);
  lines.push('');
  lines.push('─'.repeat(80));
  lines.push('');
  
  // Refund or amount owed
  lines.push('REFUND OR AMOUNT YOU OWE:');
  if (form.line_34_overpaid_refund > 0) {
    lines.push(`  Line 34 - OVERPAID (Estimated Refund) ........... ${formatCurrency(form.line_34_overpaid_refund).padStart(15)}`);
    lines.push('');
    lines.push(`  ★ ESTIMATED REFUND: ${formatCurrency(form.line_34_overpaid_refund)} ★`);
  } else if (form.line_37_amount_owed > 0) {
    lines.push(`  Line 37 - AMOUNT YOU OWE ........................ ${formatCurrency(form.line_37_amount_owed).padStart(15)}`);
    lines.push('');
    lines.push(`  ★ ESTIMATED AMOUNT OWED: ${formatCurrency(form.line_37_amount_owed)} ★`);
  } else {
    lines.push('  ★ TAX EXACTLY MATCHES WITHHOLDING - NO REFUND OR BALANCE DUE ★');
  }
  lines.push('');
  lines.push('═'.repeat(80));
  lines.push('');
  
  // Footer disclaimer
  lines.push('IMPORTANT DISCLAIMER:');
  lines.push('');
  lines.push('This is an ESTIMATED SIMULATION for educational purposes only.');
  lines.push('This is NOT an official tax return and has NOT been filed with the IRS.');
  lines.push('');
  lines.push('Actual tax liability may differ. This simulation does NOT include:');
  lines.push('  • State and local taxes');
  lines.push('  • Itemized deductions');
  lines.push('  • Additional income sources');
  lines.push('  • Many tax credits and special circumstances');
  lines.push('');
  lines.push('For actual tax filing, use IRS-approved software or consult a tax professional.');
  lines.push('');
  lines.push('═'.repeat(80));
  
  return lines.join('\n');
}

/**
 * Generate a simplified summary for quick viewing
 */
export function generateSimpleSummary(form: Form1040Simulation): string {
  const lines: string[] = [];
  
  lines.push('═══════════════════════════════════════════════════════════');
  lines.push('         TAX SIMULATION SUMMARY - ESTIMATED RESULTS');
  lines.push('═══════════════════════════════════════════════════════════');
  lines.push('');
  lines.push(`Tax Year: ${form.tax_year}`);
  lines.push(`Filing Status: ${form.filing_status}`);
  lines.push(`Taxpayer: ${form.taxpayer_name}`);
  if (form.spouse_name) {
    lines.push(`Spouse: ${form.spouse_name}`);
  }
  lines.push('');
  lines.push('───────────────────────────────────────────────────────────');
  lines.push('');
  lines.push(`Total Income (Wages):        ${formatCurrency(form.line_1z_total_wages).padStart(15)}`);
  lines.push(`Standard Deduction:          ${formatCurrency(form.line_12_standard_deduction).padStart(15)}`);
  lines.push(`Taxable Income:              ${formatCurrency(form.line_15_taxable_income).padStart(15)}`);
  lines.push('');
  lines.push(`Estimated Tax:               ${formatCurrency(form.line_24_total_tax).padStart(15)}`);
  lines.push(`Federal Withholding:         ${formatCurrency(form.line_25d_federal_withholding).padStart(15)}`);
  lines.push('');
  
  if (form.line_34_overpaid_refund > 0) {
    lines.push(`═══════════════════════════════════════════════════════════`);
    lines.push(`★ ESTIMATED REFUND:          ${formatCurrency(form.line_34_overpaid_refund).padStart(15)} ★`);
    lines.push(`═══════════════════════════════════════════════════════════`);
  } else if (form.line_37_amount_owed > 0) {
    lines.push(`═══════════════════════════════════════════════════════════`);
    lines.push(`★ ESTIMATED AMOUNT OWED:     ${formatCurrency(form.line_37_amount_owed).padStart(15)} ★`);
    lines.push(`═══════════════════════════════════════════════════════════`);
  } else {
    lines.push(`═══════════════════════════════════════════════════════════`);
    lines.push('★ TAX MATCHES WITHHOLDING - NO REFUND OR BALANCE DUE ★');
    lines.push(`═══════════════════════════════════════════════════════════`);
  }
  
  return lines.join('\n');
}

