import Link from "next/link";
import { buttonStyles, container } from "@/components/Section";

export default function NotFound() {
  return (
    <div className={`${container} py-28 lg:py-40`}>
      <h1 className="text-[2.5rem] font-semibold leading-tight tracking-tight sm:text-[3.25rem]">
        We can’t find that page
      </h1>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-mist">
        The address may have changed or been mistyped. Everything we offer is on the homepage.
      </p>
      <Link href="/" className={`${buttonStyles.primary} mt-8`}>
        Go to the homepage
      </Link>
    </div>
  );
}
