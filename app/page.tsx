import ExploreBtn from "./components/ExploreBtn";
import EventCard from "./components/EventCard";
import { events } from "@/lib/constants";

const page = () => {
  return (
    <section>
      <h1 className="text-center">
        The Hub for Every Dev Events You Can't Miss{" "}
      </h1>
      <p className="text-center tracking-wide mt-5 ">
        Your Gateway to Hackathons, Meetups, and Conferences.
      </p>
      <ExploreBtn />
      <div>
        <h3 className="my-20 space-y-7">Featured Events</h3>
        <ul className="events list-none">
          {events.map((event) => (
            <li key={event.id}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default page;
