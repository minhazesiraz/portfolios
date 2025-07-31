"use client";

import { useState } from "react";

const FrequentlyAskedQuestionsComps = () => {
   const [openIndex, setOpenIndex] = useState(0);

   const faqs = [
      {
         question: "How can I pay for my appointment?",
         answer:
            "You can pay using credit card, bank transfer, or any supported digital wallet. Invoices are generated instantly."
      },
      {
         question: "What can I expect at my first consultation?",
         answer:
            "Your first consultation will involve a full assessment of your needs and planning your personalized service timeline."
      },
      {
         question: "What are your opening hours?",
         answer: "We are open from 9 AM to 6 PM (Mon - Fri)."
      },
      {
         question: "Do I need a referral?",
         answer:
            "No referral is necessary. You can directly schedule an appointment via the contact form or email."
      },
      {
         question:
            "Is the cost of the appointment covered by private health insurance?",
         answer:
            "Coverage depends on your provider. We can provide necessary documentation for insurance claims."
      }
   ];

   const toggleFAQ = (index) => {
      setOpenIndex(openIndex === index ? null : index);
   };

   return (
      <section>
         <div className="container px-6 py-10 mx-auto">
            <h1 className="text-2xl font-semibold text-gray-800 lg:text-3xl dark:text-white">
               Frequently Asked Questions.
            </h1>

            <hr className="my-6 border-gray-200 dark:border-gray-700" />

            <div>
               {faqs.map((faq, index) => (
                  <div key={index}>
                     <button
                        className="flex items-center justify-between w-full text-left focus:outline-none"
                        onClick={() => toggleFAQ(index)}
                        aria-expanded={openIndex === index}
                        aria-controls={`faq-${index}`}
                     >
                        <h2 className="text-xl text-gray-700 dark:text-white">
                           {faq.question}
                        </h2>

                        <span className="ml-4 text-blue-500">
                           {openIndex === index ? (
                              // Minus icon
                              <svg
                                 className="w-6 h-6"
                                 fill="none"
                                 stroke="currentColor"
                                 viewBox="0 0 24 24"
                                 xmlns="http://www.w3.org/2000/svg"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M20 12H4"
                                 />
                              </svg>
                           ) : (
                              // Plus icon
                              <svg
                                 className="w-6 h-6"
                                 fill="none"
                                 stroke="currentColor"
                                 viewBox="0 0 24 24"
                                 xmlns="http://www.w3.org/2000/svg"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 4v16m8-8H4"
                                 />
                              </svg>
                           )}
                        </span>
                     </button>

                     {openIndex === index && (
                        <div
                           id={`faq-${index}`}
                           className="flex mt-4 md:mx-10 border-l-2 border-blue-500 pl-4"
                        >
                           <p className="text-gray-500 dark:text-gray-300">
                              {faq.answer}
                           </p>
                        </div>
                     )}

                     <hr className="my-6 border-gray-200 dark:border-gray-700" />
                  </div>
               ))}
            </div>
         </div>
      </section>
   );
};

export default FrequentlyAskedQuestionsComps;
