import { useNavigate } from "react-router";
import { TeamBalancerLogo } from "../components/team-balancer-logo";
import { Button } from "../components/ui/button";

export default function PresentationPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 py-16">
      {/* Logo with proper proportion and typography */}
      <div className="mb-12 animate-in fade-in duration-700">
        <TeamBalancerLogo iconSize={140} showTagline={false} layout="vertical" />
      </div>

      {/* Tagline with secondary hierarchy */}
      <p className="text-2xl mb-8 text-[#0799ba]" style={{ fontWeight: 500 }}>
        Fair games, better rallies.
      </p>

      {/* Body copy with whitespace and rhythm */}
      <div className="max-w-2xl text-center mb-12 space-y-4">
        <p className="text-base leading-relaxed text-foreground/80">
          TeamBalancer is your intelligent volleyball match-balancing assistant. By analyzing 
          match results and player performance, our application creates perfectly balanced 
          teams for fair and competitive gameplay.
        </p>
        
        <p className="text-base leading-relaxed text-foreground/80">
          Track your games, monitor player statistics, and ensure every match is exciting 
          and evenly matched. Whether you're organizing beach volleyball tournaments or 
          casual weekend games, TeamBalancer takes the guesswork out of team formation.
        </p>
      </div>

      {/* Action buttons with contrast and emphasis */}
      <div className="flex gap-4 items-center">
        <Button 
          size="lg"
          className="bg-[#006895] hover:bg-[#005177] text-white px-8 py-6 text-lg transition-all duration-300"
          onClick={() => navigate("/login")}
        >
          Get Started
        </Button>
        <Button 
          size="lg"
          variant="outline"
          className="border-2 border-[#0799ba] text-[#0799ba] hover:bg-[#0799ba]/10 px-8 py-6 text-lg transition-all duration-300"
          onClick={() => navigate("/matches")}
        >
          View Matches
        </Button>
        <Button 
          size="lg"
          variant="outline"
          className="border-2 border-[#1fa5b0] text-[#1fa5b0] hover:bg-[#1fa5b0]/10 px-8 py-6 text-lg transition-all duration-300"
          onClick={() => navigate("/statistics")}
        >
          View Statistics
        </Button>
      </div>

      {/* Footer with subtle variety */}
      <div className="mt-16 text-sm text-muted-foreground">
        <p>Powered by intelligent match analytics</p>
      </div>
    </div>
  );
}