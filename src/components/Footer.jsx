import { person } from '../data.js';
import Build from './Build.jsx';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-panel">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6 pb-20 text-sm text-ash">
        <Build as="span">
          <span>&copy; {person.first} {person.last}. All rights reserved.</span>
        </Build>
        <div className="flex flex-wrap gap-5">
          <Build as="span">
            <a href={person.linkedin} target="_blank" rel="noreferrer" className="hover:text-bone">LinkedIn</a>
          </Build>
          <Build as="span">
            <a href={person.cv} target="_blank" rel="noreferrer" className="hover:text-bone">My CV</a>
          </Build>
          <Build as="span">
            <a href={`mailto:${person.email}`} className="hover:text-bone">{person.email}</a>
          </Build>
        </div>
      </div>
    </footer>
  );
}