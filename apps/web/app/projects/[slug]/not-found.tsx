import { AlertTriangle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <AlertTriangle className="mb-6 h-24 w-24 text-yellow-500" />
      <h1 className="mb-4 text-4xl font-bold">Project Not Found</h1>
      <p className="mb-8 text-lg text-muted-foreground">
        Sorry, the project you're looking for doesn't exist or has been removed.
      </p>
      <div className="flex gap-4">
        <Link href="/projects">
          <Button variant="default">
            <ArrowLeft className="mr-2 h-4 w-4" />
            View All Projects
          </Button>
        </Link>
        <Link href="/">
          <Button variant="outline">Go Home</Button>
        </Link>
      </div>
    </div>
  );
}
