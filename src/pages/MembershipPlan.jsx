import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiHelper } from "../utils/apiClient";

const PAYMENT_SERVICE_BASE_URL =
  import.meta.env.VITE_PAYMENT_SERVICE_BASE_URL;

function MembershipPlan() {
  const [plans, setPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getAllPlans();
  }, []);

  const getAllPlans = async () => {
    try {
      const response = await apiHelper(
        `${PAYMENT_SERVICE_BASE_URL}/plan/?status=ACTIVE&type=STANDARD`,
        "GET"
      );

      if (response.success) {
        const plansData = response.data;
        const isInternational = plansData.is_international;
        const region = isInternational ? "USA" : "IND";

        const plansList = Object.entries(plansData)
          .filter(([key]) => !isNaN(key))
          .map(([_, plan]) => {
            const regionData = plan.regions[region];

            return {
              id: plan.id,
              name: plan.name,
              price: regionData.amount / 100,
              originalPrice: regionData.discounted_amount,
              currency: regionData.currency,
              features: plan.features.features,
              rank: plan.rank,
            };
          })
          .sort((a, b) => a.rank - b.rank);

        setPlans(plansList);
        setSelectedPlan(plansList[0]?.id);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  /* -------- Feature Table Builder -------- */

  const featureList =
    plans.length > 0
      ? plans[0].features.map((f, index) => ({
          name: f.text,
          desc: f.desc,
          values: plans.map((p) => p.features[index].status),
        }))
      : [];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-white mb-8 p-4">

      {/* Page Heading */}

      <div className="mb-8">
        <h1 className="text-[40px] max-[640px]:text-[20px] text-[#046E75] font-bold text-center">
          Membership Plans
        </h1>

        <p className="text-[20px] max-[640px]:text-[16px] font-bold text-[#3B3A3A] text-center">
          Choose your Membership Plan
        </p>
      </div>

      {/* -------- Plans Cards -------- */}

      <div className="flex items-end gap-3 overflow-x-auto px-3 mb-8 lg:justify-center hideScrollbar">

        {plans.map((plan) => (
          <div
            key={plan.id}
            onClick={() => setSelectedPlan(plan.id)}
            className={`rounded-lg p-4 cursor-pointer min-w-[16rem] bg-white
            ${
              selectedPlan === plan.id
                ? "border-[2.5px] border-[#046E75]"
                : "border border-[#C7C7C7]"
            }`}
          >

            {/* Plan Name */}

            <p className="text-[#222] text-[22px] font-bold">
              {plan.name}
            </p>

            {/* Original Price */}

            <p className="text-[#464646] line-through text-[14px] font-semibold">
              {plan.currency} {plan.originalPrice}
            </p>

            {/* Discounted Price */}

            <p
              className={`font-bold ${
                selectedPlan === plan.id
                  ? "text-[#046E75] text-[30px]"
                  : "text-[#535353] text-[22px]"
              }`}
            >
              {plan.currency} {plan.price}
            </p>

            {/* Buy Button */}

            <Link
              to={`/buy/${plan.id}`}
              className={`px-4 py-2 rounded-lg bg-[#FFA924] text-[#523200] font-bold w-full block text-center ${
                selectedPlan === plan.id && "main-btn"
              }`}
            >
              Buy Now
            </Link>
          </div>
        ))}

      </div>

      {/* -------- Feature Comparison Table -------- */}

      <div className="max-w-4xl mx-auto rounded-lg overflow-hidden">

        {/* Header */}

        <div className="grid grid-cols-4 bg-[#CFE4E5] font-bold text-center">

          <div></div>

          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`py-3 text-lg ${
                selectedPlan === plan.id
                  ? "bg-[#D7ECEC] text-[#046E75]"
                  : "text-[#555]"
              }`}
            >
              {plan.name}
            </div>
          ))}
        </div>

        {/* Features */}

        {featureList.map((feature, index) => (
          <div
            key={index}
            className="grid grid-cols-4 border-b border-[#cfe4e5] items-center"
          >

            {/* Feature Name */}

            <div className="p-4 text-left text-[#264143] font-semibold">

              {feature.name}

              {feature.desc && (
                <p className="text-sm text-gray-500">
                  {feature.desc}
                </p>
              )}

            </div>

            {/* Plan Values */}

            {feature.values.map((value, i) => (

              <div
                key={i}
                className={`text-center text-xl ${
                  selectedPlan === plans[i].id
                    ? "bg-[#F0FAFA]"
                    : ""
                }`}
              >

                {value ? (
                  <span className="text-green-500 font-bold">✓</span>
                ) : (
                  <span className="text-red-500 font-bold">✕</span>
                )}

              </div>

            ))}

          </div>
        ))}

      </div>
    </div>
  );
}

