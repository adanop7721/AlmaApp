import { countries as countryData } from "countries-list";

const countries = Object.values(countryData)
  .map((c) => c.name)
  .sort();

export default countries;
