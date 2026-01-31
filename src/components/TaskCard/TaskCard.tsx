import { IonCheckbox, IonIcon } from '@ionic/react';
import { documentTextOutline } from 'ionicons/icons';
import type { Task } from '../../types/Task';
import { formatTimeRange } from '../../utils/dateUtils';
import './TaskCard.css';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (taskId: string) => void;
  onClick?: (task: Task) => void;
}

export function TaskCard({ task, onToggleComplete, onClick }: TaskCardProps) {
  const timeRange = formatTimeRange(task.time, task.duration);

  const handleCheckboxChange = (e: CustomEvent) => {
    e.stopPropagation();
    onToggleComplete(task.id);
  };

  const handleCardClick = () => {
    if (onClick) {
      onClick(task);
    }
  };

  return (
    <div
      className={`task-card ${task.completed ? 'task-card--completed' : ''}`}
      style={{ '--task-color': task.color } as React.CSSProperties}
      onClick={handleCardClick}
    >
      <div className="task-card__color-bar" />
      <div className="task-card__content">
        <span className="task-card__time">{timeRange}</span>
        <div className="task-card__title-row">
          <IonIcon icon={documentTextOutline} className="task-card__icon" />
          <span className="task-card__title">{task.title}</span>
        </div>
        {task.note && <p className="task-card__note">{task.note}</p>}
      </div>
      <div className="task-card__checkbox-wrapper" onClick={(e) => e.stopPropagation()}>
        <IonCheckbox
          checked={task.completed}
          onIonChange={handleCheckboxChange}
          className="task-card__checkbox"
        />
      </div>
    </div>
  );
}
