/** Shown for addresses that don't exist. */
export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-1 flex-col justify-center gap-4 px-6 py-24">
      <h1 className="text-4xl font-bold text-[#062c43]">Page not found</h1>
      <p className="text-lg text-slate-600">
        This page doesn&apos;t exist. Everything about Tideveda is on our home
        page.
      </p>
      <a
        href="/"
        className="w-fit rounded-full bg-[#d9532f] px-6 py-3 font-bold text-white"
      >
        Go to the home page
      </a>
    </main>
  );
}
