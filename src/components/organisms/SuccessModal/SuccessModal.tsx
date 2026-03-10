import { Trans, useTranslation } from 'react-i18next';
import { useLoanApplicationStore } from '@/stores/loanApplicationStore';
import { Button } from '@/components/atoms/Button';
import { CheckCircle } from 'lucide-react';
import type { SuccessModalProps } from './types';
import { formatCurrency } from '@/helpers/formatCurrency';

export function SuccessModal({ onClose }: SuccessModalProps) {
  const { t } = useTranslation();
  const { stepsData, reset } = useLoanApplicationStore();
  const personalData = stepsData[1] || {};
  const loanParameters = stepsData[3] || {};

  const { firstName = '', lastName = '' } = personalData;
  const { amount = 0, term = 0 } = loanParameters;

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
    >
      <div
        className="relative bg-card rounded-2xl shadow-2xl max-w-md w-full p-8 animate-in zoom-in-95 fade-in duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center">
            <CheckCircle className="text-primary" size={36} />
          </div>
        </div>

        <h2 id="success-title" className="text-xl font-bold text-center text-foreground mb-2">
          {t('modal.congratulations', { lastName, firstName })}
        </h2>
        <p className="text-center text-muted-foreground mb-8">
          <Trans
            i18nKey="modal.approved"
            values={{ amount: formatCurrency({ amount }), term }}
          ></Trans>
        </p>

        <Button onClick={handleClose} size="lg" className="w-full">
          {t('modal.close')}
        </Button>
      </div>
    </div>
  );
}
