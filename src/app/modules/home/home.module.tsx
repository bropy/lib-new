import { ContainerComponent } from "@/app/shared/ui/container";
import { FC } from "react";
import { HeroSection } from "@/app/features/hero-section";
import { TrendingBooksComponent } from "@/app/features/trending-books";

const HomeModule: FC = () => {
  return (
    <ContainerComponent>
        <HeroSection />
        <div className="mt-16">
          <TrendingBooksComponent />
        </div>
    </ContainerComponent>
    );
}

export default HomeModule;