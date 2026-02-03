import { ObjectionSimulatorCoach } from './ObjectionSimulatorCoach';

interface ObjectionSimulatorSelectorProps {
    onBack: () => void;
}

export function ObjectionSimulatorSelector({ onBack }: ObjectionSimulatorSelectorProps) {
    // Automatically load coach version
    return <ObjectionSimulatorCoach onBack={onBack} />;
}
