import { Suspense } from "react";
import { getGoldHistory } from "@/lib/market/history";
import WhyChooseUs from "./why-choose-us/WhyChooseUs";

async function WhyChooseUsLoader() {
  const history = await getGoldHistory();
  return <WhyChooseUs initialHistory={history} />;
}

export default function WhyChooseUsSection() {
  return (
    <Suspense fallback={<WhyChooseUs initialHistory={null} />}>
      <WhyChooseUsLoader />
    </Suspense>
  );
}
