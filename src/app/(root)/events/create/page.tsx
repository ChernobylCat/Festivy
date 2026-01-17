import { auth } from "@clerk/nextjs/server";
import React from "react";
import EventForm from "~/components/shared/EventForm";

const CreateEvent = () => {
  const { sessionClaims } = auth();

  // This is a Custom Session Added in Clerk Sessions
  const userId = sessionClaims?.userId as string;

  console.log(userId);

  return (
    <>
      <section className="bg-primary-50 bg-dotted-pattern bg-cover bg-center py-5 md:py-10">
        <h3 className="wrapper h3-bold text-center sm:text-left">
          Create Event
        </h3>
      </section>

      <div className="wrapper my-8">
        <EventForm userId={userId} type="Create" />
      </div>
    </>
  );
};

export default CreateEvent;
