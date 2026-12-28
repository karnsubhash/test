import React from "react";
import { MockTestTab } from "../BPSC_TEST";
import TEST_01 from "./testData";
import TEST_02 from "./testData02";
import TEST_03 from "./testData03";

// Newest first: the first one opens by default.
const TESTS = [TEST_03, TEST_02, TEST_01];

/** Current affairs test — same test page as "BPSC Test", with its own papers and history. */
export default function CurrentAffairsTest() {
  return <MockTestTab tests={TESTS} selectedKey="current-affairs-test-selected-v1" allowPractice />;
}
