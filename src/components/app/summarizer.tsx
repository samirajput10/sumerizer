'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { analyzeSentimentOfInputText } from '@/ai/flows/analyze-sentiment-of-input-text';
import { summarizeInputText } from '@/ai/flows/summarize-input-text';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import type { AnalyzeSentimentOfInputTextOutput } from '@/ai/flows/analyze-sentiment-of-input-text';
import { SentimentIndicator } from './sentiment-indicator';
import { Skeleton } from '../ui/skeleton';

const FormSchema = z.object({
  text: z.string().min(50, {
    message: 'Please enter at least 50 characters to analyze.',
  }).max(5000, {
    message: 'Text cannot exceed 5000 characters.',
  }),
});

type Sentiment = AnalyzeSentimentOfInputTextOutput['sentiment'];

export function Summarizer() {
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [sentiment, setSentiment] = useState<Sentiment | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      text: '',
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setSummary(null);
    setSentiment(null);

    try {
      const [summaryResult, sentimentResult] = await Promise.all([
        summarizeInputText({ text: data.text }),
        analyzeSentimentOfInputText(data.text),
      ]);
      setSummary(summaryResult.summary);
      setSentiment(sentimentResult.sentiment);
    } catch (error) {
      console.error('Analysis failed:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Something went wrong. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  const hasResult = summary || sentiment;

  return (
    <div className="w-full max-w-4xl space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
          Text Summarizer & Sentiment Analyzer
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Paste your text below to get a concise summary and find out its emotional tone.
        </p>
      </header>

      <Card className="shadow-lg">
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="text"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        placeholder="Paste your text here..."
                        className="min-h-[200px] resize-y text-base"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full sm:w-auto text-base py-6 px-8">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze Text'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {(isLoading || hasResult) && (
        <section className="space-y-8 animate-in fade-in duration-500">
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="text-2xl font-headline">Results</CardTitle>
                    <CardDescription>Here is the analysis of your text.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                    <div>
                        <h3 className="text-xl font-semibold mb-4 font-headline">Sentiment</h3>
                        {isLoading && !sentiment && <Skeleton className="h-12 w-48 rounded-full" />}
                        {sentiment && <SentimentIndicator sentiment={sentiment} />}
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-2 font-headline">Summary</h3>
                        {isLoading && !summary && (
                            <div className="space-y-3">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-4/5" />
                            </div>
                        )}
                        {summary && <p className="text-muted-foreground leading-relaxed text-base">{summary}</p>}
                    </div>
                </CardContent>
            </Card>
        </section>
      )}
    </div>
  );
}
