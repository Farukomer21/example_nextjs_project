const validateRequest = (schema) => {
    return (req, res, next) => {
        const result = schema.safeParse(req.body)

        if (!result.success) {

            const formated = result.error.format()
            const flatErrors = Object.values(formated)
                .flat()
                .filter(Boolean)
                .map(err => err._errors)
                .flat()

            console.log(flatErrors)
            return res.status(400).json({ message: flatErrors.join(", ") })
        }

        next()
    }
}

export default validateRequest