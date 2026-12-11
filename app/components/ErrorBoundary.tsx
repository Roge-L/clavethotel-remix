import { Link, isRouteErrorResponse, useRouteError } from "react-router";

export default function ErrorBoundary() {
  const error = useRouteError();

  let status = 500;
  let heading = "Something went wrong";
  let detail =
    "Our team has been notified. Try again in a moment, or head back home.";

  if (isRouteErrorResponse(error)) {
    status = error.status;
    if (status === 404) {
      heading = "Page not found";
      detail =
        "The page you're looking for doesn't exist or has moved. Try one of the links below.";
    } else {
      detail = error.statusText || detail;
    }
  } else if (error instanceof Error) {
    console.error(error);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-timber bg-wood p-4">
      <div className="w-full max-w-md text-center">
        <div className="space-y-6 rounded-lg bg-wheat-pale p-8 shadow-xl">
          <p className="font-mono text-sm tracking-widest text-timber-soft">
            ERROR {status}
          </p>
          <h1 className="font-display text-4xl text-timber">{heading}</h1>
          <p className="text-lg text-timber">{detail}</p>
          <nav aria-label="Helpful links">
            <ul className="flex flex-wrap justify-center gap-4 pt-2 text-timber">
              <li>
                <Link to="/book" className="underline hover:no-underline">
                  Rooms &amp; Rates
                </Link>
              </li>
              <li>
                <Link to="/dining" className="underline hover:no-underline">
                  Dining
                </Link>
              </li>
              <li>
                <Link to="/events" className="underline hover:no-underline">
                  Bar &amp; Events
                </Link>
              </li>
            </ul>
          </nav>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-block rounded-md bg-barn px-6 py-3 font-bold text-white hover:bg-barn-dark"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
