import { prisma } from "../src/config/db.js";

const creatorId = "f7c9535a-3bf6-46e1-8121-bc2697e6f4d9"

const movies = [
    {
        title: "Interstellar",
        overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        releaseYear: "2014",
        genres: ["Adventure", "Drama", "Sci-Fi"],
        runtime: 169,
        posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        createdBy: creatorId
    },
    {
        title: "The Dark Knight",
        overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        releaseYear: "2008",
        genres: ["Action", "Crime", "Drama"],
        runtime: 152,
        posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        createdBy: creatorId
    },
    {
        title: "Inception",
        overview: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project and his team to disaster.",
        releaseYear: "2010",
        genres: ["Action", "Sci-Fi", "Thriller"],
        runtime: 148,
        posterUrl: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
        createdBy: creatorId
    }
]

const seedDatabase = async () => {
    try {
        console.log("Seeding movies...");
        for (const movie of movies) {
            await prisma.movie.create({
                data: movie
            });
        }
        console.log("Movies seeded successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding movies:", error);
        process.exit(1);
    }
}

seedDatabase();