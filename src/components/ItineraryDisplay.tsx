import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, DollarSign, Calendar } from "lucide-react";

interface Activity {
  time: string;
  activity: string;
  description: string;
  location: string;
  coordinates?: { lat: number; lng: number };
  duration: string;
  cost: string;
}

interface Day {
  day: number;
  title: string;
  activities: Activity[];
}

interface Itinerary {
  summary?: string;
  days?: Day[];
  tips?: string[];
  estimatedCost?: string;
  text?: string;
}

interface ItineraryDisplayProps {
  itinerary: Itinerary;
  onLocationClick?: (coordinates: { lat: number; lng: number }) => void;
}

export const ItineraryDisplay = ({ itinerary, onLocationClick }: ItineraryDisplayProps) => {
  // Handle text-only itinerary
  if (itinerary.text) {
    return (
      <Card className="w-full max-w-4xl mx-auto shadow-medium">
        <CardHeader>
          <CardTitle className="text-2xl">Your Personalized Itinerary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none whitespace-pre-wrap">
            {itinerary.text}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Summary */}
      {itinerary.summary && (
        <Card className="shadow-medium">
          <CardHeader>
            <CardTitle className="text-2xl">Trip Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{itinerary.summary}</p>
            {itinerary.estimatedCost && (
              <div className="mt-4 flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                <span className="font-semibold">Estimated Cost: {itinerary.estimatedCost}</span>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Daily Itinerary */}
      {itinerary.days?.map((day) => (
        <Card key={day.day} className="shadow-medium">
          <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-lg">
                {day.day}
              </div>
              <div>
                <CardTitle className="text-xl">{day.title}</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <Calendar className="h-4 w-4" />
                  Day {day.day}
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              {day.activities.map((activity, idx) => (
                <div 
                  key={idx} 
                  className="border-l-2 border-primary/30 pl-4 py-2 hover:border-primary transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" className="text-xs">
                          <Clock className="h-3 w-3 mr-1" />
                          {activity.time}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {activity.duration}
                        </Badge>
                      </div>
                      
                      <h4 className="font-semibold text-lg mb-2">{activity.activity}</h4>
                      <p className="text-muted-foreground text-sm mb-2">{activity.description}</p>
                      
                      <div className="flex flex-wrap gap-3 text-sm">
                        <button
                          onClick={() => activity.coordinates && onLocationClick?.(activity.coordinates)}
                          className="flex items-center gap-1 text-primary hover:underline"
                        >
                          <MapPin className="h-4 w-4" />
                          {activity.location}
                        </button>
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <DollarSign className="h-4 w-4" />
                          {activity.cost}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Travel Tips */}
      {itinerary.tips && itinerary.tips.length > 0 && (
        <Card className="shadow-medium bg-accent/5">
          <CardHeader>
            <CardTitle className="text-xl">💡 Travel Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {itinerary.tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span className="text-sm">{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
