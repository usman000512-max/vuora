/** Next.js mounts this again for every page, so the curtain lifts each time a page opens. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="curtain" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
      {children}
    </>
  );
}
