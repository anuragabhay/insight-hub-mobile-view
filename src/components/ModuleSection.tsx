
import React from 'react';
import { 
  Users, Calendar, FileText, FlaskConical, Pill, Image, 
  BedDouble, CreditCard, UserCog, BarChart3, ShieldCheck,
  Headset, Building, Package, Ambulance, HelpCircle
} from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

interface ModuleProps {
  title: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

const ModuleCard: React.FC<ModuleProps> = ({ title, icon, onClick }) => {
  return (
    <div 
      className="bg-white rounded-lg shadow-sm border border-gray-100 p-3 flex flex-col items-center justify-center gap-2 hover:bg-gray-50 hover:border-hms-primary/20 transition-colors cursor-pointer"
      onClick={onClick}
    >
      <div className="text-hms-primary">
        {icon}
      </div>
      <span className="text-xs text-center font-medium">{title}</span>
    </div>
  );
};

interface ModuleSectionProps {
  title: string;
  modules: Array<{
    title: string;
    icon: React.ReactNode;
  }>;
}

export const ModuleSection: React.FC<ModuleSectionProps> = ({ title, modules }) => {
  const isMobile = useIsMobile();
  
  return (
    <div className="mb-6">
      <h3 className="text-lg font-medium mb-3">{title}</h3>
      <div className={`grid ${isMobile ? 'grid-cols-3' : 'grid-cols-5'} gap-3`}>
        {modules.map((module, idx) => (
          <ModuleCard 
            key={idx} 
            title={module.title} 
            icon={module.icon} 
            onClick={() => console.log(`Clicked on ${module.title}`)}
          />
        ))}
      </div>
    </div>
  );
};

export const ClinicalServiceModules = () => {
  const modules = [
    { title: "Patient Management", icon: <Users className="h-5 w-5" /> },
    { title: "Appointment Management", icon: <Calendar className="h-5 w-5" /> },
    { title: "Electronic Health Records", icon: <FileText className="h-5 w-5" /> },
    { title: "Laboratory Management", icon: <FlaskConical className="h-5 w-5" /> },
    { title: "Pharmacy Management", icon: <Pill className="h-5 w-5" /> },
    { title: "Radiology Management", icon: <Image className="h-5 w-5" /> },
    { title: "IPD Management", icon: <BedDouble className="h-5 w-5" /> },
  ];

  return <ModuleSection title="Clinical Services" modules={modules} />;
};

export const AdministrativeServiceModules = () => {
  const modules = [
    { title: "Billing & Finance", icon: <CreditCard className="h-5 w-5" /> },
    { title: "Staff Management", icon: <UserCog className="h-5 w-5" /> },
    { title: "Reports & Analytics", icon: <BarChart3 className="h-5 w-5" /> },
    { title: "Insurance Management", icon: <ShieldCheck className="h-5 w-5" /> },
  ];

  return <ModuleSection title="Administrative Services" modules={modules} />;
};

export const OperationalServiceModules = () => {
  const modules = [
    { title: "Reception Management", icon: <Headset className="h-5 w-5" /> },
    { title: "Facility Management", icon: <Building className="h-5 w-5" /> },
    { title: "Inventory & Supply", icon: <Package className="h-5 w-5" /> },
    { title: "Emergency & Ambulance", icon: <Ambulance className="h-5 w-5" /> },
    { title: "Support Management", icon: <HelpCircle className="h-5 w-5" /> },
  ];

  return <ModuleSection title="Operational Services" modules={modules} />;
};
