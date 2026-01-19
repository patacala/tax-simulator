/**
 * API Route: /api/simulations
 * 
 * Handles CRUD operations for tax simulations.
 * Requires authentication (user must be logged in).
 * 
 * GET: List all simulations for the current user
 * POST: Create a new simulation
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database.types';

// Create Supabase client with service role for server-side operations
function createSupabaseAdmin() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!
  );
}

/**
 * GET /api/simulations
 * Retrieve all simulations for the authenticated user
 */
export async function GET(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth();
    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const supabase = createSupabaseAdmin();

    // Fetch simulations for this user
    const { data: simulations, error } = await supabase
      .from('simulation')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching simulations:', error);
      return NextResponse.json(
        { error: 'Failed to fetch simulations' },
        { status: 500 }
      );
    }

    return NextResponse.json({ simulations });
  } catch (error) {
    console.error('Error in GET /api/simulations:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/simulations
 * Create a new simulation with all related data
 */
export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth();
    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const body = await request.json();

    const {
      filing_status,
      taxpayer_first_name,
      taxpayer_last_name,
      spouse_first_name,
      spouse_last_name,
      dependents,
      w2Forms,
      result,
    } = body;

    // Validate required fields
    if (!filing_status || !taxpayer_first_name || !taxpayer_last_name) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const supabase = createSupabaseAdmin();

    // Create simulation record
    const { data: simulation, error: simError } = await supabase
      .from('simulation')
      .insert({
        user_id: userId,
        filing_status,
        taxpayer_first_name,
        taxpayer_last_name,
        spouse_first_name: spouse_first_name || null,
        spouse_last_name: spouse_last_name || null,
      })
      .select()
      .single();

    if (simError || !simulation) {
      console.error('Error creating simulation:', simError);
      return NextResponse.json(
        { error: 'Failed to create simulation' },
        { status: 500 }
      );
    }

    // Insert dependents if any
    if (dependents && dependents.length > 0) {
      const dependentsData = dependents.map((dep: any) => ({
        simulation_id: simulation.id,
        first_name: dep.first_name,
        last_name: dep.last_name,
        relationship: dep.relationship,
        age: dep.age,
      }));

      const { error: depError } = await supabase
        .from('dependent')
        .insert(dependentsData);

      if (depError) {
        console.error('Error creating dependents:', depError);
        // Don't fail the whole request, just log the error
      }
    }

    // Insert W-2 forms if any
    if (w2Forms && w2Forms.length > 0) {
      const w2Data = w2Forms.map((w2: any) => ({
        simulation_id: simulation.id,
        owner: w2.owner,
        employer_name: w2.employer_name,
        wages: w2.wages,
        federal_withholding: w2.federal_withholding,
        start_date: w2.start_date || null,
        end_date: w2.end_date || null,
      }));

      const { error: w2Error } = await supabase
        .from('w2')
        .insert(w2Data);

      if (w2Error) {
        console.error('Error creating W-2 forms:', w2Error);
        // Don't fail the whole request, just log the error
      }
    }

    // Insert calculation result if provided
    if (result && result.breakdown) {
      const { breakdown, flags } = result;

      const { error: resultError } = await supabase
        .from('simulation_result')
        .insert({
          simulation_id: simulation.id,
          gross_income: breakdown.gross_income,
          standard_deduction: breakdown.standard_deduction,
          taxable_income: breakdown.taxable_income,
          estimated_tax: breakdown.estimated_tax,
          total_withholding: breakdown.total_withholding,
          credits: breakdown.total_credits,
          refund_or_balance: breakdown.refund_or_balance,
          flags: flags || [],
        });

      if (resultError) {
        console.error('Error creating simulation result:', resultError);
        // Don't fail the whole request, just log the error
      }
    }

    return NextResponse.json({ 
      success: true, 
      simulation_id: simulation.id 
    });
  } catch (error) {
    console.error('Error in POST /api/simulations:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

