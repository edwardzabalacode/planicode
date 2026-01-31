import { useState, useRef, useEffect } from 'react';
import {
  IonChip,
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
} from '@ionic/react';
import { DURATION_OPTIONS } from '../../utils/constants';
import './TaskModal.css';

interface DurationSelectorProps {
  value: number;
  onChange: (value: number) => void;
}

const HOURS_OPTIONS = Array.from({ length: 13 }, (_, i) => i); // 0-12 hours
const MINUTES_OPTIONS = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h${mins}m`;
}

export function DurationSelector({ value, onChange }: DurationSelectorProps) {
  const [showPicker, setShowPicker] = useState(false);
  const [tempHours, setTempHours] = useState(Math.floor(value / 60));
  const [tempMinutes, setTempMinutes] = useState(value % 60);
  const hoursRef = useRef<HTMLDivElement>(null);
  const minutesRef = useRef<HTMLDivElement>(null);

  const isPresetValue = DURATION_OPTIONS.some((opt) => opt.value === value);

  const handleOpenPicker = () => {
    setTempHours(Math.floor(value / 60));
    setTempMinutes(value % 60);
    setShowPicker(true);
  };

  const handleConfirm = () => {
    const totalMinutes = tempHours * 60 + tempMinutes;
    if (totalMinutes > 0) {
      onChange(totalMinutes);
    }
    setShowPicker(false);
  };

  // Scroll to selected values when modal opens
  useEffect(() => {
    if (showPicker) {
      setTimeout(() => {
        const hoursEl = hoursRef.current?.querySelector(`[data-value="${tempHours}"]`);
        const minutesEl = minutesRef.current?.querySelector(`[data-value="${tempMinutes}"]`);
        hoursEl?.scrollIntoView({ block: 'center' });
        minutesEl?.scrollIntoView({ block: 'center' });
      }, 100);
    }
  }, [showPicker, tempHours, tempMinutes]);

  return (
    <div className="duration-selector">
      <label className="task-modal__label">Duración</label>
      <div className="duration-selector__chips">
        {DURATION_OPTIONS.map((option) => (
          <IonChip
            key={option.value}
            className={`duration-selector__chip ${value === option.value ? 'duration-selector__chip--selected' : ''}`}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </IonChip>
        ))}
        <IonChip
          className={`duration-selector__chip ${!isPresetValue ? 'duration-selector__chip--selected' : ''}`}
          onClick={handleOpenPicker}
        >
          {!isPresetValue ? formatDuration(value) : 'Otro'}
        </IonChip>
      </div>

      <IonModal isOpen={showPicker} onDidDismiss={() => setShowPicker(false)} className="duration-picker-modal">
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonButton onClick={() => setShowPicker(false)}>Cancelar</IonButton>
            </IonButtons>
            <IonTitle>Duración</IonTitle>
            <IonButtons slot="end">
              <IonButton strong onClick={handleConfirm}>
                Listo
              </IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent className="duration-picker-content">
          <div className="duration-picker__container">
            <div className="duration-picker__column" ref={hoursRef}>
              <div className="duration-picker__label">Horas</div>
              {HOURS_OPTIONS.map((h) => (
                <button
                  key={h}
                  data-value={h}
                  className={`duration-picker__option ${tempHours === h ? 'duration-picker__option--selected' : ''}`}
                  onClick={() => setTempHours(h)}
                >
                  {h}
                </button>
              ))}
            </div>
            <div className="duration-picker__column" ref={minutesRef}>
              <div className="duration-picker__label">Minutos</div>
              {MINUTES_OPTIONS.map((m) => (
                <button
                  key={m}
                  data-value={m}
                  className={`duration-picker__option ${tempMinutes === m ? 'duration-picker__option--selected' : ''}`}
                  onClick={() => setTempMinutes(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </IonContent>
      </IonModal>
    </div>
  );
}
