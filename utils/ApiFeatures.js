class ApiFeature {
    constructor(query,queryStr) {
        this.query = query 
        this.queryStr = queryStr
        this.limit = this.queryStr.limit || 10
        this.filterObj
    }

    filter () {
        let queryObj = {...this.queryStr}
        let excludedFields = ["sort","page","limit","skip","fields","search"]
        excludedFields.forEach(key => delete queryObj[key]) 
        let queryString = JSON.stringify(queryObj).replace(/\b(gt|gte|lt|lte)\b/g,(match) => `$${match}`)
        queryObj = JSON.parse(queryString)
        this.query = this.query.find(queryObj)
        this.filterObj = queryObj
        return this
    }

    fields() {
        if(this.queryStr.fields) {
            const fields = this.queryStr.fields.replace(","," ")
            this.query = this.query.select(fields)
        } else {
            this.query = this.query.select("-__v")
        }
        return this
    }

    sort() {
        if(this.queryStr.sort) {
            const sortBy = this.queryStr.sort.replace(","," ")
            this.query = this.query.sort(sortBy)
        } else {
            this.query = this.query.sort("_id")
        }
        return this
    }

    search () {
        if(this.queryStr.search) {
            this.query = this.query.find({
                $or:[
                   { name: {$regex:`^${this.queryStr.search}`,$options:"i"}},
                   { description: {$regex:`${this.queryStr.search}`,$options:"i"}},
                ]
            })
        }
        return this
    }

    pagination () {
        let page = this.queryStr.page || 1
        let limit = this.queryStr.limit || 10
        let skip = (page-1)*limit
        this.query = this.query.skip(skip).limit(limit)
        return this
    }

}

module.exports = ApiFeature