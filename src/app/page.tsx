"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useState } from "react";

export default function LandingPage() {
  const [page, setPage] = useState("home");
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  // Cursive font only (no gold color)
  const cursiveStyle = { fontFamily: "'Allura', cursive" };
  const serifStyle = { fontFamily: "'Playfair Display', serif" };

  if (page === "subpackages" && selectedPackage === "king") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-violet-100 p-6" style={serifStyle}>
        <link href="https://fonts.googleapis.com/css2?family=Allura&family=Playfair+Display:wght@400;600&display=swap" rel="stylesheet" />

        <h1 className="text-4xl text-center mb-10 text-purple-800" style={cursiveStyle}>
          Choose Your King Package 👑
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          {["A King is Born Lite", "A King is Born Premium", "A King is Born Elite"].map((sub, i) => (
            <Card key={i} className="rounded-2xl shadow-lg bg-white/70 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl mb-3 text-purple-800" style={cursiveStyle}>{sub}</h3>
                <Button className="bg-purple-300 hover:bg-purple-400 text-white rounded-2xl">
                  Choose Option
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button onClick={() => setPage("shop")} className="bg-purple-300 text-white rounded-2xl">
            Back to Packages
          </Button>
        </div>
      </div>
    );
  }

  if (page === "shop") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-violet-100 text-gray-900 p-6" style={serifStyle}>
        <link href="https://fonts.googleapis.com/css2?family=Allura&family=Playfair+Display:wght@400;600&display=swap" rel="stylesheet" />

        <h1 className="text-4xl font-bold text-center mb-10 text-purple-800" style={cursiveStyle}>
          Ines Creates Packages 🎁
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="rounded-2xl shadow-lg bg-white/70 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <h3 className="text-xl mb-2 text-purple-800" style={cursiveStyle}>
                A King is Born Package
              </h3>
              <p className="mb-4">The barest minimum for a King</p>
              <Button
                onClick={() => {
                  setSelectedPackage("king");
                  setPage("subpackages");
                }}
                className="rounded-2xl bg-purple-300 hover:bg-purple-400 text-white"
              >
                Select Package
              </Button>
            </CardContent>
          </Card>

          {["Provider Package", "Odogwu Package"].map((pkg, index) => (
            <Card key={index} className="rounded-2xl shadow-lg bg-white/70 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl mb-2 text-purple-800" style={cursiveStyle}>
                  {pkg}
                </h3>
                <p className="mb-4">A premium curated gift experience designed to impress.</p>
                <Button className="rounded-2xl bg-purple-300 hover:bg-purple-400 text-white">
                  Select Package
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button onClick={() => setPage("home")} className="rounded-2xl px-6 bg-purple-300 hover:bg-purple-400 text-white">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-violet-100 text-gray-900" style={serifStyle}>
      <link href="https://fonts.googleapis.com/css2?family=Allura&family=Playfair+Display:wght@400;600&display=swap" rel="stylesheet" />

      <section className="flex flex-col items-center justify-center text-center py-20 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-4 text-purple-800"
          style={cursiveStyle}
        >
          Ines Creates 💕
        </motion.h1>
        <p className="text-lg md:text-xl max-w-2xl mb-6">
          Thoughtful, luxurious gift boxes curated with love for every special moment.
        </p>
        <Button onClick={() => setPage("shop")} className="rounded-2xl px-6 py-3 text-lg bg-purple-300 hover:bg-purple-400 text-white">
          Shop Now
        </Button>
      </section>

      <section className="py-16 px-6 grid md:grid-cols-3 gap-6">
        {[
          "Custom Gift Boxes",
          "Corporate Gifting",
          "Event Packages"
        ].map((service, index) => (
          <Card key={index} className="rounded-2xl shadow-lg bg-white/70 backdrop-blur-sm">
            <CardContent className="p-6">
              <h3 className="text-xl mb-2 text-purple-800" style={cursiveStyle}>{service}</h3>
              <p>Carefully curated items tailored to your needs and preferences.</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4 text-purple-800" style={cursiveStyle}>
          Why Choose Ines Creates?
        </h2>
        <p className="max-w-2xl mx-auto">
          We believe gifting should feel personal and luxurious. Every box is curated with intention to create unforgettable experiences.
        </p>
      </section>

      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4 text-purple-800" style={cursiveStyle}>
          Ready to Create the Perfect Gift?
        </h2>
        <Button onClick={() => setPage("shop")} className="rounded-2xl px-6 py-3 text-lg bg-purple-300 hover:bg-purple-400 text-white">
          Get Started
        </Button>
      </section>

      <footer className="py-10 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Ines Creates. All rights reserved.
      </footer>
    </div>
  );
}
