import Image from "next/image";
import ExploreButton from "@/components/ExploreButton"
export default function Home() {
  return (
      <section>
          <h1 className="text-center">The hub for every dev event <br/> you can't miss</h1>
          <p className="text-center mt-5">Hackathons,conferences and meetups. All in one place</p>
          <h2> test2</h2>
          <ExploreButton/>
      </section>
  );
}
