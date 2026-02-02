import React from "react";
import HomeBanner from "./HomeBanner";
import TrendingNow from "./TrendingNow";
import { Authcontext } from "../contexts/Authcontext";

function Landingpage() {
  const { logedindata } = Authcontext();
  const Trendingnow = logedindata.movie.filter(
    (value, index) => value.category === "Trending now"
  );
  const onlyOnNetflix = logedindata.movie.filter(
    (value, index) => value.category === "Only on netflix"
  );
  console.log(onlyOnNetflix);
  return (
    <div className="w-full">
      <HomeBanner />
      <TrendingNow movie={Trendingnow} title="Trending now" />
      <TrendingNow movie={onlyOnNetflix} title="Only On Netflix" />
    </div>
  );
}

export default Landingpage;
