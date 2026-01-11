if (process.env.NODE_ENV === "production") {
  console.log = () => {};
  console.warn = () => {};
  console.error = () => {}; // optional but not recommended
}

import type { AppProps } from "next/app";
import { useEffect } from "react";
import { initSmoothScroll } from "../utils/lenis";
import "../styles/globals.css";
// import Loader from "@/components/Loader";
import dynamic from "next/dynamic";
const Loader = dynamic(() => import("@/components/Loader"), { ssr: false });
import { useLazyAppear } from "@/utils/useLazyAppear";

function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    initSmoothScroll();
    
  }, []);

  return (
    <>
      <Loader />
      <div className="overflow-x-hidden">
        <Component {...pageProps} />
      </div>
    </>
  );
}

export default MyApp;
