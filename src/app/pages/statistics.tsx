import { useNavigate } from "react-router";
import { useState } from "react";
import { TeamBalancerLogo } from "../components/team-balancer-logo";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { mockMatches } from "../data/mock-data";
import { ArrowLeft, Trophy, Users, TrendingUp, Target, BarChart3, Calendar, Table2, PieChart as PieChartIcon, Star, Zap } from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Helper component for star ratings
const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`size-4 ${
            star <= rating
              ? "fill-[#0799ba] text-[#0799ba]"
              : "fill-none text-gray-300"
          }`}
        />
      ))}
    </div>
  );
};

// Helper function to get match quality rating (1-5 stars)
const getMatchQualityRating = (skillDiff: number): number => {
  if (skillDiff <= 3) return 5;
  if (skillDiff <= 6) return 4;
  if (skillDiff <= 10) return 3;
  if (skillDiff <= 15) return 2;
  return 1;
};

// Helper function to get player class/tier
const getPlayerTier = (gamesPlayed: number): { tier: string; color: string } => {
  if (gamesPlayed >= 8) return { tier: "Elite", color: "#006895" };
  if (gamesPlayed >= 6) return { tier: "Veteran", color: "#0799ba" };
  if (gamesPlayed >= 4) return { tier: "Regular", color: "#1fa5b0" };
  if (gamesPlayed >= 2) return { tier: "Active", color: "#8ec1b8" };
  return { tier: "Rookie", color: "#dfdcd3" };
};

