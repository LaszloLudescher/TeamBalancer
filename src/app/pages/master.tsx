import { useState } from "react";
import { useNavigate } from "react-router";
import { TeamBalancerLogo } from "../components/team-balancer-logo";
import { Button } from "../components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { mockMatches } from "../data/mock-data";
import { Edit2, Trash2, Plus, ChevronLeft, ChevronRight, Home, BarChart3 } from "lucide-react";

const ITEMS_PER_PAGE = 5;

export default function MasterPage() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(mockMatches.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentMatches = mockMatches.slice(startIndex, endIndex);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { 
      month: "short", 
      day: "numeric", 
      year: "numeric" 
    });
  };

  const handleEdit = (id: string) => {
    alert(`Edit functionality for match ${id} would be implemented here`);
  };

  const handleDelete = (id: string) => {
    alert(`Delete functionality for match ${id} would be implemented here`);
  };

  const handleAddMatch = () => {
    alert("Add match functionality would be implemented here");
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header with logo and navigation */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-6">
            <TeamBalancerLogo iconSize={60} showTagline={false} layout="horizontal" />
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="border-2 border-[#0799ba] text-[#0799ba] hover:bg-[#0799ba]/10"
              onClick={() => navigate("/statistics")}
            >
              <BarChart3 className="mr-2 size-4" />
              Statistics
            </Button>
            
            <Button
              variant="outline"
              className="border-2 border-[#8ec1b8] text-[#006895] hover:bg-[#8ec1b8]/10"
              onClick={() => navigate("/")}
            >
              <Home className="mr-2 size-4" />
              Home
            </Button>
          </div>
        </div>

        {/* Subtitle */}
        <div className="mb-8">
          <p className="text-lg text-muted-foreground">
            Track and manage your volleyball matches
          </p>
        </div>

        {/* Main content card */}
        <Card className="shadow-lg">
          <CardHeader className="border-b border-border">
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl text-[#006895]">
                Recent Matches
              </CardTitle>
              
              {/* Add Match button with emphasis */}
              <Button
                className="bg-[#006895] hover:bg-[#005177] text-white transition-all duration-300"
                onClick={handleAddMatch}
              >
                <Plus className="mr-2 size-4" />
                Add Match
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            {/* Table with rhythm and repetition */}
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>
                    Date
                  </TableHead>
                  <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>
                    Final Score
                  </TableHead>
                  <TableHead className="text-[#006895]" style={{ fontWeight: 600 }}>
                    Winner
                  </TableHead>
                  <TableHead className="text-[#006895] text-right" style={{ fontWeight: 600 }}>
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentMatches.map((match, index) => (
                  <TableRow 
                    key={match.id}
                    className="cursor-pointer hover:bg-[#0799ba]/5 transition-colors duration-200"
                    onClick={() => navigate(`/matches/${match.id}`)}
                    style={{
                      backgroundColor: index % 2 === 0 ? "transparent" : "rgba(142, 193, 184, 0.03)"
                    }}
                  >
                    <TableCell className="py-4">
                      <div className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-[#1fa5b0]" />
                        <span>{formatDate(match.date)}</span>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <span className="inline-flex items-center gap-3">
                        <span className={match.winner === "Team A" ? "font-semibold text-[#006895]" : ""}>
                          Team A: {match.scoreA}
                        </span>
                        <span className="text-muted-foreground">vs</span>
                        <span className={match.winner === "Team B" ? "font-semibold text-[#006895]" : ""}>
                          Team B: {match.scoreB}
                        </span>
                      </span>
                    </TableCell>
                    <TableCell className="py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#8ec1b8]/20 text-[#006895]" style={{ fontWeight: 500 }}>
                        {match.winner}
                      </span>
                    </TableCell>
                    <TableCell className="py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[#0799ba] hover:text-[#006895] hover:bg-[#0799ba]/10"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEdit(match.id);
                          }}
                        >
                          <Edit2 className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:bg-destructive/10"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(match.id);
                          }}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* Pagination controls */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-muted/30">
              <p className="text-sm text-muted-foreground">
                Showing {startIndex + 1}-{Math.min(endIndex, mockMatches.length)} of {mockMatches.length} matches
              </p>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  className="border-[#0799ba] text-[#0799ba] hover:bg-[#0799ba]/10 disabled:opacity-50"
                >
                  <ChevronLeft className="size-4 mr-1" />
                  Previous
                </Button>
                
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className={
                        currentPage === page
                          ? "bg-[#006895] text-white hover:bg-[#005177]"
                          : "border-[#0799ba] text-[#0799ba] hover:bg-[#0799ba]/10"
                      }
                    >
                      {page}
                    </Button>
                  ))}
                </div>
                
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  className="border-[#0799ba] text-[#0799ba] hover:bg-[#0799ba]/10 disabled:opacity-50"
                >
                  Next
                  <ChevronRight className="size-4 ml-1" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}