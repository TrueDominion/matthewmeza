"use client";

import { Droplets, Landmark, Split, TrendingUp } from "lucide-react";
import InkOrbitFeatures from "@/components/ui/ink-orbit-features";
import { Mark } from "@/components/Brand";

/*
 * The value creation framework as an operating rhythm: three live diagrams
 * built on the ink-orbit bento, re-skinned onto the Direction 4B tokens
 * (skin="host") and the site's light/dark toggle (theme="inherit").
 * Copy is drawn from valueFramework.data.ts. The forecast series is
 * illustrative and labelled as such; it is not Kanad data.
 */

// The truss mark is 2:1, so it sits centred in the square slot, unstretched.
function trussMark(size: number) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" aria-hidden="true">
      <svg x="0" y="50" width="200" height="100" overflow="visible">
        <Mark size={100} />
      </svg>
    </svg>
  );
}

export function FrameworkInPractice() {
  return (
    <InkOrbitFeatures
      skin="host"
      theme="inherit"
      brand="Planning"
      renderMark={trussMark}
      tag=""
      title=""
      flow={{
        sources: [
          { short: "PM", label: "Payer mix · by insurer" },
          { short: "DSO", label: "DSO · by payer" },
          { short: "CPC", label: "Cost per case" },
          { short: "DR", label: "Denial rate" },
          { short: "CM", label: "Contribution margin · by line", idle: true },
        ],
        reportLabel: "CYCLE {n} · SCORECARD",
        reportStart: 1,
      }}
      collaboration={{
        title: "Analysis feeds the plan",
        description:
          "Payer mix, DSO, cost per case and denial rates flow into one plan, reconciled to cash before anyone commits.",
      }}
      reports={{
        title: "Control closes every cycle",
        description:
          "The scorecard prints on a rhythm: actual against budget, variance thresholds, and who acts. The score returns as data for the next round.",
      }}
      integrations={{
        title: "One test for every decision",
        description:
          "Investment, financing, distribution and liquidity answer the same question: does this raise the present value of future free cash flow, after pricing its risk?",
        tools: ["Investment", "Financing", "Distribution", "Liquidity"],
        icons: [TrendingUp, Landmark, Split, Droplets],
        status: { idle: "4 decision areas", active: "testing" },
      }}
      insights={{
        title: "Actuals run into forecast",
        description:
          "One line from closed months into the rolling forecast. Scrub to read any month against the opening position. Illustrative series.",
        values: [100, 103, 101, 106, 109, 108, 113, 117, 116, 121, 124, 128],
        forecastFrom: 8,
        pointLabel: "M",
        forecastLabel: "fcst ",
        markerLabel: "ROLLING FORECAST",
      }}
    />
  );
}

export default FrameworkInPractice;