export default MembershipPlan;
// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { apiHelper } from "../utils/apiClient";

// const PAYMENT_SERVICE_BASE_URL = import.meta.env.VITE_PAYMENT_SERVICE_BASE_URL;
// function MembershipPlan() {
//   const [plans, setPlans] = useState([]);
//   const [selectedPlan, setSelectedPlan] = useState("");
//   const [isLoading, setIsLoading] = useState(true);

//   const featureList =
//   plans.length > 0
//     ? plans[0].features.map((f, index) => ({
//         name: f.text,
//         desc: f.desc,
//         values: plans.map((p) => p.features[index].status),
//       }))
//     : [];
//   const getAllPlans = async () => {
//   try {

//     const response = await apiHelper(
//       `${PAYMENT_SERVICE_BASE_URL}/plan/?status=ACTIVE&type=STANDARD`
//     );

//     if (response.success) {

//       const plansData = response.data;
//       const isInternational = plansData.is_international;
//       const region = isInternational ? "USA" : "IND";

//       const plansList = Object.entries(plansData)
//         .filter(([key]) => !isNaN(key))
//         .map(([_, plan]) => {

//           const regionData = plan.regions[region];

//           return {
//             id: plan.id,
//             name: plan.name,
//             price: regionData.amount / 100,
//             originalPrice: regionData.discounted_amount,
//             currency: regionData.currency,
//             features: plan.features.features,
//             rank: plan.rank
//           };

//         })
//         .sort((a, b) => a.rank - b.rank);

//       setPlans(plansList);
//       setSelectedPlan(plansList[0].id);

//     }

//   } catch (error) {
//     console.log(error);
//   } finally {
//     setIsLoading(false);
//   }
// };

  
  

//   if (isLoading) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         Loading...
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white mb-8 p-4">

//       {/* Page Heading */}
//       <div className="mb-8">
//         <h1 className="text-[40px] max-[640px]:text-[20px] text-[#046E75] font-bold text-center">
//           Membership Plans
//         </h1>

//         <p className="text-[20px] max-[640px]:text-[16px] font-bold text-[#3B3A3A] text-center">
//           Choose your Membership Plan
//         </p>
//       </div>

//       {/* Plans Container */}
//       <div className="flex items-end gap-2 overflow-x-auto px-3 mb-4 lg:justify-center">

//         {plans.map((item) => (

//           <div
//             key={item.id}
//             onClick={() => setSelectedPlan(item.id)}
//             className={`rounded-lg p-4 cursor-pointer min-w-[16rem]
//             ${
//               selectedPlan === item.id
//                 ? "border-[2.5px] border-[#046E75]"
//                 : "border border-[#C7C7C7]"
//             }`}
//           >

//             <p className="text-[#222] text-[22px] font-bold">
//               {item.name}
//             </p>

//             <p className="text-[#464646] line-through text-[14px] font-semibold">
//               {item.currency} {item.discounted_amount}/-
//             </p>

//             <p className="text-[#046E75] text-[28px] font-bold">
//               {item.currency} {item.amount}
//             </p>

//             <Link
//               to={`/buy/${item.id}`}
//               className={`px-4 py-2 rounded-lg bg-[#FFA924] text-[#523200] font-bold w-full block text-center ${
//                 selectedPlan === item.id && "main-btn"
//               }`}
//             >
//               Buy Now
//             </Link>

//           </div>

//         ))}

//       </div>

//     </div>
//   );
// }

// export default MembershipPlan;