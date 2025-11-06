import { useState, useRef } from "react";
import { Hero } from "@/components/Hero";
import { PreferenceForm, TravelPreferences } from "@/components/PreferenceForm";
import { ItineraryDisplay } from "@/components/ItineraryDisplay";
import { MapView } from "@/components/MapView";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [itinerary, setItinerary] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [mapMarkers, setMapMarkers] = useState<Array<{ position: [number, number]; title: string }>>([]);
  const formRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleGenerateItinerary = async (preferences: TravelPreferences) => {
    setIsLoading(true);
    setItinerary(null);
    
    try {
      // Save preferences to localStorage
      localStorage.setItem('travelPreferences', JSON.stringify(preferences));

      const { data, error } = await supabase.functions.invoke('generate-itinerary', {
        body: preferences
      });

      if (error) throw error;

      if (data?.itinerary) {
        setItinerary(data.itinerary);
        
        // Extract locations for map markers
        if (data.itinerary.days) {
          const markers = data.itinerary.days.flatMap((day: any) =>
            day.activities
              .filter((activity: any) => activity.coordinates)
              .map((activity: any) => ({
                position: [activity.coordinates.lat, activity.coordinates.lng] as [number, number],
                title: activity.activity,
                description: activity.location,
              }))
          );
          setMapMarkers(markers);
        }

        toast({
          title: "Itinerary Generated!",
          description: "Your personalized travel plan is ready.",
        });
      }
    } catch (error) {
      console.error('Error generating itinerary:', error);
      toast({
        title: "Error",
        description: "Failed to generate itinerary. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLocationClick = (coordinates: { lat: number; lng: number }) => {
    // Update map center when location is clicked
    setMapMarkers([
      ...mapMarkers,
      {
        position: [coordinates.lat, coordinates.lng],
        title: "Selected Location",
      }
    ]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Hero onGetStarted={scrollToForm} />
      
      <section ref={formRef} className="py-20 px-6">
        <PreferenceForm onSubmit={handleGenerateItinerary} isLoading={isLoading} />
      </section>

      {itinerary && (
        <>
          <section className="py-12 px-6">
            <ItineraryDisplay 
              itinerary={itinerary} 
              onLocationClick={handleLocationClick}
            />
          </section>

          {mapMarkers.length > 0 && (
            <section className="py-12 px-6">
              <MapView markers={mapMarkers} />
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default Index;
