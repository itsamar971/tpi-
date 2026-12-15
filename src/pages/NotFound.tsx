import { PageHero } from '@/components/layout/PageHero';
import { TLink } from '@/components/layout/PageTransition';
import { Arrow, Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="Page not found" intro="The page you’re looking for doesn’t exist or has moved." iso="clipboard" crumbs={[{ label: 'Home', to: '/' }, { label: 'Not found' }]}>
      <Button asChild size="lg" className="mt-8">
        <TLink to="/">
          Back to home <Arrow />
        </TLink>
      </Button>
    </PageHero>
  );
}
