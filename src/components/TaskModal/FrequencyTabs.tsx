import { IonSegment, IonSegmentButton, IonLabel } from '@ionic/react';
import type { TaskFrequency } from '../../types/Task';
import './TaskModal.css';

interface FrequencyTabsProps {
  value: TaskFrequency;
  onChange: (value: TaskFrequency) => void;
}

const FREQUENCY_TABS: { value: TaskFrequency; label: string }[] = [
  { value: 'once', label: 'Una vez' },
  { value: 'daily', label: 'Diario' },
  { value: 'weekly', label: 'Semanal' },
  { value: 'monthly', label: 'Mensual' },
];

export function FrequencyTabs({ value, onChange }: FrequencyTabsProps) {
  return (
    <IonSegment
      value={value}
      onIonChange={(e) => onChange(e.detail.value as TaskFrequency)}
      className="frequency-tabs"
    >
      {FREQUENCY_TABS.map((tab) => (
        <IonSegmentButton key={tab.value} value={tab.value}>
          <IonLabel>{tab.label}</IonLabel>
        </IonSegmentButton>
      ))}
    </IonSegment>
  );
}
