class APIFeatures {
    constructor(query, queryString) {
        this.query = query; // Mongoose query (e.g., User.find())
        this.queryString = queryString; // req.query
    }

    // 🔍 FILTERING
    filter() {
        const queryObj = { ...this.queryString };

        // Remove special fields
        const excludedFields = ["page", "sort", "limit", "fields", "search"];
        excludedFields.forEach((el) => delete queryObj[el]);

        // Advanced filtering (gte, gt, lte, lt)
        let queryStr = JSON.stringify(queryObj);
        queryStr = queryStr.replace(
            /\b(gte|gt|lte|lt)\b/g,
            (match) => `$${match}`
        );

        this.query = this.query.find(JSON.parse(queryStr));

        return this;
    }

    // 🔎 SEARCHING
    search(fields = []) {
        if (this.queryString.search) {
            const searchQuery = this.queryString.search;

            this.query = this.query.find({
                $or: fields.map((field) => ({
                    [field]: { $regex: searchQuery, $options: "i" },
                })),
            });
        }

        return this;
    }

    // ↕️ SORTING
    sort() {
        if (this.queryString.sort) {
            const sortBy = this.queryString.sort.split(",").join(" ");
            this.query = this.query.sort(sortBy);
        } else {
            this.query = this.query.sort("-createdAt");
        }

        return this;
    }

    // 📄 PAGINATION
    paginate() {
        const page = parseInt(this.queryString.page, 10) || 1;
        const limit = parseInt(this.queryString.limit, 10) || 10;
        const skip = (page - 1) * limit;

        this.query = this.query.skip(skip).limit(limit);

        return this;
    }

    // 🎯 FIELD LIMITING
    limitFields() {
        if (this.queryString.fields) {
            const fields = this.queryString.fields.split(",").join(" ");
            this.query = this.query.select(fields);
        }

        return this;
    }

    // 🚀 EXECUTE
    async execute() {
        return await this.query;
    }
}

export default APIFeatures;