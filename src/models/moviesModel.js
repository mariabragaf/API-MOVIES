import prisma from '../utils/prismaClient.js';

export const create = async (data) => {
    return await prisma.movies.create({ data });
};

export const findAll = async (filters = {}) => {
    const { title, description, duration, genre, rating, available } = filters;
    const where = {};

    if (title) where.title = { contains: title, mode: 'insensitive' };
    if (description) where.description = { contains: description, mode: 'insensitive' };
    if (duration) where.duration = { contains: duration, mode: 'insensitive' };
    if (genre) where.genre = { contains: genre, mode: 'insensitive' };
    if (rating) where.rating = { contains: rating, mode: 'insensitive' };
    if (available !== undefined) where.available = available;

    return await prisma.movies.findMany({
        where,
        orderBy: { createdAt: 'desc' },
    });
};

export const findById = async (id) => {
    return await prisma.movies.findUnique({
        where: { id: parseInt(id) },
    });
};

export const update = async (id, data) => {
    return await prisma.movies.update({
        where: { id: parseInt(id) },
        data,
    });
};

export const remove = async (id) => {
    return await prisma.movies.delete({
        where: { id: parseInt(id) },
    });
};
