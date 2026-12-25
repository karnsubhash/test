import React from "react";
import { MockTest } from "../BPSC_TEST";
import TEST from "./testData";

/** Current affairs test — same test page as "BPSC Test", with its own questions and history. */
export default function CurrentAffairsTest() {
  return <MockTest test={TEST} />;
}
