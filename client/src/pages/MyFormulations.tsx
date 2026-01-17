import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Beaker, Plus, Loader2, FileText, CheckCircle2, Clock, XCircle, Eye } from 'lucide-react';
import { useLocation } from 'wouter';

export default function MyFormulations() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  
  const { data: formulations = [], isLoading } = trpc.b2b.getMyFormulations.useQuery();
  const utils = trpc.useUtils();

  const submitForReviewMutation = trpc.b2b.submitFormulationForReview.useMutation({
    onSuccess: () => {
      toast.success('Formulation submitted for pharmacist review');
      utils.b2b.getMyFormulations.invalidate();
    },
    onError: (error) => {
      toast.error('Failed to submit formulation', {
        description: error.message,
      });
    },
  });

  const deleteMutation = trpc.b2b.deleteFormulation.useMutation({
    onSuccess: () => {
      toast.success('Formulation deleted');
      utils.b2b.getMyFormulations.invalidate();
    },
    onError: (error) => {
      toast.error('Failed to delete formulation', {
        description: error.message,
      });
    },
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 max-w-md text-center">
          <h2 className="text-2xl font-display mb-4">Authentication Required</h2>
          <Button onClick={() => window.location.href = '/api/oauth/login'}>
            Sign In
          </Button>
        </Card>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "destructive" | "outline", icon: any, label: string }> = {
      draft: { variant: "secondary", icon: FileText, label: "Draft" },
      pending_review: { variant: "default", icon: Clock, label: "Pending Review" },
      approved: { variant: "outline", icon: CheckCircle2, label: "Approved" },
      rejected: { variant: "destructive", icon: XCircle, label: "Rejected" },
    };

    const config = variants[status] || variants.draft;
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <Icon className="w-3 h-3" />
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Beaker className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-3xl text-foreground">My Formulations</h1>
              <p className="text-muted-foreground">Manage your custom cosmetic formulas</p>
            </div>
          </div>
          <Button onClick={() => setLocation('/b2b/formulations/new')}>
            <Plus className="w-4 h-4 mr-2" />
            New Formulation
          </Button>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : formulations.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
              <Beaker className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="font-display text-2xl mb-2">No Formulations Yet</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Create your first custom formulation using our ingredient library and formulation builder.
            </p>
            <Button onClick={() => setLocation('/b2b/formulations/new')}>
              <Plus className="w-4 h-4 mr-2" />
              Create First Formulation
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {formulations.map((formulation) => (
              <Card key={formulation.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-display text-lg mb-1">{formulation.name}</h3>
                    <p className="text-sm text-muted-foreground capitalize">
                      {formulation.productType.replace('_', ' ')}
                    </p>
                  </div>
                  {getStatusBadge(formulation.status)}
                </div>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Ingredients</span>
                    <span className="font-medium">
                      {Array.isArray(formulation.ingredients) ? formulation.ingredients.length : 0}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total %</span>
                    <span className="font-medium">{formulation.totalPercentage}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Target Country</span>
                    <span className="font-medium text-xs">{formulation.targetCountry}</span>
                  </div>
                  {formulation.phLevel && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">pH Level</span>
                      <span className="font-medium">{formulation.phLevel}</span>
                    </div>
                  )}
                </div>

                {formulation.reviewNotes && (
                  <div className="bg-muted rounded-lg p-3 mb-4">
                    <p className="text-xs font-medium mb-1">Review Notes</p>
                    <p className="text-xs text-muted-foreground">{formulation.reviewNotes}</p>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => setLocation(`/b2b/formulations/${formulation.id}`)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>

                  {formulation.status === 'draft' && (
                    <>
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => submitForReviewMutation.mutate({ id: formulation.id })}
                        disabled={submitForReviewMutation.isPending}
                      >
                        {submitForReviewMutation.isPending ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          'Submit'
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this formulation?')) {
                            deleteMutation.mutate({ id: formulation.id });
                          }
                        }}
                        disabled={deleteMutation.isPending}
                      >
                        {deleteMutation.isPending ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <XCircle className="w-4 h-4 text-destructive" />
                        )}
                      </Button>
                    </>
                  )}
                </div>

                <p className="text-xs text-muted-foreground mt-3">
                  Created {new Date(formulation.createdAt).toLocaleDateString()}
                </p>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
