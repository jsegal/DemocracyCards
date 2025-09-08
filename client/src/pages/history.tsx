import { useState, useEffect } from "react";
import { Calendar, Clock, Trophy, Users, Scale, Heart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AppLayout } from "@/components/AppLayout";
import { getTodaysHistoryEvent, getRandomHistoryEvent, getEventsByCategory, type DemocracyEvent } from "@/data/democracyHistory";
import noEventImage from "@assets/image_1757195555408.png";

const categoryIcons = {
  voting_rights: <Scale className="w-4 h-4" />,
  civil_rights: <Users className="w-4 h-4" />,
  womens_rights: <Heart className="w-4 h-4" />,
  labor_rights: <Users className="w-4 h-4" />,
  constitutional: <Scale className="w-4 h-4" />,
  international: <Trophy className="w-4 h-4" />,
  founding: <Trophy className="w-4 h-4" />,
  human_rights: <Heart className="w-4 h-4" />,
  indigenous_rights: <Users className="w-4 h-4" />,
  lgbtq_rights: <Heart className="w-4 h-4" />,
  disability_rights: <Users className="w-4 h-4" />,
  reproductive_rights: <Heart className="w-4 h-4" />,
  criminal_justice: <Scale className="w-4 h-4" />,
  representation: <Users className="w-4 h-4" />,
  anti_corruption: <Scale className="w-4 h-4" />,
  democratic_reform: <Trophy className="w-4 h-4" />
};

const categoryColors = {
  voting_rights: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  civil_rights: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  womens_rights: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
  labor_rights: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  constitutional: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  international: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
  founding: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  human_rights: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  indigenous_rights: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  lgbtq_rights: "bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-200",
  disability_rights: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200",
  reproductive_rights: "bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200",
  criminal_justice: "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200",
  representation: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200",
  anti_corruption: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200",
  democratic_reform: "bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-200"
};

const categoryLabels = {
  voting_rights: "Voting Rights",
  civil_rights: "Civil Rights",
  womens_rights: "Women's Rights",
  labor_rights: "Labor Rights",
  constitutional: "Constitutional",
  international: "International",
  founding: "Founding",
  human_rights: "Human Rights",
  indigenous_rights: "Indigenous Rights",
  lgbtq_rights: "LGBTQ+ Rights",
  disability_rights: "Disability Rights",
  reproductive_rights: "Reproductive Rights",
  criminal_justice: "Criminal Justice",
  representation: "Representation",
  anti_corruption: "Anti-Corruption",
  democratic_reform: "Democratic Reform"
};

function formatDate(month: number, day: number, year: number): string {
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', { 
    month: 'long', 
    day: 'numeric',
    year: 'numeric'
  });
}

function EventCard({ event, isToday = false }: { event: DemocracyEvent; isToday?: boolean }) {
  return (
    <Card className={`transition-all duration-200 hover:shadow-lg ${isToday ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <CardDescription>
              {formatDate(event.month, event.day, event.year)}
              {isToday && <span className="ml-2 text-blue-600 dark:text-blue-400 font-medium">(Today!)</span>}
            </CardDescription>
          </div>
          <Badge className={categoryColors[event.category]}>
            <span className="flex items-center space-x-1">
              {categoryIcons[event.category]}
              <span>{categoryLabels[event.category]}</span>
            </span>
          </Badge>
        </div>
        <CardTitle className="text-lg leading-tight">{event.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground leading-relaxed">{event.description}</p>
      </CardContent>
    </Card>
  );
}

export default function History() {
  const [todaysEvent, setTodaysEvent] = useState<DemocracyEvent | null>(null);
  const [randomEvent, setRandomEvent] = useState<DemocracyEvent | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<DemocracyEvent['category'] | 'all'>('all');
  const [categoryEvents, setCategoryEvents] = useState<DemocracyEvent[]>([]);

  useEffect(() => {
    const today = getTodaysHistoryEvent();
    setTodaysEvent(today);
    
    const random = getRandomHistoryEvent();
    setRandomEvent(random);
  }, []);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setCategoryEvents([]);
    } else {
      const events = getEventsByCategory(selectedCategory);
      setCategoryEvents(events.slice(0, 6)); // Show first 6 events
    }
  }, [selectedCategory]);

  const getNewRandomEvent = () => {
    const random = getRandomHistoryEvent();
    setRandomEvent(random);
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-8 p-6">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <h1 className="text-3xl font-bold text-foreground font-serif">Today In Democracy Wins</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the historic victories that shaped democracy and continue to inspire our fight for freedom and equality.
          </p>
        </div>

        {/* Today's Event */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center space-x-2">
            <Trophy className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            <span>On This Day</span>
          </h2>
          
          {todaysEvent ? (
            <EventCard event={todaysEvent} isToday={true} />
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <img 
                  src={noEventImage} 
                  alt="Check Back Tomorrow - No Recorded Democracy Win for Today. History is still being written. You are the author today! Progress is possible because people like you keep showing up."
                  className="w-full max-w-sm mx-auto rounded-lg"
                />
              </CardContent>
            </Card>
          )}
        </section>

        {/* Random Historical Event */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-foreground flex items-center space-x-2">
              <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              <span>Democracy Victory Spotlight</span>
            </h2>
            <Button 
              variant="outline" 
              size="sm"
              onClick={getNewRandomEvent}
              data-testid="button-new-random"
            >
              Show Another
            </Button>
          </div>
          
          {randomEvent && <EventCard event={randomEvent} />}
        </section>

        {/* Category Browser */}
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center space-x-2">
            <Scale className="w-6 h-6 text-green-600 dark:text-green-400" />
            <span>Explore by Category</span>
          </h2>
          
          <div className="flex flex-wrap gap-2 mb-6">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
              data-testid="button-category-all"
            >
              All Categories
            </Button>
            {Object.entries(categoryLabels).map(([key, label]) => (
              <Button
                key={key}
                variant={selectedCategory === key ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(key as DemocracyEvent['category'])}
                data-testid={`button-category-${key}`}
                className="flex items-center space-x-1"
              >
                {categoryIcons[key as DemocracyEvent['category']]}
                <span>{label}</span>
              </Button>
            ))}
          </div>

          {selectedCategory !== 'all' && categoryEvents.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              {categoryEvents.map((event, index) => (
                <EventCard key={`${event.month}-${event.day}-${event.year}-${index}`} event={event} />
              ))}
            </div>
          )}

          {selectedCategory !== 'all' && categoryEvents.length === 0 && (
            <Card>
              <CardContent className="py-8 text-center">
                <p className="text-muted-foreground">No events found in this category.</p>
              </CardContent>
            </Card>
          )}
        </section>

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-xl p-8 text-center">
          <Trophy className="w-12 h-12 text-yellow-600 dark:text-yellow-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Every Day is Democracy Day
          </h3>
          <p className="text-muted-foreground mb-4 max-w-2xl mx-auto">
            These historic victories remind us that progress is possible when people take action. 
            What will you do today to strengthen democracy?
          </p>
          <p className="text-sm text-muted-foreground italic">
            "Democracy is not a spectator sport." - Marian Wright Edelman
          </p>
        </section>

      </div>
    </AppLayout>
  );
}