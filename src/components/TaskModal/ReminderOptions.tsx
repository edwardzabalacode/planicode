import { IonCheckbox, IonItem, IonLabel, IonList } from '@ionic/react';
import type { ReminderType } from '../../types/Task';
import { REMINDER_OPTIONS } from '../../utils/constants';
import './TaskModal.css';

interface ReminderOptionsProps {
  value: ReminderType[];
  onChange: (value: ReminderType[]) => void;
}

export function ReminderOptions({ value, onChange }: ReminderOptionsProps) {
  const handleToggle = (reminder: ReminderType) => {
    if (value.includes(reminder)) {
      onChange(value.filter((r) => r !== reminder));
    } else {
      onChange([...value, reminder]);
    }
  };

  return (
    <div className="reminder-options">
      <label className="task-modal__label">Hora del recordatorio</label>
      <IonList className="reminder-options__list">
        {REMINDER_OPTIONS.map((option) => (
          <IonItem
            key={option.value}
            lines="none"
            className="reminder-options__item"
            onClick={() => handleToggle(option.value)}
            button
            detail={false}
          >
            <IonCheckbox
              slot="start"
              checked={value.includes(option.value)}
            />
            <IonLabel>{option.label}</IonLabel>
          </IonItem>
        ))}
      </IonList>
    </div>
  );
}
