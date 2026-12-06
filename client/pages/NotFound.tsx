import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <h1 className="font-display text-[40px] leading-[48px] text-ink">
        Page not found
      </h1>
      <p className="mt-4 font-body text-[17px] leading-[30px] text-umber">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="mt-6 font-body text-[17px] leading-[30px] text-umber underline underline-offset-4 transition-colors hover:text-oxblood"
      >
        Return home
      </Link>
    </section>
  );
};

export default NotFound;
