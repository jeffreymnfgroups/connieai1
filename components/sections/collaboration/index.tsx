import React from "react"
import Section from "@/components/layout/section"
import { collabApps, collabContent, collabText, images } from "@/constants"
import Image from "next/image"
import Button from "@/components/atoms/button"
import { cn } from "@/lib/utils"
import { LeftCurve, RightCurve } from "@/components/design/collaboration"

type Props = {}

const Collaboration = (props: Props) => {
  return (
    <Section id="collaboration" crosses>
      <div className="container lg:flex">
        <div className="max-w-[25rem]">
          <h2 className="h2 mb-12 max-md:mb-4">
            Smart Study Tools for Serious Bettors
          </h2>
          <ul className="mb-10 max-w-[22rem] md:mb-14">
            <li className="mb-3 py-3">
              <div className="flex items-center">
                <Image src={images.check} width={24} height={24} alt="check" />
                <h6 className="body-2 ml-5">Tagging System</h6>
              </div>
              <p className="body-2 mt-3 text-n-4">Tag your strategies or game situations (e.g., &apos;Late-game comeback&apos;, &apos;1-0 lead pressure&apos;) for organized study and quick recall.</p>
            </li>
            <li className="mb-3 py-3">
              <div className="flex items-center">
                <Image src={images.check} width={24} height={24} alt="check" />
                <h6 className="body-2 ml-5">Notes on Timeline</h6>
              </div>
              <p className="body-2 mt-3 text-n-4">Save personal notes and observations directly on a game&apos;s timeline. Perfect for detailed, organized study.</p>
            </li>
            <li className="mb-3 py-3">
              <div className="flex items-center">
                <Image src={images.check} width={24} height={24} alt="check" />
                <h6 className="body-2 ml-5">Live &quot;Future Testing&quot;</h6>
              </div>
              <p className="body-2 mt-3 text-n-4">Practice your strategy in real-time with live game data—no real bets required. Prepare for future opportunities in a risk-free environment.</p>
            </li>
            <li className="mb-3 py-3">
              <div className="flex items-center">
                <Image src={images.check} width={24} height={24} alt="check" />
                <h6 className="body-2 ml-5">Exclusive Discord Community</h6>
              </div>
              <p className="body-2 mt-3 text-n-4">Join a private Discord group for subscribers. Share strategies, insights, and get exclusive updates.</p>
            </li>
          </ul>
          <Button href="#pricing">Start Your 7-Day Free Trial Today!</Button>
        </div>

        <div className="mt-4 lg:ml-auto xl:w-[38rem]">
          <p className="body-2 mb-8 text-n-4 md:mb-16 lg:mx-auto lg:mb-32 lg:w-[22rem]">
            Connect with fellow bettors, share strategies, and get exclusive updates in our private Discord group. Perfect for those looking to learn, share, and grow together.
          </p>

          <div className="relative left-1/2 flex aspect-square w-[22rem] -translate-x-1/2 scale-75 rounded-full border border-n-6 md:scale-100">
            <div className="m-auto flex aspect-square w-60 rounded-full border border-n-6">
              <div className="m-auto aspect-square w-24 rounded-full bg-conic-gradient p-[0.2rem]">
                <div className="flex h-full items-center justify-center rounded-full bg-n-8">
                  <Image
                    src={images.starForgeSymbol}
                    width={48}
                    height={48}
                    alt="Backtest Football"
                  />
                </div>
              </div>
            </div>

            <ul>
              {collabApps.map((item, index) => (
                <li
                  key={item.id}
                  className={cn(
                    "absolute left-1/2 top-0 -ml-[1.6rem] h-1/2 origin-bottom",
                    `rotate-${index * 45}`,
                  )}
                >
                  <div
                    className={cn(
                      "relative -top-[1.6rem] flex w-[3.2rem] h-[3.2rem] bg-n-7 border border-n-1/15 rounded-xl",
                      `-rotate-${index * 45}`,
                    )}
                  >
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={36}
                      height={36}
                      className="m-auto"
                    />
                  </div>
                </li>
              ))}
            </ul>

            <LeftCurve />
            <RightCurve />
          </div>
        </div>
      </div>
    </Section>
  )
}

export default Collaboration
