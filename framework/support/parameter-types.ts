import { defineParameterType } from "@cucumber/cucumber";
import { DiscoverSection } from "../utils/constants";

defineParameterType({
    name: "discoverSection",
    regexp: /Featured Games|Latest Releases|Our Brands|Our Community/,
    transformer: value => value as DiscoverSection,
});

defineParameterType({
    name: "sectionList",
    regexp: /[A-Za-z ,]+/,
    transformer: value => value.split(",").map(item => item.trim() as DiscoverSection),
});