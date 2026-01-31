import { IonDatetime, IonModal, IonButton, IonButtons, IonHeader, IonToolbar, IonTitle } from '@ionic/react';
import { useState, useRef } from 'react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import './TaskModal.css';

interface DateTimePickerProps {
  date: string;
  time: string;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
}

export function DateTimePicker({ date, time, onDateChange, onTimeChange }: DateTimePickerProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [tempDate, setTempDate] = useState(date);
  const [tempTime, setTempTime] = useState(time);
  const dateRef = useRef<HTMLIonDatetimeElement>(null);
  const timeRef = useRef<HTMLIonDatetimeElement>(null);

  const formattedDate = date
    ? format(parseISO(date), "EEEE, d 'de' MMMM", { locale: es })
    : 'Seleccionar fecha';

  const formattedTime = time
    ? format(new Date(`2000-01-01T${time}`), 'h:mm a', { locale: es })
    : 'Seleccionar hora';

  const handleDateConfirm = () => {
    onDateChange(tempDate);
    setShowDatePicker(false);
  };

  const handleTimeConfirm = () => {
    onTimeChange(tempTime);
    setShowTimePicker(false);
  };

  return (
    <div className="datetime-picker">
      <div className="datetime-picker__row">
        <div className="datetime-picker__field">
          <label className="task-modal__label">Fecha</label>
          <button
            className="datetime-picker__button"
            onClick={() => {
              setTempDate(date);
              setShowDatePicker(true);
            }}
          >
            {formattedDate}
          </button>
        </div>

        <div className="datetime-picker__field">
          <label className="task-modal__label">Hora</label>
          <button
            className="datetime-picker__button"
            onClick={() => {
              setTempTime(time);
              setShowTimePicker(true);
            }}
          >
            {formattedTime}
          </button>
        </div>
      </div>

      <IonModal
        isOpen={showDatePicker}
        onDidDismiss={() => setShowDatePicker(false)}
        className="datetime-picker__modal"
      >
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonButton onClick={() => setShowDatePicker(false)}>Cancelar</IonButton>
            </IonButtons>
            <IonTitle>Fecha</IonTitle>
            <IonButtons slot="end">
              <IonButton strong onClick={handleDateConfirm}>Listo</IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonDatetime
          ref={dateRef}
          presentation="date"
          value={tempDate}
          onIonChange={(e) => {
            const value = e.detail.value;
            if (typeof value === 'string') {
              setTempDate(value.split('T')[0]);
            }
          }}
          locale="es-ES"
          className="datetime-picker__datetime"
        />
      </IonModal>

      <IonModal
        isOpen={showTimePicker}
        onDidDismiss={() => setShowTimePicker(false)}
        className="datetime-picker__modal"
      >
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonButton onClick={() => setShowTimePicker(false)}>Cancelar</IonButton>
            </IonButtons>
            <IonTitle>Hora</IonTitle>
            <IonButtons slot="end">
              <IonButton strong onClick={handleTimeConfirm}>Listo</IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonDatetime
          ref={timeRef}
          presentation="time"
          value={`2000-01-01T${tempTime || '12:00'}`}
          onIonChange={(e) => {
            const value = e.detail.value;
            if (typeof value === 'string') {
              const timePart = value.split('T')[1]?.substring(0, 5) || '12:00';
              setTempTime(timePart);
            }
          }}
          locale="es-ES"
          hourCycle="h12"
          className="datetime-picker__datetime"
        />
      </IonModal>
    </div>
  );
}
