import React from "react";
import { MockTest } from "../BPSC_TEST";
import TEST from "./testData";

/** Science test — same test page as "BPSC Test", with its own questions and history. */
export default function BpscScienceTest() {
  return <MockTest test={TEST} allowPractice />;
}
