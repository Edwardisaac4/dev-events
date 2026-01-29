import ExplorerBtn from "@/app/components/components/explorer";
import EventCard from "@/app/components/components/eventcard";
import events from "@/lib/constants";


const Page = () => {
  return (
      <section>
        <h1 className={"text-center"}>
          The Hub for every Dev <br/> Events you don't want to miss out on
        </h1>

        <p className={"text-center mt-5"}>
          Hackathons, Meet Ups, And Conferences All In One Place
        </p>

        <ExplorerBtn />

          <div className={"space-y-7 mt-19"}>
              <h3>Featured Events</h3>

              <ul className={"events"}>
                  {events.map((event) => (
                      // Using `slug` for the key is safer as it's more likely to be unique
                      <li key={event.slug}>
                          <EventCard {...event} />
                      </li>
                  ))}
              </ul>
          </div>

      </section>
  )
}
export default Page
