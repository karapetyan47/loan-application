import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AlertCircle } from 'lucide-react';
import { addressEmploymentSchema, type AddressEmployment } from '@/schemas/addressEmploymentSchema';
import { useLoanApplicationStore } from '@/stores/loanApplicationStore';
import { FormField } from '@/components/molecules/FormField';
import { Input } from '@/components/atoms/Input';
import { AppSelect } from '@/components/atoms/Select';
import { Button } from '@/components/atoms/Button';
import { useWorkplaces } from '@/hooks/api/query/useWorkplaces';

export function AddressEmploymentForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { stepsData, setStepData } = useLoanApplicationStore();
  const addressEmployment = (stepsData[2] || {}) as Partial<AddressEmployment>;

  const { data: workplaceOptions = [], isLoading, isError, refetch } = useWorkplaces();

  const {
    register,
    handleSubmit,
    control,
    getValues,
    formState: { errors },
  } = useForm<AddressEmployment>({
    resolver: zodResolver(addressEmploymentSchema),
    defaultValues: {
      workplace: addressEmployment.workplace ?? '',
      residentialAddress: addressEmployment.residentialAddress ?? '',
    },
  });

  const onSubmit = (data: AddressEmployment) => {
    setStepData(2, data);
    void navigate('/step/3');
  };

  const handleBack = () => {
    setStepData(2, getValues());
    void navigate('/step/1');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <FormField
        label={t('step2.workplace')}
        error={errors.workplace?.message}
        id="workplace"
        required
      >
        {isError ? (
          <div className="flex items-center gap-2 text-sm text-destructive py-2">
            <AlertCircle size={16} />
            <span>{t('step2.errorLoadingWorkplaces')}</span>
            <button
              type="button"
              onClick={() => void refetch()}
              className="underline hover:no-underline ml-1 font-medium"
            >
              {t('common.retry')}?
            </button>
          </div>
        ) : (
          <Controller
            name="workplace"
            control={control}
            render={({ field }) => (
              <AppSelect
                id="workplace"
                options={workplaceOptions}
                value={field.value}
                onChange={field.onChange}
                placeholder={
                  isLoading ? t('step2.loadingWorkplaces') : t('step2.workplacePlaceholder')
                }
                isLoading={isLoading}
                error={!!errors.workplace}
              />
            )}
          />
        )}
      </FormField>

      <FormField
        label={t('step2.address')}
        error={errors.residentialAddress?.message}
        id="address"
        required
      >
        <Input
          id="address"
          {...register('residentialAddress')}
          error={!!errors.residentialAddress}
          placeholder={t('step2.addressPlaceholder')}
        />
      </FormField>

      <div className="flex gap-3 pt-2 justify-between">
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleBack}
          className="flex-1 sm:flex-none sm:min-w-24"
        >
          ← {t('common.back')}
        </Button>
        <Button type="submit" size="lg" className="flex-1 sm:flex-none sm:min-w-32">
          {t('common.next')} →
        </Button>
      </div>
    </form>
  );
}
