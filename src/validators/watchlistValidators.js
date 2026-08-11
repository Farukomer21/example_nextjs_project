import z from "zod"

const addToWatchListSchema = z.object({
    movieId: z.string().uuid(),
    status: z.enum(["PLANNED", "WATCHING", "COMPLETED"], {
        error: (value) => `Status must be one of the following: ${value}`
    }).optional(),
    rating: z.coerce
        .number()
        .int()
        .min(1, "Rating must be at least 1")
        .max(10, "Rating must be at most 10"),
    notes: z.string().optional()
})

export { addToWatchListSchema }