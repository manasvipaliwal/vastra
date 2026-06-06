import { Suspense } from "react";
import Auth from "@/routes/auth";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Auth />
    </Suspense>
  );
}
