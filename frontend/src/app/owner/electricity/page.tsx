'use client';

import React, { Suspense } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { RequireRole } from '@/components/common/RBAC';
import { Loader2 } from 'lucide-react';
import { ElectricitySettingsForm } from '@/components/electricity/ElectricitySettingsForm';
import { ElectricityBillsList } from '@/components/electricity/ElectricityBillsList';

const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-8">
    <Loader2 className="h-8 w-8 animate-spin" />
    <span className="ml-2">Loading...</span>
  </div>
);

const OwnerElectricityPage: React.FC = () => {
  return (
    <RequireRole role="OWNER">
      <MainLayout>
        <div className="container mx-auto p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Electricity Management</h1>
              <p className="text-muted-foreground">
                Manage electricity billing settings and review tenant submissions
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Suspense fallback={<LoadingSpinner />}>
              <ElectricitySettingsForm />
            </Suspense>
          </div>

          <Suspense fallback={<LoadingSpinner />}>
            <ElectricityBillsList />
          </Suspense>
        </div>
      </MainLayout>
    </RequireRole>
  );
};

export default OwnerElectricityPage;
