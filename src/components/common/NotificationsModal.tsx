import {
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonIcon,
  IonButtons,
  IonButton,
} from '@ionic/react';
import { closeOutline, calendarOutline } from 'ionicons/icons';
import type { Task } from '../../types/Task';
import { TaskCard } from '../TaskCard/TaskCard';
import './NotificationsModal.css';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  overdueTasks: Task[];
  onTaskClick: (task: Task) => void;
  onToggleComplete: (taskId: string) => void;
}

export function NotificationsModal({
  isOpen,
  onClose,
  overdueTasks,
  onTaskClick,
  onToggleComplete,
}: NotificationsModalProps) {
  const handleTaskClick = (task: Task) => {
    onTaskClick(task);
    onClose();
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={onClose}>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tareas vencidas</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onClose}>
              <IonIcon icon={closeOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="notifications-modal__content">
        {overdueTasks.length > 0 ? (
          <div className="notifications-modal__list">
            {overdueTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleComplete={onToggleComplete}
                onClick={() => handleTaskClick(task)}
              />
            ))}
          </div>
        ) : (
          <div className="notifications-modal__empty">
            <IonIcon icon={calendarOutline} className="notifications-modal__empty-icon" />
            <p>No tienes tareas vencidas</p>
          </div>
        )}
      </IonContent>
    </IonModal>
  );
}
