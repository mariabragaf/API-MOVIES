import * as model from '../models/moviesModel.js';

const GENRES = [
    'Ação',
    'Drama',
    'Comédia',
    'Terror',
    'Romance',
    'Animação',
    'Ficção Científica',
    'Suspense',
];

export const getAll = async (req, res) => {
    try {
        const movies = await model.findAll(req.query);

        if (!movies || movies.length === 0) {
            return res.status(200).json({
                message: 'Nenhum filme encontrado.',
            });
        }
        res.json(movies);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar filme' });
    }
};

export const create = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do filme!',
            });
        }

        const { title, description, duration, genre, rating, available } = req.body;

        // validações da atividade:

        if (!title) return res.status(400).json({ error: 'O título (title) é obrigatório!' });
        if (title.length < 3)
        return res.status(400).json({ error: 'O título deve ter pelo menos 3 caracteres!' });

        if (!description) return res.status(400).json({ error: 'a descrição (description) é obrigatória!' });
        if (description.length < 10)
        return res
        .status(400)
        .json({ error: 'A descrição deve ter pelo menos 10 caracteres!' });

        if (!duration) return res.status(400).json({ error: 'a duração (duration) é obrigatória!' });
        if (!Number.isInteger(duration) || duration <= 0)
        return res
        .status(400)
        .json({ error: 'A duração deve ser um número inteiro positivo!' });
        if (duration > 300)
        return res.status(400).json({
        error: 'Filmes com duração superior a 300 minutos não podem ser cadastrados!',
        });

        if (!genre) return res.status(400).json({ error: 'o gênero (genre) é obrigatório!' });
        if (!GENRES.includes(genre))
        return res
        .status(400)
        .json({ error: `Gênero inválido! Gêneros permitidos: ${GENRES.join(', ')}` });

        if (rating === undefined)
        return res.status(400).json({ error: 'A avaliação (rating) é obrigatória!' });
        if (rating < 0 || rating > 10)
        return res.status(400).json({ error: 'A nota (rating) deve estar entre 0 e 10!' });

        if (available === undefined) return res.status(400).json({ error: 'a disponibilidade (available) é obrigatória!' });

 const existing = await model.findAll({ title });
 if (existing.length > 0)
     return res.status(400).json({ error: 'Já existe um filme com este título!' });

     const finalAvailable = rating < 3 ? false : available ?? true;

        const data = await model.create({
            title,
            description,
            duration,
            genre,
            rating,
            available: finalAvailable,
        });

        res.status(201).json({
            message: 'Filme cadastrado com sucesso!',
            data,
        });
    } catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({ error: 'Erro interno no servidor ao salvar o filme.' });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const data = await model.findById(id);
        if (!data) {
            return res.status(404).json({ error: 'Filme não encontrado.' });
        }
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar filme' });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do filme!',
            });
        }

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Filme não encontrado para atualizar.' });
        }

       if (!exists.available) {
    return res.status(400).json({ error: 'Filmes indisponíveis não podem ser atualizados!' });
}


        const data = await model.update(id, req.body);
        res.json({
            message: `O filme "${data.title}" foi atualizado com sucesso!`,
            data,
        });
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        res.status(500).json({ error: 'Erro ao atualizar filme' });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Filme não encontrado para deletar.' });
        }
        if (exists.rating >= 9) {
            return res.status(400).json({ error: 'Filmes com nota ≥ 9 não podem ser deletados!' });
        }

        await model.remove(id);
        res.json({
            message: `O Filme "${exists.title}" foi deletado com sucesso!`,
            deletado: exists,
        });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        res.status(500).json({ error: 'Erro ao deletar filme' });
    }
};
