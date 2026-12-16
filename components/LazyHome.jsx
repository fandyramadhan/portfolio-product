"use client";

import dynamic from "next/dynamic";

const load = () => import("@/components/HomeContent");

// Start downloading the page content right away, in parallel with the intro
// loader, so it is ready by the time the loader reveals the page.
if (typeof window !== "undefined") load();

// While the chunk resolves, keep a <main> landmark on the page.
const LazyHome = dynamic(load, { ssr: false, loading: () => <main aria-busy="true" /> });

export default LazyHome;
