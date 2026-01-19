/**
 * API Route: /api/simulations/[id]
 * 
 * Handles operations for a specific simulation.
 * Requires authentication and ownership verification.
 * 
 * GET: Retrieve a specific simulation with all related data
 * DELETE: Delete a specific simulation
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
 * GET /api/simulations/[id]
 * Retrieve a specific simulation with all related data
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
    const simulationId = parseInt(params.id);

    if (isNaN(simulationId)) {
      return NextResponse.json(
        { error: 'Invalid simulation ID' },
        { status: 400 }
      );
    }

    const supabase = createSupabaseAdmin();

    // Fetch simulation and verify ownership
    const { data: simulation, error: simError } = await supabase
      .from('simulation')
      .select('*')
      .eq('id', simulationId)
      .eq('user_id', userId)
      .single();

    if (simError || !simulation) {
      return NextResponse.json(
        { error: 'Simulation not found' },
        { status: 404 }
      );
    }

    // Fetch related dependents
    const { data: dependents } = await supabase
      .from('dependent')
      .select('*')
      .eq('simulation_id', simulationId);

    // Fetch related W-2 forms
    const { data: w2Forms } = await supabase
      .from('w2')
      .select('*')
      .eq('simulation_id', simulationId);

    // Fetch calculation result
    const { data: result } = await supabase
      .from('simulation_result')
      .select('*')
      .eq('simulation_id', simulationId)
      .single();

    return NextResponse.json({
      simulation,
      dependents: dependents || [],
      w2Forms: w2Forms || [],
      result: result || null,
    });
  } catch (error) {
    console.error('Error in GET /api/simulations/[id]:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/simulations/[id]
 * Delete a specific simulation (cascade deletes related data)
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
    const simulationId = parseInt(params.id);

    if (isNaN(simulationId)) {
      return NextResponse.json(
        { error: 'Invalid simulation ID' },
        { status: 400 }
      );
    }

    const supabase = createSupabaseAdmin();

    // Verify ownership before deleting
    const { data: simulation } = await supabase
      .from('simulation')
      .select('id')
      .eq('id', simulationId)
      .eq('user_id', userId)
      .single();

    if (!simulation) {
      return NextResponse.json(
        { error: 'Simulation not found or unauthorized' },
        { status: 404 }
      );
    }

    // Delete simulation (cascade will handle related records)
    const { error: deleteError } = await supabase
      .from('simulation')
      .delete()
      .eq('id', simulationId)
      .eq('user_id', userId);

    if (deleteError) {
      console.error('Error deleting simulation:', deleteError);
      return NextResponse.json(
        { error: 'Failed to delete simulation' },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      message: 'Simulation deleted successfully' 
    });
  } catch (error) {
    console.error('Error in DELETE /api/simulations/[id]:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

