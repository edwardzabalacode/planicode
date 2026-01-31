import { IonIcon } from '@ionic/react';
import { calendarOutline } from 'ionicons/icons';
import './EmptyState.css';

interface EmptyStateProps {
  message?: string;
}

export function EmptyState({ message = 'No hay tareas para este día' }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <IonIcon icon={calendarOutline} className="empty-state__icon" />
      <p className="empty-state__message">{message}</p>
    </div>
  );
}
