import { prisma } from "../config/db.js";

const addToWatchList = async (req, res) => {
    const { movieId, status, rating, notes } = req.body

    //verify for the film wheter the movie exists
    const existMovie = await prisma.movie.findUnique({
        where: { id: movieId }
    })

    if (!existMovie) {
        return res.status(404).json({ message: "There is no such film please enter a valid one" })
    }

    //Check already added
    const existinInWatchList = await prisma.watchListItem.findUnique({
        where: {
            userId_movieId: {
                userId: req.user.id,
                movieId: movieId
            }
        }
    })

    if (existinInWatchList) {
        return res.status(400).json({ message: "Film is already added " })
    }


    //add the movie to the users watchlist
    const watchListItem = await prisma.watchListItem.create({
        data: {
            userId: req.user.id,
            movieId,
            status: status || "PLANNED",
            rating
        }
    })

    res.status(201).json({
        status: "successfull",
        data: {
            watchListItem
        }
    })

}

const removeWatchlistItem = async (req, res) => {
    //find the film and verify the ownership

    const existInWatchlist = await prisma.watchListItem.findUnique({
        where: {
            userId_movieId: {
                userId: req.user.id,
                movieId: req.params.id
            }
        }
    })

    if (!existInWatchlist) {
        return res.status(404).json({ message: "There is no such film in your watchlist" })
    }

    try {
        await prisma.watchListItem.delete({
            where: {
                id: existInWatchlist.id
            }
        })

        res.status(200).json({
            status: "successfull",
            message: "Film removed from watchlist"
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Delete watchlist Item is failed" })
    }


}

export { addToWatchList, removeWatchlistItem }