import assert from "node:assert/strict";
import test from "node:test";
import { financialProgress, milestoneProgress } from "../src/domain/community/progress.ts";

const stage = (id, completed) => ({ id, title: "Etapa de ejemplo", completed });

test("a project without milestones has no invented percentage", () => {
  assert.deepEqual(milestoneProgress([]), {
    total: 0,
    completed: 0,
    percent: null,
  });
});

test("the monk starts at 0, reaches halfway at 50 and finishes at 100", () => {
  const stages = [stage("a", false), stage("b", false)];
  assert.equal(milestoneProgress(stages).percent, 0);
  assert.equal(
    milestoneProgress([{ ...stages[0], completed: true }, stages[1]]).percent,
    50,
  );
  assert.equal(
    milestoneProgress(stages.map((s) => ({ ...s, completed: true }))).percent,
    100,
  );
  assert.equal(
    stages[0].completed,
    false,
    "calculation must not mutate milestone records",
  );
});

test("each completed milestone contributes equally and the result is rounded", () => {
  const stages = [stage("a", true), stage("b", true), stage("c", false)];
  assert.deepEqual(milestoneProgress(stages), {
    total: 3,
    completed: 2,
    percent: 67,
  });
  assert.equal(milestoneProgress([...stages].reverse()).percent, 67);
});

test("financial progress reports covered and remaining amounts without inventing unknown totals", () => {
  assert.deepEqual(financialProgress(180000, 117000), {
    percent: 65,
    coveredCents: 117000,
    remainingCents: 63000,
  });
  assert.deepEqual(financialProgress(null, 0), {
    percent: null,
    coveredCents: 0,
    remainingCents: null,
  });
});
