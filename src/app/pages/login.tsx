import { useState } from "react";
import { useNavigate } from "react-router";
import { TeamBalancerLogo } from "../components/team-balancer-logo";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - navigate to matches
    navigate("/matches");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      {/* Centered minimalist card with white space */}
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-4 flex flex-col items-center pb-8">
          {/* Logo for brand recognition */}
          <TeamBalancerLogo iconSize={70} showTagline={false} layout="horizontal" />
          
          {/* Hierarchy: Title emphasized over description */}
          <div className="text-center space-y-2 pt-4">
            <CardTitle className="text-3xl text-[#006895]">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-base">
              Sign in to your TeamBalancer account
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Form fields with rhythm and repetition */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-input-background border-border focus:ring-2 focus:ring-[#006895]"
                required
              />
            </div>

            {/* Hierarchy: Login button emphasized, forgot password de-emphasized */}
            <div className="space-y-4">
              <Button 
                type="submit"
                className="w-full bg-[#006895] hover:bg-[#005177] text-white py-6 transition-all duration-300"
                size="lg"
              >
                Sign In
              </Button>

              <button
                type="button"
                className="text-sm text-[#0799ba] hover:text-[#006895] transition-colors w-full text-center"
                onClick={() => alert("Password reset functionality would be implemented here")}
              >
                Forgot your password?
              </button>
            </div>
          </form>

          {/* Secondary action with contrast */}
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-center text-sm text-muted-foreground mb-3">
              Don't have an account?
            </p>
            <Button
              variant="outline"
              className="w-full border-2 border-[#0799ba] text-[#0799ba] hover:bg-[#0799ba]/10 transition-all duration-300"
              onClick={() => navigate("/register")}
            >
              Create Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}