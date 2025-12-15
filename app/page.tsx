import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/exploreBtn";
import { events } from "@/lib/constatns";

const Home = () => {
  console.log("what tpe of component am I");

  return (
    <section className="">
  <h1 className="text-center"> The Hub for Every dev <br/> Event you Can&apos;t Miss</h1>  
  <p className="text-center mt-5">Hachathons, Meetups, and Confrences, All in One Place </p>   
  <ExploreBtn/>
  <div className="mt-20 space-y-7">
    <h3>
      Featured Events
    </h3>
    <ul className="events">
    {events.map((event)=>(
      // <li key={event.title}>
      <EventCard key={event.title}{...event} />
      // </li>
    ))}
    </ul>
  </div>
    </section>
  );
};
export default Home;
