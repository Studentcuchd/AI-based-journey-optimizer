import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Sparkles } from "lucide-react";

export interface TravelPreferences {
  source: string;
  destination: string;
  interests: string[];
  budget: string;
  duration: number;
  travelMode: string;
}

interface PreferenceFormProps {
  onSubmit: (preferences: TravelPreferences) => void;
  isLoading: boolean;
}

const popularCities = [
  // Indian Cities
  "Mumbai, India", "Delhi, India", "Bangalore, India", "Kolkata, India", 
  "Chennai, India", "Hyderabad, India", "Pune, India", "Ahmedabad, India",
  "Jaipur, India", "Goa, India", "Kochi, India", "Varanasi, India",
  "Udaipur, India", "Agra, India", "Rishikesh, India", "Manali, India",
  // International Cities
  "Paris, France", "London, UK", "New York, USA", "Tokyo, Japan",
  "Dubai, UAE", "Singapore", "Bangkok, Thailand", "Istanbul, Turkey",
  "Barcelona, Spain", "Rome, Italy", "Sydney, Australia", "Bali, Indonesia",
  "Maldives", "Amsterdam, Netherlands", "Prague, Czech Republic", "Vienna, Austria",
];

const interestOptions = [
  { id: "culture", label: "Culture & History" },
  { id: "nature", label: "Nature & Adventure" },
  { id: "food", label: "Food & Culinary" },
  { id: "shopping", label: "Shopping" },
  { id: "nightlife", label: "Nightlife" },
  { id: "relaxation", label: "Relaxation" },
];

export const PreferenceForm = ({ onSubmit, isLoading }: PreferenceFormProps) => {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [duration, setDuration] = useState(3);
  const [travelMode, setTravelMode] = useState("balanced");

  const handleInterestToggle = (interestId: string) => {
    setInterests(prev => 
      prev.includes(interestId) 
        ? prev.filter(i => i !== interestId)
        : [...prev, interestId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      source,
      destination,
      interests,
      budget,
      duration,
      travelMode,
    });
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-medium">
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-2">
          <Sparkles className="text-primary" />
          Plan Your Perfect Trip
        </CardTitle>
        <CardDescription>
          Tell us about your travel preferences and we'll create a personalized itinerary
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Source */}
          <div className="space-y-2">
            <Label htmlFor="source">Starting From</Label>
            <Select value={source} onValueChange={setSource} required>
              <SelectTrigger>
                <SelectValue placeholder="Select your starting city" />
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                {popularCities.map(city => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Destination */}
          <div className="space-y-2">
            <Label htmlFor="destination">Destination</Label>
            <Select value={destination} onValueChange={setDestination} required>
              <SelectTrigger>
                <SelectValue placeholder="Select your destination" />
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                {popularCities.map(city => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Duration */}
          <div className="space-y-2">
            <Label htmlFor="duration">Trip Duration (days)</Label>
            <Select value={duration.toString()} onValueChange={(v) => setDuration(parseInt(v))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6, 7, 10, 14].map(days => (
                  <SelectItem key={days} value={days.toString()}>
                    {days} {days === 1 ? 'day' : 'days'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Budget */}
          <div className="space-y-2">
            <Label htmlFor="budget">Budget Level (INR)</Label>
            <Select value={budget} onValueChange={setBudget} required>
              <SelectTrigger>
                <SelectValue placeholder="Select your budget" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="budget">Budget (₹) - ₹5,000-15,000/day</SelectItem>
                <SelectItem value="moderate">Moderate (₹₹) - ₹15,000-40,000/day</SelectItem>
                <SelectItem value="luxury">Luxury (₹₹₹) - ₹40,000+/day</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Travel Mode */}
          <div className="space-y-2">
            <Label htmlFor="travelMode">Travel Pace</Label>
            <Select value={travelMode} onValueChange={setTravelMode}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relaxed">Relaxed - Take it easy</SelectItem>
                <SelectItem value="balanced">Balanced - Mix of activities</SelectItem>
                <SelectItem value="packed">Packed - See everything</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Interests */}
          <div className="space-y-3">
            <Label>Travel Interests</Label>
            <div className="grid grid-cols-2 gap-3">
              {interestOptions.map(option => (
                <div key={option.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={option.id}
                    checked={interests.includes(option.id)}
                    onCheckedChange={() => handleInterestToggle(option.id)}
                  />
                  <Label 
                    htmlFor={option.id} 
                    className="text-sm font-normal cursor-pointer"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full"
            disabled={isLoading || !source || !destination || !budget || interests.length === 0}
          >
            {isLoading ? (
              <>
                <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                Generating Your Itinerary...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Itinerary
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
