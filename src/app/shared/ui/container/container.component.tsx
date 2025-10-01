'use client'
import { HeroUIProvider } from "@heroui/react";
import { FC } from "react";

interface IProps {
    children: React.ReactNode;
    className?: string;
}


const ContainerComponent: FC<Readonly<IProps>> = (props) =>{
    const { children, className } = props;
    return (
        <HeroUIProvider>
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
            {children}
        </div>
        </HeroUIProvider>
    );
}
export default ContainerComponent;