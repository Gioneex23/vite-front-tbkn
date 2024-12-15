import { Link } from "react-router-dom";

export default function Error() {
  return (
    <>
      <div className="flex justify-center items-center h-screen bg-main-black">
        <Link to="/" className="text-main-yellow font-bold">
          <h1 className="text-5xl text-main-yellow font-bold">Error 404</h1>
        </Link>
      </div>
    </>
  );
}
