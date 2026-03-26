import { useState } from "react";
import { useNavigate } from "react-router";
import { TeamBalancerLogo } from "../components/team-balancer-logo";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock registration - navigate to matches
    navigate("/matches");
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      {/* Centered minimalist card */}
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-4 flex flex-col items-center pb-8">
          <TeamBalancerLogo iconSize={70} showTagline={false} layout="horizontal" />
          
          <div className="text-center space-y-2 pt-4">
            <CardTitle className="text-3xl text-[#006895]">
              Join TeamBalancer
            </CardTitle>
            <CardDescription className="text-base">
              Create your account to start balancing teams
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleRegister} className="space-y-5">
            {/* Form fields with consistent rhythm */}
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="bg-input-background border-border focus:ring-2 focus:ring-[#006895]"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="bg-input-background border-border focus:ring-2 focus:ring-[#006895]"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => handleChange("password", e.target.value)}
                className="bg-input-background border-border focus:ring-2 focus:ring-[#006895]"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => handleChange("confirmPassword", e.target.value)}
                className="bg-input-background border-border focus:ring-2 focus:ring-[#006895]"
                required
              />
            </div>

            {/* Primary action with emphasis */}
            <Button 
              type="submit"
              className="w-full bg-[#006895] hover:bg-[#005177] text-white py-6 mt-6 transition-all duration-300"
              size="lg"
            >
              Create Account
            </Button>
          </form>

          {/* Secondary navigation */}
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-center text-sm text-muted-foreground mb-3">
              Already have an account?
            </p>
            <Button
              variant="outline"
              className="w-full border-2 border-[#0799ba] text-[#0799ba] hover:bg-[#0799ba]/10 transition-all duration-300"
              onClick={() => navigate("/login")}
            >
              Sign In
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}