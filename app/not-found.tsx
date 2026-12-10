import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="not-found grid wrap">
      <p className="label">(404)</p>
      <h1 className="display pp__title">Not here.</h1>
      <Link className="link-under label" href="/">
        ← Back to the index
      </Link>
    </section>
  );
}
