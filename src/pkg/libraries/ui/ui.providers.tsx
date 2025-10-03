'use client'
import { HeroUIProvider } from "@heroui/react";
import React, { FC, ReactNode } from "react";

// interface
interface Iprops {
  children: ReactNode;
}

// component
const UiProvider: FC<Readonly<Iprops>> = (props) =>{

    const {children}=props;

    // return
    return(
        <HeroUIProvider>
            {children}
        </HeroUIProvider>
    )
}
export default UiProvider;