export default function StatisticsPage() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<"visual" | "tabular">("visual");

  // Calculate statistics
  const totalMatches = mockMatches.length;
  const teamAWins = mockMatches.filter(m => m.winner === "Team A").length;
  const teamBWins = mockMatches.filter(m => m.winner === "Team B").length;
  
  const avgScoreA = Math.round(mockMatches.reduce((sum, m) => sum + m.scoreA, 0) / totalMatches);
  const avgScoreB = Math.round(mockMatches.reduce((sum, m) => sum + m.scoreB, 0) / totalMatches);
  
  const avgSkillDiff = Math.round(
    mockMatches.reduce((sum, m) => sum + Math.abs(m.teamA.totalSkill - m.teamB.totalSkill), 0) / totalMatches
  );

  // Win rate data for pie chart
  const winRateData = [
    { name: "Team A Wins", value: teamAWins, color: "#006895" },
    { name: "Team B Wins", value: teamBWins, color: "#0799ba" },
  ];

  // Score distribution for bar chart
  const scoreDistribution = mockMatches.map((match, index) => ({
    name: `Match ${index + 1}`,
    "Team A": match.scoreA,
    "Team B": match.scoreB,
  }));

  // Skill balance over time
  const skillBalanceData = mockMatches.map((match, index) => ({
    name: `M${index + 1}`,
    differential: Math.abs(match.teamA.totalSkill - match.teamB.totalSkill),
    teamASkill: match.teamA.totalSkill,
    teamBSkill: match.teamB.totalSkill,
  }));

  // Most balanced matches
  const balancedMatches = [...mockMatches]
    .sort((a, b) => 
      Math.abs(a.teamA.totalSkill - a.teamB.totalSkill) - 
      Math.abs(b.teamA.totalSkill - b.teamB.totalSkill)
    )
    .slice(0, 10);

  // Player participation count with detailed stats
  const playerParticipation = new Map<string, { games: number; wins: number; totalScore: number }>();
  mockMatches.forEach(match => {
    match.teamA.players.forEach(player => {
      const current = playerParticipation.get(player.name) || { games: 0, wins: 0, totalScore: 0 };
      current.games++;
      if (match.winner === "Team A") current.wins++;
      current.totalScore += match.scoreA;
      playerParticipation.set(player.name, current);
    });
    match.teamB.players.forEach(player => {
      const current = playerParticipation.get(player.name) || { games: 0, wins: 0, totalScore: 0 };
      current.games++;
      if (match.winner === "Team B") current.wins++;
      current.totalScore += match.scoreB;
      playerParticipation.set(player.name, current);
    });
  });

  const allPlayers = Array.from(playerParticipation.entries())
    .map(([name, stats]) => ({
      name,
      games: stats.games,
      wins: stats.wins,
      winRate: ((stats.wins / stats.games) * 100).toFixed(0),
      avgScore: Math.round(stats.totalScore / stats.games),
      tier: getPlayerTier(stats.games)
    }))
    .sort((a, b) => b.games - a.games);

  const topPlayers = allPlayers.slice(0, 8).map(p => ({ name: p.name, games: p.games }));

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { 
      month: "short", 
      day: "numeric",
      year: "numeric"
    });
  };

  const formatDateShort = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { 
      month: "short", 
      day: "numeric" 
    });
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-6">
            <TeamBalancerLogo iconSize={60} showTagline={false} layout="horizontal" />
          </div>
          
          <div className="flex gap-3">
            <Button
              className="bg-gradient-to-r from-[#006895] to-[#0799ba] hover:from-[#005177] hover:to-[#06859f] text-white border-0 shadow-lg"
              onClick={() => navigate("/synergy")}
            >
              <Zap className="mr-2 size-4" />
              Synergy Engine
            </Button>
            <Button
              variant="outline"
              className="border-2 border-[#0799ba] text-[#0799ba] hover:bg-[#0799ba]/10"
              onClick={() => navigate("/matches")}
            >
              <ArrowLeft className="mr-2 size-4" />
              Back to Matches
            </Button>
          </div>
        </div>

        {/* Page Title with Toggle */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl text-[#006895] mb-2" style={{ fontWeight: 700 }}>
              Match Statistics
            </h2>
            <p className="text-muted-foreground">
              Comprehensive analytics and insights from your match history
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="flex gap-2 p-1 bg-[#dfdcd3]/30 rounded-lg">
            <Button
              variant={viewMode === "visual" ? "default" : "ghost"}
              className={viewMode === "visual" 
                ? "bg-[#006895] hover:bg-[#005177] text-white" 
                : "hover:bg-[#8ec1b8]/20 text-[#006895]"}
              onClick={() => setViewMode("visual")}
            >
              <PieChartIcon className="mr-2 size-4" />
              Visual
            </Button>
            <Button
              variant={viewMode === "tabular" ? "default" : "ghost"}
              className={viewMode === "tabular" 
                ? "bg-[#006895] hover:bg-[#005177] text-white" 
                : "hover:bg-[#8ec1b8]/20 text-[#006895]"}
              onClick={() => setViewMode("tabular")}
            >
              <Table2 className="mr-2 size-4" />
              Tabular
            </Button>
          </div>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <Card className="shadow-lg border-t-4 border-t-[#006895]">
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <Calendar className="size-4" />
                Total Matches
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl text-[#006895]" style={{ fontWeight: 700 }}>
                {totalMatches}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-t-4 border-t-[#0799ba]">
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <Trophy className="size-4" />
                Team A Win Rate
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl text-[#0799ba]" style={{ fontWeight: 700 }}>
                {((teamAWins / totalMatches) * 100).toFixed(0)}%
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-t-4 border-t-[#1fa5b0]">
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <Target className="size-4" />
                Avg Score Diff
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl text-[#1fa5b0]" style={{ fontWeight: 700 }}>
                {Math.round(
                  mockMatches.reduce((sum, m) => sum + Math.abs(m.scoreA - m.scoreB), 0) / totalMatches
                )}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-t-4 border-t-[#8ec1b8]">
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <TrendingUp className="size-4" />
                Avg Skill Balance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl text-[#8ec1b8]" style={{ fontWeight: 700 }}>
                {avgSkillDiff} pts
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Conditional Rendering: Visual View */}
        {viewMode === "visual" && (
          <>
            {/* Charts Row 1 */}
            <div className="grid grid-cols-2 gap-8 mb-8">
              {/* Win Distribution Pie Chart */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-[#006895] flex items-center gap-2">
                    <PieChartIcon className="size-5" />
                    Win Distribution
                  </CardTitle>
                  <CardDescription>
                    Overall win rates by team
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={winRateData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value, percent }) => 
                          `${name}: ${value} (${(percent * 100).toFixed(0)}%)`
                        }
                        outerRadius={100}
                        dataKey="value"
                      >
                        {winRateData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Score Distribution Bar Chart */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-[#006895] flex items-center gap-2">
                    <BarChart3 className="size-5" />
                    Score Distribution
                  </CardTitle>
                  <CardDescription>
                    Final scores across all matches
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={scoreDistribution}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#dfdcd3" />
                      <XAxis dataKey="name" stroke="#006895" />
                      <YAxis stroke="#006895" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#fff', 
                          border: '2px solid #8ec1b8',
                          borderRadius: '8px'
                        }}
                      />
                      <Legend />
                      <Bar dataKey="Team A" fill="#006895" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="Team B" fill="##0799ba" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-2 gap-8 mb-8">
              {/* Skill Balance Over Time */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-[#006895] flex items-center gap-2">
                    <TrendingUp className="size-5" />
                    Skill Balance Trend
                  </CardTitle>
                  <CardDescription>
                    Team skill differential across matches
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={skillBalanceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#dfdcd3" />
                      <XAxis dataKey="name" stroke="#006895" />
                      <YAxis stroke="#006895" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#fff', 
                          border: '2px solid #8ec1b8',
                          borderRadius: '8px'
                        }}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="differential" 
                        stroke="#1fa5b0" 
                        strokeWidth={3}
                        name="Skill Differential"
                        dot={{ fill: '#1fa5b0', r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Player Participation */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-[#006895] flex items-center gap-2">
                    <Users className="size-5" />
                    Top Player Participation
                  </CardTitle>
                  <CardDescription>
                    Most active players by games played
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={topPlayers} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#dfdcd3" />
                      <XAxis type="number" stroke="#006895" />
                      <YAxis dataKey="name" type="category" stroke="#006895" width={100} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#fff', 
                          border: '2px solid #8ec1b8',
                          borderRadius: '8px'
                        }}
                      />
                      <Bar dataKey="games" fill="#0799ba" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {/* Conditional Rendering: Tabular View */}
        {viewMode === "tabular" && (
          <>
            {/* Player Statistics Table */}
            <Card className="shadow-lg mb-8">
              <CardHeader>
                <CardTitle className="text-xl text-[#006895] flex items-center gap-2">
                  <Users className="size-5" />
                  Player Performance Rankings
                </CardTitle>
                <CardDescription>
                  Complete player statistics with tier classification system
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-[#8ec1b8]/30">
                      <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>Rank</TableHead>
                      <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>Player Name</TableHead>
                      <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>Tier</TableHead>
                      <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>Games Played</TableHead>
                      <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>Wins</TableHead>
                      <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>Win Rate</TableHead>
                      <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>Avg Score</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allPlayers.map((player, index) => (
                      <TableRow 
                        key={player.name}
                        className="border-[#dfdcd3] hover:bg-[#8ec1b8]/5 transition-colors"
                      >
                        <TableCell className="font-semibold text-[#006895]">{index + 1}</TableCell>
                        <TableCell className="font-medium">{player.name}</TableCell>
                        <TableCell>
                          <span 
                            className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                            style={{ backgroundColor: player.tier.color }}
                          >
                            {player.tier.tier}
                          </span>
                        </TableCell>
                        <TableCell className="text-[#0799ba] font-semibold">{player.games}</TableCell>
                        <TableCell>{player.wins}</TableCell>
                        <TableCell>
                          <span className={`font-semibold ${
                            parseInt(player.winRate) >= 60 ? 'text-[#006895]' : 
                            parseInt(player.winRate) >= 40 ? 'text-[#0799ba]' : 
                            'text-muted-foreground'
                          }`}>
                            {player.winRate}%
                          </span>
                        </TableCell>
                        <TableCell>{player.avgScore}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Win Rate Comparison Table */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl text-[#006895] flex items-center gap-2">
                  <Trophy className="size-5" />
                  Team Win Statistics
                </CardTitle>
                <CardDescription>
                  Detailed breakdown of team performance across all matches
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-[#8ec1b8]/30">
                      <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>Team</TableHead>
                      <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>Total Wins</TableHead>
                      <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>Win Rate</TableHead>
                      <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>Avg Score</TableHead>
                      <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>Total Points</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="border-[#dfdcd3] bg-[#006895]/5">
                      <TableCell className="font-bold text-[#006895]">Team A</TableCell>
                      <TableCell className="font-semibold">{teamAWins}</TableCell>
                      <TableCell>
                        <span className="text-lg font-bold text-[#006895]">
                          {((teamAWins / totalMatches) * 100).toFixed(1)}%
                        </span>
                      </TableCell>
                      <TableCell>{avgScoreA}</TableCell>
                      <TableCell>{mockMatches.reduce((sum, m) => sum + m.scoreA, 0)}</TableCell>
                    </TableRow>
                    <TableRow className="border-[#dfdcd3] bg-[#0799ba]/5">
                      <TableCell className="font-bold text-[#0799ba]">Team B</TableCell>
                      <TableCell className="font-semibold">{teamBWins}</TableCell>
                      <TableCell>
                        <span className="text-lg font-bold text-[#0799ba]">
                          {((teamBWins / totalMatches) * 100).toFixed(1)}%
                        </span>
                      </TableCell>
                      <TableCell>{avgScoreB}</TableCell>
                      <TableCell>{mockMatches.reduce((sum, m) => sum + m.scoreB, 0)}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </>
        )}

        {/* Summary Insights */}
        <Card className="mt-8 shadow-lg bg-gradient-to-r from-[#006895]/5 via-[#0799ba]/5 to-[#8ec1b8]/5">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-[#006895]">
                <BarChart3 className="size-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg text-[#006895] mb-2" style={{ fontWeight: 600 }}>
                  Statistical Summary
                </h3>
                <p className="text-foreground/80 leading-relaxed">
                  Across <span className="font-semibold text-[#006895]">{totalMatches} matches</span>, 
                  Team A has won <span className="font-semibold text-[#006895]">{teamAWins} times</span> ({((teamAWins / totalMatches) * 100).toFixed(1)}%) 
                  while Team B has secured <span className="font-semibold text-[#0799ba]">{teamBWins} victories</span> ({((teamBWins / totalMatches) * 100).toFixed(1)}%).
                  The average skill differential is <span className="font-semibold text-[#1fa5b0]">{avgSkillDiff} points</span>, 
                  indicating generally well-balanced team formations. Player tiers range from{" "}
                  <span className="font-semibold text-[#006895]">Elite</span> (8+ games) to{" "}
                  <span className="font-semibold">Rookie</span> (1 game), with match quality rated from 1 to 5 stars.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}