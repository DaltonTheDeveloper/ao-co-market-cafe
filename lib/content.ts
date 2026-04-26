import content from "../content.json";

export type Service = { name: string; description: string };
export type Content = typeof content & { services: Service[] };

export function getContent(): Content {
  return content as Content;
}
