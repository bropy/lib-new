import { HydrationBoundary } from "@tanstack/react-query";
import { dehydrate, QueryClient } from "@tanstack/react-query";
import { HomeModule } from "@/app/modules/home";
export default function Home() {
const queryClient = new QueryClient();

const dehydratedState = dehydrate(queryClient);
  return (
    // <HydrationBoundary state={dehydratedState}>
      <HomeModule />
    // {/* </HydrationBoundary> */}
  );
}
