import { useEffect, useState } from 'react';
import { Outlet, useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import { negotiationsService } from '../lib/negotiationsService';

export function NegotiationLayout() {
    const { id } = useParams<{ id: string }>();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [negotiation, setNegotiation] = useState<any>(null);

    useEffect(() => {
        const loadNegotiation = async () => {
            if (!id || !user) {
                navigate('/dashboard');
                return;
            }

            const { data, error } = await negotiationsService.getNegotiationById(id);

            if (error || !data || data.user_id !== user.id) {
                // Negotiation not found or doesn't belong to user
                navigate('/dashboard');
                return;
            }

            setNegotiation(data);
            setLoading(false);
        };

        loadNegotiation();
    }, [id, user, navigate]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#050505] flex items-center justify-center">
                <div className="text-white">Loading negotiation...</div>
            </div>
        );
    }

    // Pass negotiation data to child routes via Outlet context
    return <Outlet context={{ negotiation, setNegotiation }} />;
}
