import { describe, it, expect } from 'vitest';
import {
    removeTask, filterTasks, countTasks, countCompleted, countPending,
    createTask, validatePriority, filterByPriority, addTask, isDuplicate, sortTasks, searchTasks
} from '../src/taskManager.js';

describe('removeTask', () => {
    it('deve remover a tarefa pelo ID e retornar um NOVO array (imutabilidade)', () => {
        const tasks = [
            { id: 1, title: 'Estudar', completed: false },
            { id: 2, title: 'Dormir', completed: false }
        ];
        const updated = removeTask(tasks, 1);

        expect(updated).toHaveLength(1);
        expect(updated[0].title).toBe('Dormir');
        expect(updated).not.toBe(tasks);
    });

    it('deve retornar a lista completa se o ID não existir', () => {
        const tasks = [{ id: 1, title: 'Estudar', completed: false }];
        const updated = removeTask(tasks, 999);
        expect(updated).toHaveLength(1);
    });

    it('deve retornar array vazio ao remover de lista vazia', () => {
        const updated = removeTask([], 1);
        expect(updated).toHaveLength(0);
    });
});

describe('filterTasks', () => {
    const mockTasks = [
        { id: 1, title: 'Tarefa 1', completed: true },
        { id: 2, title: 'Tarefa 2', completed: false },
        { id: 3, title: 'Tarefa 3', completed: false },
    ];

    it('deve retornar todas as tarefas com o filtro "all"', () => {
        const result = filterTasks(mockTasks, 'all');
        expect(result).toHaveLength(3);
        expect(result).not.toBe(mockTasks);
    });

    it('deve retornar apenas as tarefas concluídas com o filtro "completed"', () => {
        const result = filterTasks(mockTasks, 'completed');
        expect(result).toHaveLength(1);
        expect(result[0].id).toBe(1);
    });

    it('deve retornar apenas as tarefas pendentes com o filtro "pending"', () => {
        const result = filterTasks(mockTasks, 'pending');
        expect(result).toHaveLength(2);
        expect(result.every(t => !t.completed)).toBe(true);
    });

    it('deve retornar todas as tarefas se o filtro for desconhecido (default)', () => {
        const result = filterTasks(mockTasks, 'invalido');
        expect(result).toHaveLength(3);
    });

    it('deve retornar array vazio se a lista de tarefas estiver vazia', () => {
        const result = filterTasks([], 'all');
        expect(result).toHaveLength(0);
    });
});

describe('Contagens de Tarefas', () => {
    const mockTasks = [
        { id: 1, title: 'Tarefa 1', completed: true },
        { id: 2, title: 'Tarefa 2', completed: false },
        { id: 3, title: 'Tarefa 3', completed: false },
    ];

    it('deve retornar 0 para lista vazia em todas as funções de contagem', () => {
        expect(countTasks([])).toBe(0);
        expect(countCompleted([])).toBe(0);
        expect(countPending([])).toBe(0);
    });

    it('countTasks deve retornar o total correto de tarefas', () => {
        expect(countTasks(mockTasks)).toBe(3);
    });

    it('countCompleted deve contar corretamente apenas as concluídas', () => {
        expect(countCompleted(mockTasks)).toBe(1);
    });

    it('countPending deve contar corretamente apenas as pendentes', () => {
        expect(countPending(mockTasks)).toBe(2);
    });
});

