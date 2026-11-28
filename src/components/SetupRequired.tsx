// Production builds without Supabase settings show this instead of the site
// (never demo data or a simulated admin).
export default function SetupRequired() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory px-6 text-graphite">
      <div className="card-elegant max-w-lg p-8 text-center sm:p-10">
        <h1 className="font-display text-3xl text-graphite">
          This website isn&apos;t connected to its database yet.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-graphite/70">
          Site owner: add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your
          hosting environment variables, then redeploy.
        </p>
      </div>
    </div>
  );
}
