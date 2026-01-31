import { IonIcon } from '@ionic/react';
import { checkmark } from 'ionicons/icons';
import { TASK_COLORS } from '../../utils/constants';
import './TaskModal.css';

interface ColorPickerProps {
  value: string;
  onChange: (value: string) => void;
}

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="color-picker">
      <label className="task-modal__label">Color</label>
      <div className="color-picker__colors">
        {TASK_COLORS.map((color) => (
          <button
            key={color}
            className={`color-picker__color ${value === color ? 'color-picker__color--selected' : ''}`}
            style={{ backgroundColor: color }}
            onClick={() => onChange(color)}
            aria-label={`Color ${color}`}
          >
            {value === color && <IonIcon icon={checkmark} />}
          </button>
        ))}
      </div>
    </div>
  );
}
