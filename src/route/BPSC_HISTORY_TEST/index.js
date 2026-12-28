import React from "react";
import { MockTestTab } from "../BPSC_TEST";
import HISTORY_TESTS from "./testData01";
import SET_02 from "./testData02";

const TESTS = [...HISTORY_TESTS, SET_02];

/** History tests — same test page as "BPSC Test", with its own papers and history. */
export default function BpscHistoryTest() {
  return <MockTestTab tests={TESTS} selectedKey="bpsc-history-test-selected-v1" allowPractice />;
}
