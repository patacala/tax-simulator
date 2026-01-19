/**
 * Unit Tests for Tax Calculator
 * 
 * These tests verify the accuracy of tax calculations using 2024 IRS tax tables.
 * Run with: npm test
 */

import {
  calculateGrossIncome,
  calculateTotalWithholding,
  getStandardDeduction,
  calculateTaxableIncome,
  calculateFederalTax,
  calculateChildTaxCredit,
  calculateOtherDependentCredit,
  calculateTax,
} from '../calculator';
import type { W2Form, Dependent, SimulationInput } from '../types';

describe('Tax Calculator - Basic Functions', () => {
  
  describe('calculateGrossIncome', () => {
    it('calculates total wages from single W-2', () => {
      const w2Forms: W2Form[] = [
        {
          owner: 'taxpayer',
          employer_name: 'Acme Corp',
          wages: 50000,
          federal_withholding: 8000,
        },
      ];
      expect(calculateGrossIncome(w2Forms)).toBe(50000);
    });

    it('calculates total wages from multiple W-2s', () => {
      const w2Forms: W2Form[] = [
        {
          owner: 'taxpayer',
          employer_name: 'Job 1',
          wages: 30000,
          federal_withholding: 5000,
        },
        {
          owner: 'taxpayer',
          employer_name: 'Job 2',
          wages: 40000,
          federal_withholding: 6000,
        },
      ];
      expect(calculateGrossIncome(w2Forms)).toBe(70000);
    });
  });

  describe('calculateTotalWithholding', () => {
    it('calculates total withholding from multiple W-2s', () => {
      const w2Forms: W2Form[] = [
        {
          owner: 'taxpayer',
          employer_name: 'Job 1',
          wages: 30000,
          federal_withholding: 5000,
        },
        {
          owner: 'spouse',
          employer_name: 'Job 2',
          wages: 40000,
          federal_withholding: 6000,
        },
      ];
      expect(calculateTotalWithholding(w2Forms)).toBe(11000);
    });
  });

  describe('getStandardDeduction', () => {
    it('returns correct standard deduction for single filers', () => {
      expect(getStandardDeduction('single')).toBe(14600);
    });

    it('returns correct standard deduction for married filing jointly', () => {
      expect(getStandardDeduction('married_joint')).toBe(29200);
    });
  });

  describe('calculateTaxableIncome', () => {
    it('calculates taxable income correctly', () => {
      const agi = 50000;
      const deduction = 14600;
      expect(calculateTaxableIncome(agi, deduction)).toBe(35400);
    });

    it('returns 0 when AGI is less than deduction', () => {
      const agi = 10000;
      const deduction = 14600;
      expect(calculateTaxableIncome(agi, deduction)).toBe(0);
    });
  });
});

describe('Tax Calculator - Federal Tax Brackets', () => {
  
  describe('calculateFederalTax - Single Filers', () => {
    it('calculates tax for income in first bracket only', () => {
      // $10,000 income - all in 10% bracket
      const tax = calculateFederalTax(10000, 'single');
      expect(tax).toBeCloseTo(1000, 2);
    });

    it('calculates tax across multiple brackets', () => {
      // $50,000 income for single filer
      // First $11,600 @ 10% = $1,160
      // Next $35,550 ($47,150 - $11,600) @ 12% = $4,266
      // Remaining $2,850 ($50,000 - $47,150) @ 22% = $627
      // Total = $6,053
      const tax = calculateFederalTax(50000, 'single');
      expect(tax).toBeCloseTo(6053, 2);
    });

    it('calculates tax for high income', () => {
      // $100,000 income for single filer
      const tax = calculateFederalTax(100000, 'single');
      expect(tax).toBeGreaterThan(15000);
      expect(tax).toBeLessThan(20000);
    });
  });

  describe('calculateFederalTax - Married Filing Jointly', () => {
    it('calculates tax for income in first bracket only', () => {
      // $20,000 income - all in 10% bracket
      const tax = calculateFederalTax(20000, 'married_joint');
      expect(tax).toBeCloseTo(2000, 2);
    });

    it('calculates tax across multiple brackets', () => {
      // $100,000 income for married filing jointly
      // First $23,200 @ 10% = $2,320
      // Next $70,850 ($94,300 - $23,200) @ 12% = $8,502
      // Remaining $5,700 ($100,000 - $94,300) @ 22% = $1,254
      // Total = $12,076
      const tax = calculateFederalTax(100000, 'married_joint');
      expect(tax).toBeCloseTo(12076, 2);
    });
  });
});

