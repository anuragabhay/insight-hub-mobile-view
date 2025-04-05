
import React from 'react';
import Header from '@/components/Header';
import InsightsCarousel from '@/components/InsightsCarousel';
import { 
  ClinicalServiceModules, 
  AdministrativeServiceModules, 
  OperationalServiceModules 
} from '@/components/ModuleSection';
import { useIsMobile } from '@/hooks/use-mobile';

const Index = () => {
  const isMobile = useIsMobile();
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className={`pt-16 pb-6 ${isMobile ? 'px-4' : 'px-8'} animate-fade-in`}>
        <div className={`${isMobile ? 'max-w-md' : 'max-w-6xl'} mx-auto`}>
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
