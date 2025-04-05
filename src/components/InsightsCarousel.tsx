
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Users, Calendar, Activity, Stethoscope, Pill } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';

interface InsightCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

const InsightCard: React.FC<InsightCardProps> = ({ title, value, icon, color }) => {
  return (
    <Card className="w-full bg-white shadow-sm border">
      <CardContent className="p-4 flex flex-col items-center">
        <div className={`rounded-full p-2 mb-2 ${color}`}>
          {icon}
        </div>
        <span className="text-2xl font-bold">{value}</span>
        <span className="text-sm text-gray-600">{title}</span>
      </CardContent>
    </Card>
  );
};

const insights = [
  { 
    title: "Appointments", 
    value: "43", 
    icon: <Calendar className="h-5 w-5 text-white" />, 
    color: "bg-hms-primary" 
  },
  { 
    title: "Patients", 
    value: "125", 
    icon: <Users className="h-5 w-5 text-white" />, 
    color: "bg-hms-secondary" 
  },
  { 
    title: "Consultations", 
    value: "28", 
    icon: <Stethoscope className="h-5 w-5 text-white" />, 
    color: "bg-hms-accent" 
  },
  { 
    title: "Medications", 
    value: "96", 
    icon: <Pill className="h-5 w-5 text-white" />, 
    color: "bg-hms-warning" 
  },
  { 
    title: "Critical Cases", 
    value: "5", 
    icon: <Activity className="h-5 w-5 text-white" />, 
    color: "bg-hms-danger" 
  },
];

export default function InsightsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const isMobile = useIsMobile();
  
  // Calculate how many cards to show at once
  const cardsToShow = isMobile ? 1 : Math.min(insights.length, 3);
  
  // Calculate max index for pagination
  const maxIndex = insights.length - cardsToShow;

  const nextSlide = () => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  return (
    <div className="w-full">
      <h2 className="text-lg font-medium mb-3">Quick Insights</h2>
      <div className="relative">
        <div className="overflow-hidden">
          <div 
            className="flex transition-transform duration-300 ease-in-out" 
            style={{ transform: `translateX(-${activeIndex * (100 / cardsToShow)}%)` }}
          >
            {insights.map((insight, idx) => (
              <div 
                key={idx} 
                className={`${isMobile ? 'w-full' : `w-1/${cardsToShow}`} flex-shrink-0 px-2`}
                style={{ width: `${100 / cardsToShow}%` }}
              >
                <InsightCard 
                  title={insight.title} 
                  value={insight.value} 
                  icon={insight.icon} 
                  color={insight.color} 
                />
              </div>
            ))}
          </div>
        </div>
        
        <Button 
          variant="outline" 
          size="icon" 
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-sm h-8 w-8 rounded-full" 
          onClick={prevSlide}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        <Button 
          variant="outline" 
          size="icon" 
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-sm h-8 w-8 rounded-full" 
          onClick={nextSlide}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
      
      {isMobile && (
        <div className="flex justify-center mt-3 gap-1">
          {insights.map((_, idx) => (
            <div 
              key={idx}
              className={`h-2 w-2 rounded-full ${idx === activeIndex ? 'bg-hms-primary' : 'bg-gray-300'}`}
              onClick={() => setActiveIndex(idx)}
            ></div>
          ))}
        </div>
      )}
    </div>
  );
}