describe('Exercício 4 - Prioridade das Tarefas', () => {
    describe('createTask com Priority', () => {
        it('deve criar uma tarefa com a prioridade informada', () => {
            const task = createTask('Estudar TDD', 'high');
            expect(task).toHaveProperty('priority', 'high');
        });

        it('deve definir a prioridade como "medium" por padrão se não for informada', () => {
            const task = createTask('Malhar kettlebell');
            expect(task).toHaveProperty('priority', 'medium');
        });
    });

    describe('validatePriority', () => {
        it('deve retornar true para prioridades válidas', () => {
            expect(validatePriority('low')).toBe(true);
            expect(validatePriority('medium')).toBe(true);
            expect(validatePriority('high')).toBe(true);
        });

        it('deve retornar false para prioridades inválidas', () => {
            expect(validatePriority('urgente')).toBe(false);
            expect(validatePriority(null)).toBe(false);
        });
    });

    describe('filterByPriority', () => {
        const mockTasks = [
            { id: 1, title: 'Tarefa 1', completed: false, priority: 'high' },
            { id: 2, title: 'Tarefa 2', completed: false, priority: 'low' },
            { id: 3, title: 'Tarefa 3', completed: false, priority: 'high' },
        ];

        it('deve filtrar as tarefas corretamente pela prioridade informada', () => {
            const result = filterByPriority(mockTasks, 'high');
            expect(result).toHaveLength(2);
            expect(result.every(t => t.priority === 'high')).toBe(true);
        });

        it('deve retornar array vazio se nenhuma tarefa corresponder à prioridade', () => {
            const result = filterByPriority(mockTasks, 'medium');
            expect(result).toHaveLength(0);
        });
    });
});
describe('Exercício 5 - Impedir Tarefas Duplicadas', () => {
    const mockTasks = [
        { id: 1, title: 'Estudar Vitest', completed: false, priority: 'medium' }
    ];

    describe('isDuplicate', () => {
        it('deve retornar true se o título for idêntico', () => {
            expect(isDuplicate(mockTasks, 'Estudar Vitest')).toBe(true);
        });

        it('deve retornar true mesmo com diferenças de case-insensitive e espaços extras', () => {
            expect(isDuplicate(mockTasks, '  estudar vitest  ')).toBe(true);
        });

        it('deve retornar false se o título não existir na lista', () => {
            expect(isDuplicate(mockTasks, 'Correr na Asa Norte')).toBe(false);
        });
    });

    describe('addTask com validação de duplicidade', () => {
        it('deve lançar erro se tentar adicionar uma tarefa com título duplicado', () => {
            expect(() => addTask(mockTasks, 'Estudar Vitest')).toThrow('Tarefa duplicada');
        });
    });
});

describe('Exercício 6 - Ordenar Tarefas', () => {
    it('deve retornar pendentes antes de concluídas e manter a imutabilidade', () => {
        const mockTasks = [
            { id: 1, title: 'Tarefa A', completed: true },
            { id: 2, title: 'Tarefa B', completed: false },
            { id: 3, title: 'Tarefa C', completed: false },
        ];

        const result = sortTasks(mockTasks);

        expect(result).toHaveLength(3);
        expect(result[0].title).toBe('Tarefa B');
        expect(result[1].title).toBe('Tarefa C');
        expect(result[2].title).toBe('Tarefa A');
        expect(result).not.toBe(mockTasks);
    });

    it('deve retornar array vazio ao tentar ordenar lista vazia', () => {
        expect(sortTasks([])).toHaveLength(0);
    });
});
describe('Exercício 7 - Busca por Texto', () => {
    const mockTasks = [
        { id: 1, title: 'Estudar Vitest', completed: false },
        { id: 2, title: 'Correr na Asa Norte', completed: false },
        { id: 3, title: 'Testar aplicação', completed: true },
    ];

    it('deve encontrar as tarefas correspondentes ignorando letras maiúsculas/minúsculas', () => {
        const result = searchTasks(mockTasks, 'EST');
        expect(result).toHaveLength(2);
    });

    it('deve retornar array vazio se nenhuma tarefa contiver a query', () => {
        const result = searchTasks(mockTasks, 'pirenopolis');
        expect(result).toHaveLength(0);
    });

    it('deve retornar todas as tarefas se a query for uma string vazia', () => {
        const result = searchTasks(mockTasks, '');
        expect(result).toHaveLength(3);
    });
});