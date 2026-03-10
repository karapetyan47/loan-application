import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { loanParametersSchema, type LoanParameters } from '@/schemas/loanParametersSchema';
import { useLoanApplicationStore } from '@/stores/loanApplicationStore';
import { FormField } from '@/components/molecules/FormField';
import { Slider } from '@/components/atoms/Slider';
import { Button } from '@/components/atoms/Button';
import { SuccessModal } from '@/components/organisms/SuccessModal';
import { useRequestLoan } from '@/hooks/api/mutation/useRequestLoan';
import { MAX_AMOUNT, MIN_AMOUNT } from './constants';
import { formatCurrency } from '@/helpers/formatCurrency';

export function LoanParametersForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { stepsData, setStepData } = useLoanApplicationStore();
  const loanParameters = (stepsData[3] || {}) as Partial<LoanParameters>;
  const personalData = stepsData[1] || {};
  const addressEmployment = stepsData[2] || {};
  const [showModal, setShowModal] = useState(false);

  const {
    handleSubmit,
    control,
    watch,
    getValues,
    formState: { errors },
  } = useForm<LoanParameters>({
    resolver: zodResolver(loanParametersSchema),
    defaultValues: {
      amount: loanParameters.amount ?? 200,
      term: loanParameters.term ?? 10,
    },
  });

  const amount = watch('amount');
  const term = watch('term');

  const { mutate, isPending } = useRequestLoan({
    onSuccess: () => {
      setShowModal(true);
    },
    onError: () => {
      toast.error(t('common.mutationError'));
    },
  });

  const onSubmit = (data: LoanParameters) => {
    setStepData(3, data);
    mutate({
      ...personalData,
      ...addressEmployment,
      ...data,
    });
  };

  const handleBack = () => {
    setStepData(3, getValues());
    void navigate('/step/2');
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
        <FormField label={t('step3.amount')} error={errors.amount?.message} id="amount" required>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-primary">
              {t('step3.amountValue', { value: formatCurrency({ amount }) })}
            </div>
            <Controller
              name="amount"
              control={control}
              render={({ field }) => (
                <Slider
                  id="amount"
                  min={MIN_AMOUNT}
                  max={MAX_AMOUNT}
                  step={100}
                  value={field.value}
                  onChange={field.onChange}
                  aria-label={t('step3.amount')}
                  error={!!errors.amount}
                />
              )}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{formatCurrency({ amount: MIN_AMOUNT })}</span>
              <span>{formatCurrency({ amount: MAX_AMOUNT })}</span>
            </div>
          </div>
        </FormField>

        <FormField label={t('step3.term')} error={errors.term?.message} id="term" required>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-primary">
              {t('step3.termValue', { value: term })}
            </div>
            <Controller
              name="term"
              control={control}
              render={({ field }) => (
                <Slider
                  id="term"
                  min={10}
                  max={30}
                  step={1}
                  value={field.value}
                  onChange={field.onChange}
                  aria-label={t('step3.term')}
                  error={!!errors.term}
                />
              )}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>10 days</span>
              <span>30 days</span>
            </div>
          </div>
        </FormField>

        <div className="flex gap-3 pt-2 justify-between">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={handleBack}
            disabled={isPending}
            className="flex-1 sm:flex-none sm:min-w-24"
          >
            ← {t('common.back')}
          </Button>
          <Button
            type="submit"
            size="lg"
            isLoading={isPending}
            className="flex-1 sm:flex-none sm:min-w-32"
          >
            {isPending ? t('step3.applying') : t('step3.apply')}
          </Button>
        </div>
      </form>

      {showModal && (
        <SuccessModal
          onClose={() => {
            setShowModal(false);
            void navigate('/step/1');
          }}
        />
      )}
    </>
  );
}
