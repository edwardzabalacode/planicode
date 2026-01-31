import { useRef } from 'react';
import { IonIcon } from '@ionic/react';
import { chevronBackOutline, chevronForwardOutline } from 'ionicons/icons';
import {
  getWeekDays,
  formatDayName,
  formatDayNumber,
  formatFullDate,
  getNextWeek,
  getPreviousWeek,
  isDateToday,
  areSameDay,
} from '../../utils/dateUtils';
import './WeekCalendar.css';

interface WeekCalendarProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  currentWeek: Date;
  onWeekChange: (date: Date) => void;
}

export function WeekCalendar({
  selectedDate,
  onDateSelect,
  currentWeek,
  onWeekChange,
}: WeekCalendarProps) {
  const weekDays = getWeekDays(currentWeek);
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;

    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        onWeekChange(getNextWeek(currentWeek));
      } else {
        onWeekChange(getPreviousWeek(currentWeek));
      }
    }

    touchStartX.current = null;
  };

  return (
    <div className="week-calendar">
      <div className="week-calendar__header">
        <h1 className="week-calendar__title">{formatFullDate(selectedDate)}</h1>
        <div className="week-calendar__nav">
          <button
            className="week-calendar__nav-btn"
            onClick={() => onWeekChange(getPreviousWeek(currentWeek))}
            aria-label="Semana anterior"
          >
            <IonIcon icon={chevronBackOutline} />
          </button>
          <button
            className="week-calendar__nav-btn"
            onClick={() => onWeekChange(getNextWeek(currentWeek))}
            aria-label="Semana siguiente"
          >
            <IonIcon icon={chevronForwardOutline} />
          </button>
        </div>
      </div>

      <div
        className="week-calendar__days"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {weekDays.map((day) => {
          const isSelected = areSameDay(day, selectedDate);
          const isToday = isDateToday(day);

          return (
            <button
              key={day.toISOString()}
              className={`week-calendar__day ${isSelected ? 'week-calendar__day--selected' : ''} ${isToday ? 'week-calendar__day--today' : ''}`}
              onClick={() => onDateSelect(day)}
            >
              <span className="week-calendar__day-name">{formatDayName(day)}</span>
              <span className="week-calendar__day-number">{formatDayNumber(day)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
