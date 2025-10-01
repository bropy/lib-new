import React, { FC } from "react";
import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";

const HeroSection: FC = () => {
  return (
    <section className="w-full bg-gradient-to-b from-white to-slate-50 py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
          Welcome to Your Digital Library
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Explore thousands of books, articles, and resources at your fingertips.
        </p>

        <div className="mt-8 flex justify-center">
          <Button size="lg" className="rounded-2xl px-6 shadow-md">
            Browse Collection
          </Button>
        </div>

        <Card className="mt-12 rounded-2xl shadow-sm">
          <CardBody className="p-6 text-gray-700">
            📚 Discover curated recommendations and popular titles updated daily.
          </CardBody>
        </Card>
      </div>
    </section>
  );
};

export default HeroSection;
