import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🎭 Iniciando seed...');

    await prisma.movies.createMany({
        data: [
            {
                title: 'Esposa de Mentirinha',
                description: 'Um homem convence sua amiga a fingir ser sua esposa.',
                duration: 117,
                genre: 'Comédia',
                rating: 7.0,
                available: true,
            },
            {
                title: 'Eu Sei o Que Vocês Fizeram no Verão Passado',
                description: 'Quatro amigos são perseguidos por um assassino misterioso.',
                duration: 101,
                genre: 'Terror',
                rating: 6.8,
                available: true,
            },
            {
                title: 'Enrolados',
                description: 'Uma princesa com cabelos mágicos vive uma grande aventura.',
                duration: 100,
                genre: 'Animação',
                rating: 8.0,
                available: true,
            },
            {
                title: 'As Crônicas de Spiderwick',
                description: 'Irmãos descobrem um mundo mágico escondido.',
                duration: 96,
                genre: 'Ficção Científica',
                rating: 6.5,
                available: true,
            },
            {
                title: '10 Coisas Que Eu Odeio em Você',
                description: 'Uma comédia romântica sobre amor e adolescência.',
                duration: 97,
                genre: 'Romance',
                rating: 7.3,
                available: true,
            },
            {
                title: 'Coraline e o Mundo Secreto',
                description: 'Uma garota descobre um universo paralelo assustador.',
                duration: 100,
                genre: 'Animação',
                rating: 7.7,
                available: true,
            },
            {
                title: 'Pânico (1996)',
                description: 'Um assassino mascarado aterroriza uma cidade.',
                duration: 111,
                genre: 'Terror',
                rating: 7.4,
                available: true,
            },
            {
                title: 'Abracadabra',
                description: 'Bruxas retornam para causar confusão no Halloween.',
                duration: 96,
                genre: 'Comédia',
                rating: 7.0,
                available: true,
            },
            {
                title: 'As Patricinhas de Beverly Hills',
                description: 'Uma adolescente rica aprende lições importantes sobre a vida.',
                duration: 97,
                genre: 'Drama',
                rating: 7.2,
                available: true,
            },
            {
                title: 'Jumanji: Próxima Fase',
                description: 'O jogo retorna com novos desafios e personagens.',
                duration: 123,
                genre: 'Ação',
                rating: 6.9,
                available: true,
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
