import { getSupabaseClient } from '@/utils/supabase/server';

/**
 * Verifica si el usuario tiene una suscripción activa
 * @param userId - ID del usuario
 * @returns true si tiene suscripción activa, false si no
 */
export async function hasActiveSubscription(userId: string): Promise<boolean> {
  try {
    const supabase = await getSupabaseClient();
    
    const { data, error } = await supabase
      .from('stripe_customers')
      .select('plan_active, plan_expires')
      .eq('user_id', userId)
      .single();

    if (error || !data) {
      return false;
    }

    // Verificar si el plan está activo
    if (!data.plan_active) {
      return false;
    }

    // Verificar si el plan no ha expirado (si tiene fecha de expiración)
    if (data.plan_expires) {
      const now = Date.now();
      const expiresAt = new Date(data.plan_expires).getTime();
      
      if (now > expiresAt) {
        return false;
      }
    }

    return true;
  } catch (error) {
    console.error('Error checking subscription:', error);
    return false;
  }
}

/**
 * Obtiene los detalles de la suscripción del usuario
 */
export async function getSubscriptionDetails(userId: string) {
  try {
    const supabase = await getSupabaseClient();
    
    const { data, error } = await supabase
      .from('stripe_customers')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error || !data) {
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error getting subscription details:', error);
    return null;
  }
}

