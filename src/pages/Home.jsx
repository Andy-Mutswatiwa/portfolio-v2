import PageHero from '../components/PageHero.jsx';
import { heroStats, person } from '../data.js';
import { href } from '../router.js';
import ContactCta from '../sections/ContactCta.jsx';
import Explore from '../sections/Explore.jsx';
import Recognition from '../sections/Recognition.jsx';
import Story from '../sections/Story.jsx';
import Work from '../sections/Work.jsx';

export default function Home() {
  return (
    <>
      <PageHero
        tall
        photo
        word="Portfolio"
        script="Hello, I am"
        title={`${person.first} ${person.last}`}
        role={person.role}
        intro={person.intro}
        actions={[
          { label: 'See my projects', href: href('/collaborations'), primary: true },
          { label: 'Get in touch', href: href('/contact') },
        ]}
        stats={heroStats}
      />
      <Explore />
      <Work />
      <Recognition />
      <Story />
      <ContactCta />
    </>
  );
}