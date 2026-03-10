import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GlobalLayout } from '@/components/templates/GlobalLayout';
import { FormStepperLayout } from '@/components/templates/FormStepperLayout';
import { PersonalDataForm } from '@/components/organisms/PersonalDataForm';
import { AddressEmploymentForm } from '@/components/organisms/AddressEmploymentForm';
import { LoanParametersForm } from '@/components/organisms/LoanParametersForm';
import { queryClient } from '@/core/httpClient';
import { ErrorBoundary } from '@/components/templates/ErrorBoundary';

import { Toaster } from 'sonner';

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ErrorBoundary>
          <Routes>
            <Route element={<GlobalLayout />}>
              <Route path="/" element={<Navigate to="/step/1" replace />} />

              <Route path="/step" element={<FormStepperLayout />}>
                <Route index element={<Navigate to="/step/1" replace />} />
                <Route path="1" element={<PersonalDataForm />} />
                <Route path="2" element={<AddressEmploymentForm />} />
                <Route path="3" element={<LoanParametersForm />} />
              </Route>

              <Route path="*" element={<Navigate to="/step/1" replace />} />
            </Route>
          </Routes>
        </ErrorBoundary>
      </BrowserRouter>
      <Toaster position="top-center" richColors />
    </QueryClientProvider>
  );
}
