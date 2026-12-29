import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

const session = vi.hoisted(() => ({ userId: "" }));
vi.mock("@/auth", () => ({ auth: async () => ({ user: { id: session.userId, email: "projects@project.test" } }) }));

import { db } from "@/lib/db";
import { GET } from "@/app/api/projects/[projectId]/route";

let projectId: string;
beforeAll(async () => {
  // The shared test config uses a provider name the API settings check rejects.
  vi.stubEnv("CHAT_AI_PROVIDER", "gemini");
  session.userId = (await db.user.create({ data: { name: "Projects", email: `${randomUUID()}@project.test`, passwordHash: "test" } })).id;
  projectId = (await db.project.create({ data: { ownerId: session.userId, name: "Navigation app" } })).id;
});
afterAll(async () => { vi.unstubAllEnvs(); await db.user.deleteMany({ where: { id: session.userId } }); });

describe("project details", () => {
  // The project page counts each milestone's tasks, so a missing list crashes it.
  it("returns the tasks of every milestone, including an empty one", async () => {
    const ownerId = session.userId;
    const first = await db.milestone.create({ data: { ownerId, projectId, title: "Prototype", position: 0 } });
    await db.milestone.create({ data: { ownerId, projectId, title: "Launch", position: 1 } });
    const task = await db.task.create({ data: { ownerId, projectId, milestoneId: first.id, title: "Draw the map", status: "completed" } });

    const response = await GET(new Request(`http://localhost/api/projects/${projectId}`) as never, { params: Promise.resolve({ projectId }) });
    expect(response.status).toBe(200);
    const { project } = await response.json();
    expect(project.milestones).toMatchObject([
      { title: "Prototype", tasks: [{ id: task.id, status: "completed" }] },
      { title: "Launch", tasks: [] },
    ]);
  });
});
