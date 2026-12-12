import { paginationOptsValidator } from "convex/server";
import { ConvexError, v } from "convex/values";
import { internal } from "./_generated/api";
import type { Id } from "./_generated/dataModel";
import {
  internalMutation,
  mutation,
  query,
  type MutationCtx,
} from "./_generated/server";
import { authComponent } from "./auth";
import { demoProjects } from "./lib/demoProjects";
import {
  projectFields,
  projectSchema,
  projectStatus,
  type ProjectFields,
} from "./lib/projectFields";
import { notify } from "./notifications";

function validated(input: ProjectFields) {
  const result = projectSchema.safeParse(input);
  if (!result.success) throw new ConvexError("InvalidProject");
  const { name, description } = result.data;
  return { ...result.data, searchText: name + " " + description };
}

export const list = query({
  args: {
    search: v.string(),
    status: v.optional(projectStatus),
    paginationOpts: paginationOptsValidator,
  },
  handler: async (ctx, { search, status, paginationOpts }) => {
    const { _id: ownerId } = await authComponent.getAuthUser(ctx);
    const text = search.trim();
    if (text.length > 100) throw new ConvexError("SearchTooLong");
    const projects = ctx.db.query("projects");
    const rows = text
      ? projects.withSearchIndex("search_text", (q) => {
          const owned = q.search("searchText", text).eq("ownerId", ownerId);
          return status ? owned.eq("status", status) : owned;
        })
      : status
        ? projects
            .withIndex("by_owner_status_updated", (q) =>
              q.eq("ownerId", ownerId).eq("status", status),
            )
            .order("desc")
        : projects
            .withIndex("by_owner_updated", (q) => q.eq("ownerId", ownerId))
            .order("desc");
    const results = await rows.paginate({
      ...paginationOpts,
      numItems: Math.min(paginationOpts.numItems, 50),
    });
    return {
      ...results,
      page: results.page.map(
        ({ _id, name, description, dueDate, status, updatedAt }) => ({
          _id,
          name,
          description,
          dueDate,
          status,
          updatedAt,
        }),
      ),
    };
  },
});

export const create = mutation({
  args: { fields: v.object(projectFields) },
  handler: async (ctx, { fields }) => {
    const { _id: ownerId } = await authComponent.getAuthUser(ctx);
    const data = validated(fields);
    const id = await ctx.db.insert("projects", {
      ownerId,
      ...data,
      updatedAt: Date.now(),
    });
    await notify(ctx, ownerId, "created", data.name);
    return id;
  },
});

const target = { id: v.id("projects"), updatedAt: v.number() };

async function ownedProject(
  ctx: MutationCtx,
  { id, updatedAt }: { id: Id<"projects">; updatedAt: number },
) {
  const user = await authComponent.getAuthUser(ctx);
  const project = await ctx.db.get(id);
  if (!project || project.ownerId !== user._id)
    throw new ConvexError("Unavailable");
  if (project.updatedAt !== updatedAt) throw new ConvexError("ProjectChanged");
  return project;
}

export const update = mutation({
  args: { ...target, fields: v.object(projectFields) },
  handler: async (ctx, args) => {
    const project = await ownedProject(ctx, args);
    const data = validated(args.fields);
    await ctx.db.patch(project._id, {
      ...data,
      updatedAt: Math.max(Date.now(), project.updatedAt + 1),
    });
    await notify(ctx, project.ownerId, "updated", data.name);
  },
});

export const remove = mutation({
  args: target,
  handler: async (ctx, args) => {
    const project = await ownedProject(ctx, args);
    await ctx.db.delete(project._id);
    await notify(ctx, project.ownerId, "deleted", project.name);
  },
});

export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    const { _id: ownerId } = await authComponent.getAuthUser(ctx);
    const existing = await ctx.db
      .query("projects")
      .withIndex("by_owner_updated", (q) => q.eq("ownerId", ownerId))
      .first();
    if (existing) throw new ConvexError("AlreadyStarted");
    const now = Date.now();
    for (const fields of demoProjects(now)) {
      await ctx.db.insert("projects", {
        ownerId,
        ...validated(fields),
        updatedAt: now,
      });
    }
    await notify(ctx, ownerId, "seeded", "Sample projects");
  },
});

export const purgeAccount = internalMutation({
  args: { ownerId: v.string() },
  handler: async (ctx, { ownerId }) => {
    const projects = await ctx.db
      .query("projects")
      .withIndex("by_owner_updated", (q) => q.eq("ownerId", ownerId))
      .take(100);
    const events = await ctx.db
      .query("notifications")
      .withIndex("by_owner", (q) => q.eq("ownerId", ownerId))
      .take(100);
    for (const row of [...projects, ...events]) await ctx.db.delete(row._id);
    if (projects.length === 100 || events.length === 100) {
      await ctx.scheduler.runAfter(0, internal.projects.purgeAccount, {
        ownerId,
      });
    }
  },
});
