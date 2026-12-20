import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listBlogPosts from "./tools/list-blog-posts";
import getBlogPost from "./tools/get-blog-post";
import listProjects from "./tools/list-projects";
import listServices from "./tools/list-services";
import listTestimonials from "./tools/list-testimonials";

const projectRef = import.meta.env["VITE_SUPABASE_PROJECT_ID"] ?? "project-ref-unset";

export default defineMcp({
  name: "portfolio",
  title: "portfolio",
  version: "0.1.0",
  instructions:
    "Read-only tools for Samuel Muthui's portfolio site (samuelmuthui.top). Sign in to use `list_blog_posts` and `get_blog_post` for published articles, `list_projects` for portfolio case studies, `list_services` for offered services and pricing, and `list_testimonials` for client quotes. No private or booking data is exposed.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [listBlogPosts, getBlogPost, listProjects, listServices, listTestimonials],
});