describe('Tax Calculator - Credits', () => {
  
  describe('calculateChildTaxCredit', () => {
    it('returns 0 when no qualifying children', () => {
      const dependents: Dependent[] = [];
      const credit = calculateChildTaxCredit(dependents, 50000, 'single');
      expect(credit).toBe(0);
    });

    it('calculates credit for one qualifying child', () => {
      const dependents: Dependent[] = [
        { first_name: 'Child', last_name: 'One', relationship: 'Son', age: 10 },
      ];
      const credit = calculateChildTaxCredit(dependents, 50000, 'single');
      expect(credit).toBe(2000);
    });

    it('calculates credit for multiple qualifying children', () => {
      const dependents: Dependent[] = [
        { first_name: 'Child', last_name: 'One', relationship: 'Daughter', age: 8 },
        { first_name: 'Child', last_name: 'Two', relationship: 'Son', age: 12 },
      ];
      const credit = calculateChildTaxCredit(dependents, 50000, 'single');
      expect(credit).toBe(4000);
    });

    it('does not credit for dependents age 17+', () => {
      const dependents: Dependent[] = [
        { first_name: 'Child', last_name: 'One', relationship: 'Daughter', age: 17 },
      ];
      const credit = calculateChildTaxCredit(dependents, 50000, 'single');
      expect(credit).toBe(0);
    });

    it('applies phase-out for high income single filers', () => {
      const dependents: Dependent[] = [
        { first_name: 'Child', last_name: 'One', relationship: 'Son', age: 10 },
      ];
      // Income $210,000 = $10,000 over threshold
      // Reduction = $500 (10 * $50)
      const credit = calculateChildTaxCredit(dependents, 210000, 'single');
      expect(credit).toBe(1500);
    });
  });

  describe('calculateOtherDependentCredit', () => {
    it('returns 0 when no dependents', () => {
      const dependents: Dependent[] = [];
      const credit = calculateOtherDependentCredit(dependents);
      expect(credit).toBe(0);
    });

    it('calculates credit for dependents age 17+', () => {
      const dependents: Dependent[] = [
        { first_name: 'Parent', last_name: 'Elderly', relationship: 'Parent', age: 70 },
      ];
      const credit = calculateOtherDependentCredit(dependents);
      expect(credit).toBe(500);
    });

    it('does not credit for dependents under 17', () => {
      const dependents: Dependent[] = [
        { first_name: 'Child', last_name: 'Young', relationship: 'Daughter', age: 10 },
      ];
      const credit = calculateOtherDependentCredit(dependents);
      expect(credit).toBe(0);
    });
  });
});

describe('Tax Calculator - Full Simulation', () => {
  
  it('calculates refund for single filer with overwithholding', () => {
    const input: SimulationInput = {
      filing_status: 'single',
      taxpayer: {
        first_name: 'John',
        last_name: 'Doe',
      },
      spouse: null,
      dependents: [],
      w2Forms: [
        {
          owner: 'taxpayer',
          employer_name: 'Acme Corp',
          wages: 50000,
          federal_withholding: 8000,
        },
      ],
    };

    const result = calculateTax(input);
    
    // Gross income
    expect(result.breakdown.gross_income).toBe(50000);
    
    // Standard deduction
    expect(result.breakdown.standard_deduction).toBe(14600);
    
    // Taxable income
    expect(result.breakdown.taxable_income).toBe(35400);
    
    // Tax should be around $4,486
    expect(result.breakdown.estimated_tax).toBeGreaterThan(4000);
    expect(result.breakdown.estimated_tax).toBeLessThan(5000);
    
    // Withholding
    expect(result.breakdown.total_withholding).toBe(8000);
    
    // Should have a refund
    expect(result.breakdown.refund_or_balance).toBeGreaterThan(0);
  });

  it('calculates balance due for single filer with underwithholding', () => {
    const input: SimulationInput = {
      filing_status: 'single',
      taxpayer: {
        first_name: 'Jane',
        last_name: 'Smith',
      },
      spouse: null,
      dependents: [],
      w2Forms: [
        {
          owner: 'taxpayer',
          employer_name: 'Tech Co',
          wages: 100000,
          federal_withholding: 10000,
        },
      ],
    };

    const result = calculateTax(input);
    
    // Taxable income
    expect(result.breakdown.taxable_income).toBe(85400);
    
    // Tax should be around $15,000+
    expect(result.breakdown.estimated_tax).toBeGreaterThan(15000);
    
    // Should owe money (negative refund)
    expect(result.breakdown.refund_or_balance).toBeLessThan(0);
  });

  it('calculates for married couple with child tax credit', () => {
    const input: SimulationInput = {
      filing_status: 'married_joint',
      taxpayer: {
        first_name: 'John',
        last_name: 'Doe',
      },
      spouse: {
        first_name: 'Jane',
        last_name: 'Doe',
      },
      dependents: [
        { first_name: 'Child', last_name: 'Doe', relationship: 'Daughter', age: 8 },
        { first_name: 'Child', last_name: 'Doe', relationship: 'Son', age: 12 },
      ],
      w2Forms: [
        {
          owner: 'taxpayer',
          employer_name: 'Company A',
          wages: 60000,
          federal_withholding: 8000,
        },
        {
          owner: 'spouse',
          employer_name: 'Company B',
          wages: 50000,
          federal_withholding: 7000,
        },
      ],
    };

    const result = calculateTax(input);
    
    // Total income
    expect(result.breakdown.gross_income).toBe(110000);
    
    // Standard deduction for married
    expect(result.breakdown.standard_deduction).toBe(29200);
    
    // Child tax credit
    expect(result.breakdown.child_tax_credit).toBe(4000);
    
    // Should have flags
    expect(result.flags.length).toBeGreaterThan(0);
  });
});

