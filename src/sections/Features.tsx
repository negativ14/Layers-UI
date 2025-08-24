"use client";
import Tag from "@/components/Tag";
import FeatureCard from "@/components/FeatureCard";
import avatar1 from "@/assets/images/avatar-ashwin-santiago.jpg";
import avatar2 from "@/assets/images/avatar-florence-shaw.jpg";
import avatar3 from "@/assets/images/avatar-lula-meyers.jpg";
import avatar4 from "@/assets/images/avatar-owen-garcia.jpg";
import Image from "next/image";
import Avatar from "@/components/Avatar";
import Key from "@/components/Key";
import { motion } from "motion/react";

const features = [
  "Asset Library",
  "Code Preview",
  "Flow Mode",
  "Smart Sync",
  "Auto Layout",
  "Fast Search",
  "Smart Guides",
];

export default function Features() {
  return (
    <section className="py-24">
      <div className="container">
        <div>
          <div className="flex justify-center">
            <Tag>Features</Tag>
          </div>
          <h2 className="text-6xl font-medium text-center mt-6 max-w-2xl mx-auto">
            Where power meets <span className="text-lime-400">simplicity</span>
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-3 gap-8">
            <FeatureCard
              title="Real-time Collabration"
              description="Work together seamlessly with conflict-free team editing"
              className="md:col-span-2 lg:col-span-1 group"
            >
              <div className="aspect-video flex items-center justify-center">
                <Avatar className="z-40">
                  <Image
                    src={avatar1}
                    alt="avatar 1"
                    className="rounded-full"
                  />
                </Avatar>
                <Avatar className="-ml-6 border-indigo-500 z-30">
                  <Image
                    src={avatar2}
                    alt="avatar 2"
                    className="rounded-full"
                  />
                </Avatar>
                <Avatar className="-ml-6 border-amber-500 z-20">
                  <Image
                    src={avatar3}
                    alt="avatar 3"
                    className="rounded-full"
                  />
                </Avatar>
                <Avatar className="-ml-6 z-10 border-transparent group-hover:border-green-500 transition duration-500">
                  <div className="bg-neutral-700 size-full rounded-full inline-flex items-center justify-center gap-1 relative">
                    <Image
                      src={avatar4}
                      alt="avatar 4"
                      className="absolute size-full rounded-full opacity-0 group-hover:opacity-100 transition duration-500 "
                    />
                    {Array.from({ length: 3 }).map((_, index) => (
                      <span
                        key={index}
                        className="size-1.5 rounded-full bg-white/80 inline"
                      ></span>
                    ))}
                  </div>
                </Avatar>
              </div>
            </FeatureCard>

            <FeatureCard
              title="Interactive Prototyping"
              description="Engage your clients with Prototypes that react to user
                  actions."
              className="md:col-span-2 lg:col-span-1 group"
            >
              <div className="aspect-video flex items-center justify-center ">
                <p className="text-4xl font-extrabold text-white/20 text-center">
                  We&apos;ve achieved{" "}
                  <motion.span
                    animate={{
                      backgroundPositionX: ["0", "-200%"],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                      repeatType: "loop",
                    }}
                    className="bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 group-hover:bg-[length:200%_100%] inline-block bg-clip-text text-transparent"
                  >
                    incredible
                  </motion.span>{" "}
                  growth this year
                </p>
              </div>
            </FeatureCard>

            <FeatureCard
              title="Keyboard Quick Actions"
              description="Powerful commands to help you create design more quickly."
              className="md:col-span-2 md:col-start-2 lg:col-span-1 lg:col-start-auto group"
            >
              <div className="aspect-video flex items-center justify-center gap-6">
                <Key className="w-28 group-hover:outline-lime-400 outline-transparent outline-2 outline-offset-4 group-hover:translate-y-1 transition-all duration-500">
                  shift
                </Key>
                <Key className="w-16 group-hover:outline-lime-400 outline-transparent outline-2 outline-offset-4 group-hover:translate-y-1 transition-all duration-500 delay-200">
                  alt
                </Key>
                <Key className="group-hover:outline-lime-400 outline-transparent outline-2 outline-offset-4 group-hover:translate-y-1 transition-all duration-500 delay-500`">
                  C
                </Key>
              </div>
            </FeatureCard>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          {features.map((feature) => (
            <div
              key={feature}
              className="bg-neutral-900 border border-white/10 inline-flex px-3 py-1.5 rounded-2xl gap-3 items-center text-xl md:px-5 md:py-2 hover:scale-105 transition duration-500 group"
            >
              <span className="bg-lime-400 text-neutral-950 size-5 rounded-full inline-flex items-center justify-center group-hover:rotate-180 transition duration-500">
                &#10038;
              </span>
              <span className="font-medium md:text-lg">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
