'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Loader2, AlertTriangle } from 'lucide-react';
import { portfolioSuggestion, type PortfolioSuggestionOutput } from '@/ai/flows/portfolio-suggestion';
import { useToast } from '@/hooks/use-toast';

export default function AiAssistantClient() {
  const [portfolioContent, setPortfolioContent] = useState('');
  const [suggestions, setSuggestions] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!portfolioContent.trim()) {
      setError('Please enter your portfolio content.');
      toast({
        title: 'Input Required',
        description: 'Portfolio content cannot be empty.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuggestions(null);

    try {
      const result: PortfolioSuggestionOutput = await portfolioSuggestion({ portfolioContent });
      setSuggestions(result.suggestions);
      toast({
        title: 'Suggestions Ready!',
        description: 'AI has provided feedback on your portfolio content.',
      });
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
      setError(errorMessage);
      toast({
        title: 'Error Generating Suggestions',
        description: errorMessage,
        variant: 'destructive',
      });
      console.error("AI Suggestion Error:", e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-xl">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb className="h-8 w-8 text-primary" />
          <CardTitle className="text-2xl md:text-3xl text-primary">AI Portfolio Assistant</CardTitle>
        </div>
        <CardDescription>
          Paste your current portfolio description, project details, or any text you&apos;d like to improve. Our AI will provide suggestions to enhance its presentation.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Enter your portfolio content here..."
            value={portfolioContent}
            onChange={(e) => setPortfolioContent(e.target.value)}
            rows={10}
            className="resize-none focus:ring-accent focus:border-accent"
            disabled={isLoading}
          />
          {error && (
            <p className="text-sm text-destructive flex items-center gap-1"><AlertTriangle className="h-4 w-4" /> {error}</p>
          )}
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Get AI Suggestions'
            )}
          </Button>
        </CardFooter>
      </form>
      {suggestions && (
        <div className="p-6 border-t">
          <h3 className="text-xl font-semibold text-foreground mb-3">AI Suggestions:</h3>
          <div className="p-4 bg-secondary/50 rounded-md whitespace-pre-wrap text-sm text-foreground/90 leading-relaxed">
            {suggestions}
          </div>
        </div>
      )}
    </Card>
  );
}
