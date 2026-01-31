import { useEffect, useState } from 'react';
import { IonContent, IonPage, IonIcon, IonSpinner } from '@ionic/react';
import { notificationsOutline, calendarOutline } from 'ionicons/icons';
import { WeekCalendar } from '../components/WeekCalendar/WeekCalendar';
import { TaskCard } from '../components/TaskCard/TaskCard';
import { EmptyState } from '../components/EmptyState/EmptyState';
import { FloatingButton } from '../components/common/FloatingButton';
import { TaskModal } from '../components/TaskModal/TaskModal';
import { NotificationsModal } from '../components/common/NotificationsModal';
import { CalendarModal } from '../components/common/CalendarModal';
import { useTaskStore } from '../store/useTaskStore';
import type { Task, TaskFormData } from '../types/Task';
import './Home.css';

const Home: React.FC = () => {
  const {
    selectedDate,
    currentWeek,
    isModalOpen,
    editingTask,
    isLoading,
    setSelectedDate,
    setCurrentWeek,
    getTasksForSelectedDate,
    getOverdueTasks,
    toggleTaskComplete,
    openModal,
    closeModal,
    addTask,
    updateTask,
    deleteTask,
    loadTasks,
  } = useTaskStore();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const tasks = getTasksForSelectedDate();
  const overdueTasks = getOverdueTasks();

  const handleSaveTask = (taskData: TaskFormData) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }
  };

  const handleDateFromCalendar = (date: Date) => {
    setSelectedDate(date);
    setCurrentWeek(date);
  };

  const handleOverdueTaskClick = (task: Task) => {
    // Navigate to the task's date and open it for editing
    const taskDate = new Date(task.date);
    setSelectedDate(taskDate);
    setCurrentWeek(taskDate);
    openModal(task);
  };

  return (
    <IonPage>
      <IonContent fullscreen className="home-content">
        <div className="home-header">
          <div className="home-header__icons">
            <button
              className="home-header__icon-btn"
              aria-label="Notificaciones"
              onClick={() => setShowNotifications(true)}
            >
              <IonIcon icon={notificationsOutline} />
              {overdueTasks.length > 0 && (
                <span className="home-header__badge">{overdueTasks.length}</span>
              )}
            </button>
            <button
              className="home-header__icon-btn"
              aria-label="Calendario"
              onClick={() => setShowCalendar(true)}
            >
              <IonIcon icon={calendarOutline} />
            </button>
          </div>
        </div>

        <WeekCalendar
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
          currentWeek={currentWeek}
          onWeekChange={setCurrentWeek}
        />

        <div className="home-tasks">
          {isLoading ? (
            <div className="home-loading">
              <IonSpinner name="crescent" color="primary" />
            </div>
          ) : tasks.length > 0 ? (
            <div className="stagger-animation">
              {tasks.map((task) => (
                <div key={task.id} className="animate-fade-in-up">
                  <TaskCard
                    task={task}
                    onToggleComplete={toggleTaskComplete}
                    onClick={() => openModal(task)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="animate-fade-in">
              <EmptyState />
            </div>
          )}
        </div>

        <FloatingButton onClick={() => openModal()} />

        <TaskModal
          isOpen={isModalOpen}
          onClose={closeModal}
          onSave={handleSaveTask}
          onDelete={deleteTask}
          editingTask={editingTask}
          selectedDate={selectedDate}
        />

        <NotificationsModal
          isOpen={showNotifications}
          onClose={() => setShowNotifications(false)}
          overdueTasks={overdueTasks}
          onTaskClick={handleOverdueTaskClick}
          onToggleComplete={toggleTaskComplete}
        />

        <CalendarModal
          isOpen={showCalendar}
          onClose={() => setShowCalendar(false)}
          selectedDate={selectedDate}
          onDateSelect={handleDateFromCalendar}
        />
      </IonContent>
    </IonPage>
  );
};

export default Home;
