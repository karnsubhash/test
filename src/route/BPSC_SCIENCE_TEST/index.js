import React from "react";
import { MockTestTab } from "../BPSC_TEST";
import SCIENCE_01 from "./testData";
import BIOLOGY_01 from "./testData02";
import BIOLOGY_02 from "./testData03";

// Newest first: the first one opens by default.
const TESTS = [BIOLOGY_02, BIOLOGY_01, SCIENCE_01];

/** Science tests — same test page as "BPSC Test", with its own papers and history. */
export default function BpscScienceTest() {
  return <MockTestTab tests={TESTS} selectedKey="bpsc-science-test-selected-v1" allowPractice />;
}
