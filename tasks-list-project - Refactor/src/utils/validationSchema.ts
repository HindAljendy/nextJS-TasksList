import * as z from "zod";

/* ZOD V.4 */

// create article Schema:
export const CreateTaskSchema = z.object({
    //   z.string() => يتحقق من النوع لحالا
    title:  z.string().nonempty("title required , cannot be empty" )
        .min(2,  "title must be at least two characters")
        .max(200, "title must be less than 200 characters")

    ,description: z.string().nonempty("description required , cannot be empty")
    .min(4, "description must be at least four characters")
});