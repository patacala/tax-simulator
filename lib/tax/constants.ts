/**
 * IRS Tax Constants and Tables
 * 
 * This file contains official IRS tax brackets, standard deductions, and credit amounts
 * for the 2024 tax year. These values are used for tax calculation simulations.
 * 
 * Source: IRS Publication 17 and official tax tables
 * Tax Year: 2024 (for filing in 2025)
 */

import { FilingStatus } from './types';

/**
 * Standard deduction amounts for 2024 tax year
 * These are the amounts taxpayers can deduct if they don't itemize
 */
export const STANDARD_DEDUCTION_2024: Record<FilingStatus, number> = {
  single: 14600,
  married_joint: 29200,
};

/**
 * Tax bracket definition
 * Each bracket has a rate (percentage) and a threshold (income level where it starts)
 */
export interface TaxBracket {
  rate: number;      // Tax rate as decimal (e.g., 0.10 = 10%)
  threshold: number; // Income level where this bracket starts
  max?: number;      // Maximum income for this bracket (optional, last bracket has no max)
}

/**
 * 2024 Federal Tax Brackets
 * Progressive tax system: income is taxed at different rates as it crosses thresholds
 */
export const TAX_BRACKETS_2024: Record<FilingStatus, TaxBracket[]> = {
  single: [
    { rate: 0.10, threshold: 0, max: 11600 },
    { rate: 0.12, threshold: 11600, max: 47150 },
    { rate: 0.22, threshold: 47150, max: 100525 },
    { rate: 0.24, threshold: 100525, max: 191950 },
    { rate: 0.32, threshold: 191950, max: 243725 },
    { rate: 0.35, threshold: 243725, max: 609350 },
    { rate: 0.37, threshold: 609350 }, // No max on highest bracket
  ],
  married_joint: [
    { rate: 0.10, threshold: 0, max: 23200 },
    { rate: 0.12, threshold: 23200, max: 94300 },
    { rate: 0.22, threshold: 94300, max: 201050 },
    { rate: 0.24, threshold: 201050, max: 383900 },
    { rate: 0.32, threshold: 383900, max: 487450 },
    { rate: 0.35, threshold: 487450, max: 731200 },
    { rate: 0.37, threshold: 731200 }, // No max on highest bracket
  ],
};

/**
 * Child Tax Credit - 2024
 * Credit amount per qualifying child under 17
 */
export const CHILD_TAX_CREDIT_2024 = {
  amount_per_child: 2000,
  age_limit: 17, // Child must be under this age
  phase_out_threshold_single: 200000,
  phase_out_threshold_married_joint: 400000,
  phase_out_rate: 0.05, // Credit reduces by $50 for every $1,000 over threshold
};

/**
 * Other Dependent Credit - 2024
 * Credit for dependents who don't qualify for Child Tax Credit
 */
export const OTHER_DEPENDENT_CREDIT_2024 = {
  amount_per_dependent: 500,
};

/**
 * Tax year for calculations
 */
export const TAX_YEAR = 2024;

/**
 * Filing status display names
 */
export const FILING_STATUS_LABELS: Record<FilingStatus, string> = {
  single: 'Single',
  married_joint: 'Married Filing Jointly',
};

/**
 * Disclaimer text for legal protection
 */
export const DISCLAIMER_TEXT = {
  short: 'This is an ESTIMATED SIMULATION for educational purposes only. NOT an official tax filing.',
  full: `IMPORTANT DISCLAIMER: This is an ESTIMATED TAX SIMULATION for educational and pre-filing planning purposes only. 
  
This tool does NOT file taxes with the IRS and does NOT constitute professional tax advice. The calculations are based on 2024 IRS tax tables and standard scenarios, but your actual tax liability may differ based on additional factors not captured in this simulation.
  
This simulation does NOT consider:
• State and local taxes
• Itemized deductions
• Additional income sources (investments, self-employment, etc.)
• Many tax credits and special circumstances
• Recent tax law changes or pending legislation

For actual tax filing, please:
• Use official IRS-approved tax software
• Consult with a qualified tax professional
• Refer to IRS.gov for official guidance

By using this tool, you acknowledge that the results are estimates only and should not be relied upon for making financial decisions without consulting appropriate professional guidance.`,
  watermark: '★ ESTIMATED SIMULATION ONLY - NOT AN OFFICIAL TAX DOCUMENT ★',
};

