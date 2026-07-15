import { useMemo, useState } from "react";

/** Pure logic hook, identical across all three platforms — zero I/O either way. */
export function usePremiumCalculator({ basePremium, coverageMultiplierPerLakh = 0.02 }) {
  const [coverageLakhs, setCoverageLakhs] = useState(5);
  const [tenureYears, setTenureYears] = useState(1);

  const estimatedPremium = useMemo(() => {
    const coverageAdd = basePremium * coverageMultiplierPerLakh * coverageLakhs;
    return Math.round((basePremium + coverageAdd) * tenureYears);
  }, [basePremium, coverageMultiplierPerLakh, coverageLakhs, tenureYears]);

  return { coverageLakhs, setCoverageLakhs, tenureYears, setTenureYears, estimatedPremium };
}
