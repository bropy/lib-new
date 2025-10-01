import { ContainerComponent } from "@/app/shared/ui/container";
import { FC } from "react";
import { HeroSection } from "@/app/features/hero-section";
const HomeModule: FC = () => {
  return (
    <ContainerComponent>
        <HeroSection />
    </ContainerComponent>
    );
}

export default HomeModule;