import {
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonDatetime,
} from '@ionic/react';
import { closeOutline, todayOutline } from 'ionicons/icons';
import { parseISO } from 'date-fns';
import './CalendarModal.css';

interface CalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

export function CalendarModal({
  isOpen,
  onClose,
  selectedDate,
  onDateSelect,
}: CalendarModalProps) {
  const handleDateChange = (e: CustomEvent) => {
    const value = e.detail.value;
    if (typeof value === 'string') {
      const dateStr = value.split('T')[0];
      onDateSelect(parseISO(dateStr));
      onClose();
    }
  };

  const handleGoToToday = () => {
    onDateSelect(new Date());
    onClose();
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={onClose} className="calendar-modal">
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton onClick={handleGoToToday}>
              <IonIcon icon={todayOutline} slot="start" />
              Hoy
            </IonButton>
          </IonButtons>
          <IonTitle>Seleccionar fecha</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onClose}>
              <IonIcon icon={closeOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="calendar-modal__content">
        <IonDatetime
          presentation="date"
          value={selectedDate.toISOString()}
          onIonChange={handleDateChange}
          locale="es-ES"
          className="calendar-modal__datetime"
        />
      </IonContent>
    </IonModal>
  );
}
