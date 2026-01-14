export const paginate = async (model, query={} , option ={}) => {
    let page = parseInt(option.page) || 1;
    let limit = parseInt(option.limit) || 10;
    let sort = option.srt || " -createdAt";

    let order = [];

    if(sort.startsWith('-')){
        order.push([sort.substring(1), "DESC"])
    }else{
        order.push([sort, "ASC"])
    };

    let offset = (page - 1) * limit;

    const { rows: data, count: total } = await model.findAndCountAll({
        where: query,
        page,
        offset,
        order
    });

    return {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        data
    }
}