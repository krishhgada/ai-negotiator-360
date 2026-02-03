import { DollarSign, Shield, TrendingUp, Clock, Users, Scale, Gift } from 'lucide-react';

/**
 * Centralized icon mapping for objection categories
 * Maps database icon_name strings to Lucide React icon components
 */
export const ICON_MAP = {
    'DollarSign': DollarSign,
    'Shield': Shield,
    'TrendingUp': TrendingUp,
    'Clock': Clock,
    'Users': Users,
    'Scale': Scale,
    'Gift': Gift,
    'Target': Scale, // Fallback for old Target icon
    'Award': Gift,   // Fallback for old Award icon
} as const;

/**
 * Get icon component by name
 * @param name - Icon name from database
 * @returns Lucide icon component
 */
export function getIconByName(name: string) {
    return ICON_MAP[name as keyof typeof ICON_MAP] || DollarSign; // Default fallback
}
