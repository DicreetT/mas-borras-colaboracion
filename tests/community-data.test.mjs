import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  documents,
  events,
  eventDate,
  improvements,
  projects,
  tasks,
  teams,
  upcomingEvents,
} from "../src/data/community/demo.ts";

test("demo routes and relationships point to unique existing records", () => {
  const teamSlugs = new Set(teams.map((team) => team.slug));
  const projectSlugs = new Set(projects.map((project) => project.slug));
  assert.equal(teamSlugs.size, teams.length);
  assert.equal(projectSlugs.size, projects.length);
  for (const project of projects) {
    assert.ok(project.teams.length > 0);
    assert.equal(new Set(project.teams).size, project.teams.length);
    for (const slug of project.teams)
      assert.ok(teamSlugs.has(slug), `${project.slug}: unknown team`);
    assert.equal(
      new Set(project.milestones.map((m) => m.id)).size,
      project.milestones.length,
    );
  }
  for (const task of tasks) assert.ok(projectSlugs.has(task.project));
  for (const item of [...events, ...documents]) {
    assert.ok(teamSlugs.has(item.team));
    if (item.project) assert.ok(projectSlugs.has(item.project));
  }
});

test("published sample meetings have ordered instants and appear only while upcoming", () => {
  for (const event of events)
    assert.ok(Date.parse(event.end) > Date.parse(event.start));
  assert.equal(
    upcomingEvents(Date.parse(events[0].start)).length,
    events.length,
  );
  assert.deepEqual(upcomingEvents(Date.parse(events.at(-1).end) + 1), []);
  assert.match(eventDate(events[0]), /18:00 \(Madrid\)/);
});

test("economic improvements keep unique slugs and bounded covered amounts", () => {
  assert.equal(new Set(improvements.map((item) => item.slug)).size, improvements.length);
  for (const item of improvements) {
    assert.ok(item.coveredCents >= 0);
    if (item.targetCents !== null) assert.ok(item.coveredCents <= item.targetCents);
  }
});

test("downloadable demo documents contain the exact displayed sample text", () => {
  for (const doc of documents) {
    const text = readFileSync(
      new URL(`../public/demo-documents/${doc.id}.txt`, import.meta.url),
      "utf8",
    );
    assert.equal(text, `${doc.title}\n\n${doc.content}\n`);
  }
});
