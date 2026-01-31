import { Component, ErrorInfo, ReactNode } from 'react';
import { IonButton, IonIcon } from '@ionic/react';
import { refreshOutline, alertCircleOutline } from 'ionicons/icons';
import './ErrorBoundary.css';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  handleReload = (): void => {
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <IonIcon icon={alertCircleOutline} className="error-boundary__icon" />
          <h2 className="error-boundary__title">Algo salió mal</h2>
          <p className="error-boundary__message">
            Ha ocurrido un error inesperado. Por favor, recarga la aplicación.
          </p>
          <IonButton onClick={this.handleReload} className="error-boundary__button">
            <IonIcon slot="start" icon={refreshOutline} />
            Recargar
          </IonButton>
        </div>
      );
    }

    return this.props.children;
  }
}
