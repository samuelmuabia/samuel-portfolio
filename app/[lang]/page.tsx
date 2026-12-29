import { getDictionary } from '@/lib/dictionaries';
import Hero from '@/components/Hero';
import Highlights from '@/components/Highlights';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import Contact from '@/components/Contact';

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang === 'de' ? 'de' : 'en');

  return (
    <>
      <Hero dict={dict} />
      <Highlights dict={dict} />
      <Skills dict={dict} />
      <Experience dict={dict} />
      <Projects dict={dict} />
      <Education dict={dict} />
      <Contact dict={dict} />
    </>
  );
}
