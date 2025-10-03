'use client'
import React, { FC, ReactNode } from 'react'
import { QueryClientProvider } from '@tanstack/react-query';
import { getQueryClient } from '@/pkg/libraries/rest-api/service';

// interface
interface Iprops{
    children:ReactNode
}

// component
const RestApiProvider: FC<Readonly<Iprops>>=(props)=>{
    const {children}=props;
    const queryClient=getQueryClient();

    // return 
    return(
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )
}
export default RestApiProvider;