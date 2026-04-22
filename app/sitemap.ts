import type { MetadataRoute } from "next";

import { inventory } from "@/data/inventory";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/inventory", "/about", "/contact"].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
  }));

  const vehicleRoutes = inventory.map((vehicle) => ({
    url: `${siteConfig.url}/inventory/${vehicle.slug}`,
    lastModified: new Date(),
  }));

  return [...routes, ...vehicleRoutes];
}
