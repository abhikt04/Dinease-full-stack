import React from "react";

const Testimonials = () => {
  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 lg:px-6">
        <div className="mx-auto max-w-screen-sm">
          <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">
            What Our Customers Say
          </h2>
          <p className="mb-8 font-light text-gray-500 lg:mb-16 sm:text-xl dark:text-gray-400">
            Experience the finest flavors and hospitality. See what our guests
            have to say about their time at our restaurant.
          </p>
        </div>
        <div className="grid mb-8 lg:mb-12 lg:grid-cols-2">
          {/* Testimonial 1 */}
          <figure className="flex flex-col justify-center items-center p-8 text-center bg-gray-50 border-b border-gray-200 md:p-12 lg:border-r dark:bg-gray-800 dark:border-gray-700">
            <blockquote className="mx-auto mb-8 max-w-2xl text-gray-500 dark:text-gray-400">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Exceptional Food & Service!
              </h3>
              <p className="my-4">
                "From the moment we walked in, we were treated like family. The
                staff was incredibly welcoming, and the food was absolutely
                delicious. Every dish was bursting with flavors, and the
                presentation was stunning!"
              </p>
              <p className="my-4">
                "If you're looking for a place with outstanding ambiance and
                top-notch service, this is it!"
              </p>
            </blockquote>
            <figcaption className="flex justify-center items-center space-x-3">
              <img
                className="w-9 h-9 rounded-full"
                src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/karen-nelson.png"
                alt="profile picture"
              />
              <div className="space-y-0.5 font-medium dark:text-white text-left">
                <div>Aarav Sharma</div>
                <div className="text-sm font-light text-gray-500 dark:text-gray-400">
                  Food Blogger
                </div>
              </div>
            </figcaption>
          </figure>

          {/* Testimonial 2 */}
          <figure className="flex flex-col justify-center items-center p-8 text-center bg-gray-50 border-b border-gray-200 md:p-12 dark:bg-gray-800 dark:border-gray-700">
            <blockquote className="mx-auto mb-8 max-w-2xl text-gray-500 dark:text-gray-400">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                A Culinary Delight!
              </h3>
              <p className="my-4">
                "The menu had an incredible variety of dishes, and every single
                one was a masterpiece. The flavors were so authentic, and the
                portions were perfect."
              </p>
              <p className="my-4">
                "Highly recommend trying the chef’s special – an unforgettable
                experience!"
              </p>
            </blockquote>
            <figcaption className="flex justify-center items-center space-x-3">
              <img
                className="w-9 h-9 rounded-full"
                src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/roberta-casas.png"
                alt="profile picture"
              />
              <div className="space-y-0.5 font-medium dark:text-white text-left">
                <div>Priya Verma</div>
                <div className="text-sm font-light text-gray-500 dark:text-gray-400">
                  Travel Enthusiast
                </div>
              </div>
            </figcaption>
          </figure>

          {/* Testimonial 3 */}
          <figure className="flex flex-col justify-center items-center p-8 text-center bg-gray-50 border-b border-gray-200 lg:border-b-0 md:p-12 lg:border-r dark:bg-gray-800 dark:border-gray-700">
            <blockquote className="mx-auto mb-8 max-w-2xl text-gray-500 dark:text-gray-400">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Unmatched Hospitality
              </h3>
              <p className="my-4">
                "The staff went above and beyond to ensure we had an amazing
                experience. They explained the menu in detail and recommended
                the best dishes."
              </p>
              <p className="my-4">
                "It was not just a meal but a whole experience. Can’t wait to
                visit again!"
              </p>
            </blockquote>
            <figcaption className="flex justify-center items-center space-x-3">
              <img
                className="w-9 h-9 rounded-full"
                src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/jese-leos.png"
                alt="profile picture"
              />
              <div className="space-y-0.5 font-medium dark:text-white text-left">
                <div>Rohan Mehta</div>
                <div className="text-sm font-light text-gray-500 dark:text-gray-400">
                  Food Critic
                </div>
              </div>
            </figcaption>
          </figure>

          {/* Testimonial 4 */}
          <figure className="flex flex-col justify-center items-center p-8 text-center bg-gray-50 border-gray-200 md:p-12 dark:bg-gray-800 dark:border-gray-700">
            <blockquote className="mx-auto mb-8 max-w-2xl text-gray-500 dark:text-gray-400">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                A Must-Visit Spot!
              </h3>
              <p className="my-4">
                "This restaurant is a hidden gem! The ambiance is so cozy, and
                the attention to detail in every dish is remarkable."
              </p>
              <p className="my-4">
                "Perfect for date nights, family dinners, or just treating
                yourself to an unforgettable meal."
              </p>
            </blockquote>
            <figcaption className="flex justify-center items-center space-x-3">
              <img
                className="w-9 h-9 rounded-full"
                src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/joseph-mcfall.png"
                alt="profile picture"
              />
              <div className="space-y-0.5 font-medium dark:text-white text-left">
                <div>Simran Kaur</div>
                <div className="text-sm font-light text-gray-500 dark:text-gray-400">
                  Food Enthusiast
                </div>
              </div>
            </figcaption>
          </figure>
        </div>

        <div className="text-center">
          <a
            href="#"
            className="py-2.5 px-5 mr-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
          >
            Show more...
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
