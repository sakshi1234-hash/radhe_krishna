import { useLenis } from '@/hooks/useLenis';
import AntigravityChapter from '@/components/AntigravityChapter';

export default function App() {
  useLenis();

  return (
    <main>
      <AntigravityChapter />
    </main>
  );
}
