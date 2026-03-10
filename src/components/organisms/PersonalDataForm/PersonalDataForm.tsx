import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { personalDataSchema, type PersonalData } from '@/schemas/personalDataSchema';
import { useLoanApplicationStore } from '@/stores/loanApplicationStore';
import { FormField } from '@/components/molecules/FormField';
import { Input } from '@/components/atoms/Input';
import { PhoneInput } from '@/components/atoms/PhoneInput';
import { AppSelect } from '@/components/atoms/Select';
import { Button } from '@/components/atoms/Button';

export function PersonalDataForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { stepsData, setStepData } = useLoanApplicationStore();
  const personalData = (stepsData[1] || {}) as Partial<PersonalData>;

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<PersonalData>({
    resolver: zodResolver(personalDataSchema),
    defaultValues: {
      phone: personalData.phone ?? '',
      firstName: personalData.firstName ?? '',
      lastName: personalData.lastName ?? '',
      gender: personalData.gender,
    },
  });

  const onSubmit = (data: PersonalData) => {
    setStepData(1, data);
    void navigate('/step/2');
  };

  const genderOptions = [
    { value: 'Male', label: t('step1.genderMale') },
    { value: 'Female', label: t('step1.genderFemale') },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <FormField
        label={t('step1.phone')}
        error={errors.phone?.message}
        id="phone"
        required
        hint="0XXX XXX XXX"
      >
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <PhoneInput
              id="phone"
              value={field.value}
              onChange={field.onChange}
              error={!!errors.phone}
            />
          )}
        />
      </FormField>

      <FormField
        label={t('step1.firstName')}
        error={errors.firstName?.message}
        id="firstName"
        required
      >
        <Input
          id="firstName"
          {...register('firstName')}
          error={!!errors.firstName}
          placeholder={t('step1.firstName')}
        />
      </FormField>

      <FormField
        label={t('step1.lastName')}
        error={errors.lastName?.message}
        id="lastName"
        required
      >
        <Input
          id="lastName"
          {...register('lastName')}
          error={!!errors.lastName}
          placeholder={t('step1.lastName')}
        />
      </FormField>

      <FormField label={t('step1.gender')} error={errors.gender?.message} id="gender" required>
        <Controller
          name="gender"
          control={control}
          render={({ field }) => (
            <AppSelect
              id="gender"
              options={genderOptions}
              value={field.value}
              onChange={field.onChange}
              placeholder={t('step1.gender')}
              error={!!errors.gender}
            />
          )}
        />
      </FormField>

      <div className="flex justify-end pt-2">
        <Button type="submit" size="lg" className="w-full sm:w-auto min-w-32">
          {t('common.next')} →
        </Button>
      </div>
    </form>
  );
}
