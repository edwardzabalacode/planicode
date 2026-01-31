import { useState, useEffect } from 'react';
import {
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonInput,
  IonTextarea,
  IonButtons,
} from '@ionic/react';
import { closeOutline, documentTextOutline } from 'ionicons/icons';
import type { Task, TaskFormData, ReminderType, TaskFrequency } from '../../types/Task';
import { FrequencyTabs } from './FrequencyTabs';
import { DateTimePicker } from './DateTimePicker';
import { DurationSelector } from './DurationSelector';
import { ColorPicker } from './ColorPicker';
import { ReminderOptions } from './ReminderOptions';
import { DEFAULT_TASK_COLOR, DEFAULT_DURATION } from '../../utils/constants';
import { toISODateString, getCurrentTimeString } from '../../utils/dateUtils';
import './TaskModal.css';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: TaskFormData) => void;
  onDelete?: (taskId: string) => void;
  editingTask?: Task | null;
  selectedDate: Date;
}

export function TaskModal({
  isOpen,
  onClose,
  onSave,
  onDelete,
  editingTask,
  selectedDate,
}: TaskModalProps) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState(DEFAULT_DURATION);
  const [color, setColor] = useState(DEFAULT_TASK_COLOR);
  const [frequency, setFrequency] = useState<TaskFrequency>('once');
  const [reminders, setReminders] = useState<ReminderType[]>([]);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (editingTask) {
        setTitle(editingTask.title);
        setDate(editingTask.date);
        setTime(editingTask.time);
        setDuration(editingTask.duration);
        setColor(editingTask.color);
        setFrequency(editingTask.frequency);
        setReminders(editingTask.reminders);
        setNote(editingTask.note || '');
      } else {
        setTitle('');
        setDate(toISODateString(selectedDate));
        setTime(getCurrentTimeString());
        setDuration(DEFAULT_DURATION);
        setColor(DEFAULT_TASK_COLOR);
        setFrequency('once');
        setReminders([]);
        setNote('');
      }
    }
  }, [isOpen, editingTask, selectedDate]);

  const handleSave = () => {
    if (!title.trim()) return;

    onSave({
      title: title.trim(),
      date,
      time,
      duration,
      color,
      frequency,
      reminders,
      note: note.trim(),
    });

    onClose();
  };

  const handleDelete = () => {
    if (editingTask && onDelete) {
      onDelete(editingTask.id);
      onClose();
    }
  };

  const isEditing = !!editingTask;

  return (
    <IonModal isOpen={isOpen} onDidDismiss={onClose} className="task-modal">
      <IonHeader>
        <IonToolbar>
          <IonTitle>{isEditing ? 'Editar tarea' : 'Nueva tarea'}</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onClose}>
              <IonIcon icon={closeOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="task-modal__content">
        <FrequencyTabs value={frequency} onChange={setFrequency} />

        <div className="task-modal__section">
          <label className="task-modal__label">Título</label>
          <div className="task-modal__input-wrapper">
            <IonIcon icon={documentTextOutline} className="task-modal__input-icon" />
            <IonInput
              value={title}
              onIonInput={(e) => setTitle(e.detail.value || '')}
              placeholder="Nombre de la tarea"
              className="task-modal__input"
            />
          </div>
        </div>

        <DateTimePicker
          date={date}
          time={time}
          onDateChange={setDate}
          onTimeChange={setTime}
        />

        <DurationSelector value={duration} onChange={setDuration} />

        <ColorPicker value={color} onChange={setColor} />

        <ReminderOptions value={reminders} onChange={setReminders} />

        <div className="task-modal__section">
          <label className="task-modal__label">Nota</label>
          <IonTextarea
            value={note}
            onIonInput={(e) => setNote(e.detail.value || '')}
            placeholder="Añadir nota..."
            className="task-modal__textarea"
            rows={3}
          />
        </div>

        <div className="task-modal__actions">
          <IonButton
            expand="block"
            onClick={handleSave}
            disabled={!title.trim()}
            className="task-modal__save-btn"
          >
            {isEditing ? 'Guardar cambios' : 'Crear tarea'}
          </IonButton>

          {isEditing && (
            <IonButton
              expand="block"
              fill="outline"
              color="danger"
              onClick={handleDelete}
              className="task-modal__delete-btn"
            >
              Eliminar tarea
            </IonButton>
          )}
        </div>
      </IonContent>
    </IonModal>
  );
}
