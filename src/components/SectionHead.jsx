import Build from './Build.jsx';

// Eyebrow plus two-tone headline, as used by every section.
export default function SectionHead({ eyebrow, lead, accent }) {
  return (
    <div>
      {eyebrow && (
        <Build className="inline-block">
          <p className="eyebrow">{eyebrow}</p>
        </Build>
      )}
      <Build className={eyebrow ? 'mt-2' : ''}>
        <h2 className="headline">
          {lead}
          {accent && (
            <>
              <br />
              <span className="text-red">{accent}</span>
            </>
          )}
        </h2>
      </Build>
    </div>
  );
}