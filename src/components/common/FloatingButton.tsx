import { IonFab, IonFabButton, IonIcon } from '@ionic/react';
import { add } from 'ionicons/icons';
import './FloatingButton.css';

interface FloatingButtonProps {
  onClick: () => void;
}

export function FloatingButton({ onClick }: FloatingButtonProps) {
  return (
    <IonFab vertical="bottom" horizontal="end" slot="fixed" className="floating-button">
      <IonFabButton onClick={onClick} color="primary">
        <IonIcon icon={add} />
      </IonFabButton>
    </IonFab>
  );
}
