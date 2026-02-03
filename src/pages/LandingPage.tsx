import { useNavigate } from 'react-router-dom';
import { LandingPage as LandingPageComponent } from '../../components/LandingPage';

export function LandingPage() {
    const navigate = useNavigate();

    const handleGetStarted = () => {
        navigate('/login');
    };

    const handleHackToDashboard = () => {
        navigate('/dashboard');
    };

    return (
        <LandingPageComponent
            onGetStarted={handleGetStarted}
            onHackToDashboard={handleHackToDashboard}
        />
    );
}
