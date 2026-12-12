import { z } from "zod";

// Local development also uses localhost and IP addresses.
export const httpUrl = z.url({ protocol: z.regexes.httpProtocol });
