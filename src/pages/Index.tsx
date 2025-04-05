
import React from 'react';
import Header from '@/components/Header';
import InsightsCarousel from '@/components/InsightsCarousel';
import { 
  ClinicalServiceModules, 
  AdministrativeServiceModules, 
  OperationalServiceModules 
} from '@/components/ModuleSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-16 pb-6 px-4 animate-fade-in">
        <div className="max-w-md mx-auto">
          <section className="my-6">
            <InsightsCarousel />
          </section>
          
          <h2 className="text-xl font-bold mb-4">Access Modules</h2>
          
          <section>
            <ClinicalServiceModules />
          </section>
          
          <section>
            <AdministrativeServiceModules />
          </section>
          
          <section>
            <OperationalServiceModules />
          </section>
        </div>
      </main>
    </div>
  );
};

export default Index;
