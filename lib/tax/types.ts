/**
 * Tax Simulator Type Definitions
 * 
 * This file defines all TypeScript types used throughout the tax simulation system.
 * These types ensure type safety and clarity when working with tax-related data.
 */

// Filing status options as defined by IRS
export type FilingStatus = 'single' | 'married_joint';

// Owner of a W-2 form (taxpayer or spouse)
export type W2Owner = 'taxpayer' | 'spouse';

/**
 * Represents a dependent claimed on the tax return
 */
export interface Dependent {
  id?: number;
  first_name: string;
  last_name: string;
  relationship: string;
  age: number;
}

/**
 * Represents a W-2 form from an employer
 */
export interface W2Form {
  id?: number;
  owner: W2Owner;
  employer_name: string;
  wages: number;
  federal_withholding: number;
  start_date?: string | null;
  end_date?: string | null;
}

/**
 * Taxpayer information (primary taxpayer)
 */
export interface TaxpayerInfo {
  first_name: string;
  last_name: string;
}

/**
 * Spouse information (optional, for married filing jointly)
 */
export interface SpouseInfo {
  first_name: string;
  last_name: string;
}

/**
 * Complete simulation input data
 */
export interface SimulationInput {
  filing_status: FilingStatus;
  taxpayer: TaxpayerInfo;
  spouse?: SpouseInfo | null;
  dependents: Dependent[];
  w2Forms: W2Form[];
}

/**
 * Flag types for insights and warnings
 */
export type FlagType = 
  | 'job_change_detected'
  | 'underwithholding_risk'
  | 'overwithholding_detected'
  | 'multiple_jobs'
  | 'dual_income'
  | 'dependent_credit_available'
  | 'standard_deduction_applied'
  | 'missing_spouse_info'
  | 'partial_year_employment';

/**
 * Educational flag for simulation results
 */
export interface SimulationFlag {
  type: FlagType;
  severity: 'info' | 'warning' | 'suggestion';
  title: string;
  description: string;
}

/**
 * Tax calculation breakdown (intermediate values)
 */
export interface TaxCalculationBreakdown {
  gross_income: number;
  adjusted_gross_income: number; // AGI (for now, same as gross_income)
  standard_deduction: number;
  taxable_income: number;
  tax_before_credits: number;
  child_tax_credit: number;
  other_credits: number;
  total_credits: number;
  estimated_tax: number;
  total_withholding: number;
  refund_or_balance: number; // Positive = refund, Negative = owe
}

/**
 * Complete simulation result with all calculations and flags
 */
export interface SimulationResult {
  id?: number;
  simulation_id?: number;
  calculated_at?: string;
  breakdown: TaxCalculationBreakdown;
  flags: SimulationFlag[];
}

/**
 * Complete simulation session (stored in database)
 */
export interface Simulation {
  id?: number;
  user_id: string;
  created_at?: string;
  updated_at?: string;
  filing_status: FilingStatus;
  taxpayer_first_name: string;
  taxpayer_last_name: string;
  spouse_first_name?: string | null;
  spouse_last_name?: string | null;
}

/**
 * Form 1040 line items for simulation output
 */
export interface Form1040Simulation {
  tax_year: number;
  filing_status: string;
  taxpayer_name: string;
  spouse_name?: string;
  
  // Income section
  line_1z_total_wages: number;
  
  // AGI section
  line_11_adjusted_gross_income: number;
  
  // Deductions section
  line_12_standard_deduction: number;
  line_15_taxable_income: number;
  
  // Tax and credits section
  line_16_tax: number;
  line_19_child_tax_credit: number;
  line_20_other_credits: number;
  line_24_total_tax: number;
  
  // Payments section
  line_25d_federal_withholding: number;
  line_33_total_payments: number;
  
  // Refund or amount owed
  line_34_overpaid_refund: number;
  line_37_amount_owed: number;
}

