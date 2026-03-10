import React from 'react';
import { useTranslation } from 'react-i18next';
import { useLoanApplicationStore } from '@/stores/loanApplicationStore';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/atoms/Button';
import type { ErrorBoundaryProps, ErrorBoundaryState } from './types';

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Error in ErrorBoundary:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return <ErrorFallback onReset={this.handleReset} />;
    }
    return this.props.children;
  }
}

function ErrorFallback({ onReset }: { onReset: () => void }) {
  const { t } = useTranslation();
  const reset = useLoanApplicationStore((s) => s.reset);

  const handleRetry = () => {
    reset();
    onReset();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-100 p-8 text-center gap-4">
      <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
        <AlertTriangle className="text-destructive" size={32} />
      </div>
      <h2 className="text-xl font-semibold text-foreground">{t('errorBoundary.title')}</h2>
      <p className="text-muted-foreground max-w-sm">{t('errorBoundary.description')}</p>
      <Button onClick={handleRetry} size="lg" className="mt-2 min-w-36">
        {t('errorBoundary.retry')}
      </Button>
    </div>
  );
}
